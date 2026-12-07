/* Phase 6 (HOUSEKEEPING-NOTES.md): relocated from admin.html verbatim — the ENTIRE "Legal &
   Compliance Centre" module (Privacy Policy/Terms/Cookie Policy draft-save & publish, version
   restore, Consent Audit with CSV export, Contract Registry with a "View Booking"/"Send
   Contract" bridge into Bookings, and Version History). Moved as one atomic unit, kept wrapped
   in its own original (function () {...})();.

   CORRECTION (see HOUSEKEEPING-NOTES.md): this module's own IIFE is self-contained (shares no
   state with the larger initFinanceManagement closure it physically sat inside), which was
   correctly verified before this move — but that fact only means the REMOVED content needed no
   cross-reference checking. It does NOT mean the surrounding initFinanceManagement <script> tag
   is safe to same-position-split around it — that tag still needed the reunite-and-relocate
   pattern like every other piece pulled from this same closure (Services/Policies/Branding/
   Security & Audit/System Settings/Financials). A first attempt used a same-position split and
   broke initFinanceManagement's own tag into two unparseable halves; caught immediately,
   reverted, and redone correctly here — this file's <script src> tag sits before the whole
   initFinanceManagement block instead, alongside the six already there.

   Verified before this move: the isolated IIFE parses standalone; every externally-called
   function (saveLegalDraft, publishLegalDocument, lcActivateTab, exportConsentCsv, etc.) is
   called from markup onclick="" attributes, already window-attached; loadLegalOverview is
   called via a typeof guard from initFinanceManagement's own tab-bootstrap code — already safe
   since it's window-attached. lcViewBooking calls window.toggleBookingDetail(...) via a typeof
   guard, a cross-reference into deferred Bookings territory (see the Bookings reconnaissance
   entry) — already safe (window-prefixed on both ends), no Bookings code touched by this move. */

    (function () {
        if (typeof window.formatDate !== 'function') {
            window.formatDate = function (dateStr) {
                if (!dateStr) return '-';
                var d = new Date(dateStr);
                return isNaN(d.getTime()) ? dateStr :
                    (d.toLocaleDateString('en-ZA', { day: '2-digit', month: 'short', year: 'numeric' }) +
                     ' ' + d.toLocaleTimeString('en-ZA', { hour: '2-digit', minute: '2-digit' }));
            };
        }
        function esc(s) { return (window.escHtml ? window.escHtml(s) : String(s == null ? '' : s)); }
        function lcIsAdmin() { return window.currentUserRole === 'administrator'; }
        function lcDebounce(fn, ms) { var t; return function () { var a = arguments, c = this; clearTimeout(t); t = setTimeout(function () { fn.apply(c, a); }, ms); }; }

        // Activate a legal tab programmatically (quick actions + cross-links)
        window.lcActivateTab = function (panelId) {
            var btn = document.querySelector('#lcTabBar .atl-tab-btn[data-um-tab="' + panelId + '"]');
            if (btn) btn.click();
        };

        // Lazy-load each tab's data on activation (runs in addition to initTabs' panel switch)
        $(document).on('click', '#lcTabBar .atl-tab-btn', function () {
            switch (this.getAttribute('data-um-tab')) {
                case 'lcPanelOverview': loadLegalOverview(); break;
                case 'lcPanelPrivacy': lcInitEditor('privacy_policy'); break;
                case 'lcPanelTerms': lcInitEditor('terms_of_use'); break;
                case 'lcPanelCookie': lcInitEditor('cookie_policy'); break;
                case 'lcPanelRefund': lcInitEditor('refund_policy'); break;
                case 'lcPanelConsentAudit': loadConsentAudit(true); break;
                case 'lcPanelContracts': loadLegalContracts(true); break;
                case 'lcPanelVersionHistory': loadLegalVersionHistory(); break;
            }
        });

        // ---- Document editors (Tabs 2/3/4) ----
        // Legacy Quill editors — empty now that all doc types use the structured workspace
        var LC_DOC = {};

        // Structured document types use the new workspace
        var SD_TYPES = { terms_of_use: true, privacy_policy: true, cookie_policy: true, refund_policy: true };

        function lcApplyEditorGating(cfg) {
            var admin = lcIsAdmin();
            if (window[cfg.quill]) window[cfg.quill].enable(admin);
            var panel = document.getElementById(cfg.panel);
            if (!panel) return;
            panel.querySelectorAll('button[onclick^="saveLegalDraft"], button[onclick^="publishLegalDocument"]').forEach(function (b) { b.style.display = admin ? '' : 'none'; });
            var sum = document.getElementById(cfg.summary); if (sum) sum.style.display = admin ? '' : 'none';
            var noticeId = cfg.panel + '-roNotice';
            var existing = document.getElementById(noticeId);
            if (!admin && !existing) {
                var host = document.getElementById(cfg.editor);
                var card = host && host.closest('.atl-card');
                if (card) {
                    var n = document.createElement('div');
                    n.id = noticeId; n.className = 'um-security-tips'; n.style.marginTop = '14px';
                    n.innerHTML = '<i class="fa-solid fa-lock"></i><span>Read-only: administrator access is required to edit legal documents.</span>';
                    card.appendChild(n);
                }
            } else if (admin && existing) { existing.remove(); }
        }
        var legalDocToolbar = [['bold', 'italic', 'underline'], [{ list: 'ordered' }, { list: 'bullet' }], ['link', 'blockquote'], ['clean']];
        var legacyDocToolbar = [[{ header: [1, 2, 3, false] }], ['bold', 'italic', 'underline'], [{ list: 'ordered' }, { list: 'bullet' }], ['link', 'blockquote'], ['clean']];

        // ---- Structured Document state (Terms of Use) ----
        var _sdState = {};

        function sdGetState(type) {
            if (!_sdState[type]) _sdState[type] = { sections: [], preamble_html: '', activeId: null, preambleQuill: null, sectionQuill: null, dirty: false };
            return _sdState[type];
        }

        function sdComputeNumbering(sections, prefix) {
            var result = [];
            sections.forEach(function (s, i) {
                var num = prefix ? prefix + '.' + (i + 1) : String(i + 1);
                result.push({ id: s.id, number: num, heading: s.heading, depth: prefix ? (prefix.split('.').length) : 0 });
                if (s.children && s.children.length) {
                    result = result.concat(sdComputeNumbering(s.children, num));
                }
            });
            return result;
        }

        function sdFindSection(sections, id) {
            for (var i = 0; i < sections.length; i++) {
                if (sections[i].id === id) return { parent: sections, index: i, section: sections[i] };
                if (sections[i].children) {
                    var found = sdFindSection(sections[i].children, id);
                    if (found) return found;
                }
            }
            return null;
        }

        function sdPrefixFor(type) {
            var map = { terms_of_use: 'sdTerms', privacy_policy: 'sdPrivacy', cookie_policy: 'sdCookie', refund_policy: 'sdRefund' };
            return map[type] || 'sd' + type.replace(/_/g, '');
        }
        function sdStatusIdFor(type) {
            var map = { terms_of_use: 'lcTermsStatus', privacy_policy: 'lcPrivacyStatus', cookie_policy: 'lcCookieStatus', refund_policy: 'lcRefundStatus' };
            return map[type] || 'lcTermsStatus';
        }
        function sdMetaIdFor(type) {
            var map = { terms_of_use: 'lcTermsMeta', privacy_policy: 'lcPrivacyMeta', cookie_policy: 'lcCookieMeta', refund_policy: 'lcRefundMeta' };
            return map[type] || 'lcTermsMeta';
        }
        function sdVersionsIdFor(type) {
            var map = { terms_of_use: 'lcTermsVersions', privacy_policy: 'lcPrivacyVersions', cookie_policy: 'lcCookieVersions', refund_policy: 'lcRefundVersions' };
            return map[type] || 'lcTermsVersions';
        }
        function sdSummaryIdFor(type) {
            var map = { terms_of_use: 'lcTermsChangeSummary', privacy_policy: 'lcPrivacyChangeSummary', cookie_policy: 'lcCookieChangeSummary', refund_policy: 'lcRefundChangeSummary' };
            return map[type] || 'lcTermsChangeSummary';
        }
        function sdPanelIdFor(type) {
            var map = { terms_of_use: 'lcPanelTerms', privacy_policy: 'lcPanelPrivacy', cookie_policy: 'lcPanelCookie', refund_policy: 'lcPanelRefund' };
            return map[type] || 'lcPanelTerms';
        }
        function sdLabelFor(type) {
            var map = { terms_of_use: 'Terms of Use', privacy_policy: 'Privacy Policy', cookie_policy: 'Cookie & Consent Policy', refund_policy: 'Refund & Cancellation Policy' };
            return map[type] || type;
        }

        window.sdToggleOutline = function (btn) {
            var card = btn.closest('.sd-outline');
            if (!card) return;
            card.classList.toggle('collapsed');
            btn.title = card.classList.contains('collapsed') ? 'Expand outline' : 'Collapse outline';
        };

        function sdRenderOutline(type) {
            var st = sdGetState(type), pfx = sdPrefixFor(type);
            var host = document.getElementById(pfx + 'Outline');
            if (!host) return;
            var numbered = sdComputeNumbering(st.sections, '');
            if (!numbered.length) {
                host.innerHTML = '<p class="text-muted" style="font-size:12px;">No sections yet. Click + to add one.</p>';
                return;
            }
            host.innerHTML = numbered.map(function (n) {
                var cls = 'sd-outline-item' + (st.activeId === n.id ? ' active' : '');
                return '<div class="' + cls + '" data-id="' + n.id + '" data-depth="' + n.depth + '" onclick="sdSelectSection(\'' + type + '\',\'' + n.id + '\')">' +
                    '<span class="sd-drag" title="Drag to reorder"><i class="fa-solid fa-grip-vertical"></i></span>' +
                    '<span class="sd-num">' + esc(n.number) + '</span>' +
                    '<span class="sd-heading">' + esc(n.heading || '(untitled)') + '</span></div>';
            }).join('');
            sdInitOutlineDrag(type);
        }

        function sdInitOutlineDrag(type) {
            var pfx = sdPrefixFor(type);
            var host = document.getElementById(pfx + 'Outline');
            if (!host) return;
            var items = host.querySelectorAll('.sd-outline-item');
            var dragged = null;
            items.forEach(function (el) {
                var grip = el.querySelector('.sd-drag');
                if (!grip) return;
                grip.addEventListener('mousedown', function (e) { e.stopPropagation(); });
                el.setAttribute('draggable', 'true');
                el.addEventListener('dragstart', function (e) {
                    dragged = el;
                    el.style.opacity = '0.4';
                    e.dataTransfer.effectAllowed = 'move';
                });
                el.addEventListener('dragend', function () {
                    el.style.opacity = '';
                    dragged = null;
                    host.querySelectorAll('.sd-outline-item').forEach(function (x) { x.style.borderTop = ''; });
                });
                el.addEventListener('dragover', function (e) {
                    e.preventDefault();
                    if (dragged && dragged !== el) el.style.borderTop = '2px solid var(--atl-amber)';
                });
                el.addEventListener('dragleave', function () { el.style.borderTop = ''; });
                el.addEventListener('drop', function (e) {
                    e.preventDefault();
                    el.style.borderTop = '';
                    if (!dragged || dragged === el) return;
                    var fromId = dragged.getAttribute('data-id');
                    var toId = el.getAttribute('data-id');
                    sdMoveSection(type, fromId, toId);
                });
            });
        }

        function sdMoveSection(type, fromId, toId) {
            var st = sdGetState(type);
            var from = sdFindSection(st.sections, fromId);
            var to = sdFindSection(st.sections, toId);
            if (!from || !to || from.parent !== to.parent) return;
            var item = from.parent.splice(from.index, 1)[0];
            var newTo = sdFindSection(st.sections, toId);
            if (!newTo) { from.parent.splice(from.index, 0, item); return; }
            newTo.parent.splice(newTo.index, 0, item);
            st.dirty = true;
            sdRenderOutline(type);
        }

        window.sdSelectSection = function (type, sectionId) {
            var st = sdGetState(type), pfx = sdPrefixFor(type);
            sdSaveActiveToState(type);
            st.activeId = sectionId;
            var found = sdFindSection(st.sections, sectionId);
            if (!found) return;
            var card = document.getElementById(pfx + 'SectionCard');
            card.style.display = '';
            var hint = document.getElementById(pfx + 'EmptyHint');
            if (hint) hint.style.display = 'none';
            var numbered = sdComputeNumbering(st.sections, '');
            var numInfo = numbered.find(function (n) { return n.id === sectionId; });
            document.getElementById(pfx + 'SectionNum').textContent = (numInfo ? numInfo.number : '') + '.';
            var headingInput = document.getElementById(pfx + 'SectionHeading');
            headingInput.value = found.section.heading || '';
            if (!st._headingBound) {
                st._headingBound = true;
                headingInput.addEventListener('input', function () {
                    st.dirty = true;
                    if (st.activeId) {
                        var f = sdFindSection(st.sections, st.activeId);
                        if (f) { f.section.heading = headingInput.value.substring(0, 200); sdRenderOutline(type); }
                    }
                });
            }
            if (!st.sectionQuill) {
                st.sectionQuill = new Quill('#' + pfx + 'SectionEditor', { theme: 'snow', modules: { toolbar: legalDocToolbar } });
                st.sectionQuill.on('text-change', function () { st.dirty = true; });
            }
            st.sectionQuill.root.innerHTML = found.section.body_html || '';
            st.sectionQuill.enable(lcIsAdmin());
            sdRenderOutline(type);
        };

        function sdSaveActiveToState(type) {
            var st = sdGetState(type), pfx = sdPrefixFor(type);
            if (!st.activeId) return;
            var found = sdFindSection(st.sections, st.activeId);
            if (!found) return;
            var headingInput = document.getElementById(pfx + 'SectionHeading');
            if (headingInput) found.section.heading = headingInput.value.substring(0, 200);
            if (st.sectionQuill) found.section.body_html = st.sectionQuill.root.innerHTML;
        }

        window.sdAddSection = function (type) {
            var st = sdGetState(type);
            sdSaveActiveToState(type);
            var id = Date.now().toString(36) + Math.random().toString(36).substr(2, 6);
            st.sections.push({ id: id, heading: '', body_html: '', children: [] });
            st.dirty = true;
            sdRenderOutline(type);
            sdSelectSection(type, id);
        };

        window.sdAddChild = function (type) {
            var st = sdGetState(type);
            if (!st.activeId) return;
            sdSaveActiveToState(type);
            var found = sdFindSection(st.sections, st.activeId);
            if (!found) return;
            if (!found.section.children) found.section.children = [];
            if (found.section.children.length >= 10) { window.notificationService.showError('Maximum 10 subsections per section.'); return; }
            var numbered = sdComputeNumbering(st.sections, '');
            var depth = (numbered.find(function (n) { return n.id === st.activeId; }) || {}).depth || 0;
            if (depth >= 2) { window.notificationService.showError('Maximum nesting depth reached (3 levels).'); return; }
            var id = Date.now().toString(36) + Math.random().toString(36).substr(2, 6);
            found.section.children.push({ id: id, heading: '', body_html: '', children: [] });
            st.dirty = true;
            sdRenderOutline(type);
            sdSelectSection(type, id);
        };

        window.sdDeleteSection = async function (type) {
            var st = sdGetState(type);
            if (!st.activeId) return;
            var found = sdFindSection(st.sections, st.activeId);
            if (!found) return;
            var hasChildren = found.section.children && found.section.children.length;
            var msg = hasChildren ? 'Delete this section and its ' + found.section.children.length + ' subsection(s)?' : 'Delete this section?';
            if (!(await window.notificationService.showConfirm({ message: msg, isDestructive: true }))) return;
            found.parent.splice(found.index, 1);
            st.activeId = null;
            st.dirty = true;
            var pfx = sdPrefixFor(type);
            document.getElementById(pfx + 'SectionCard').style.display = 'none';
            var hint = document.getElementById(pfx + 'EmptyHint');
            if (hint) hint.style.display = '';
            sdRenderOutline(type);
        };

        window.sdSaveDraft = async function (type) {
            var st = sdGetState(type);
            sdSaveActiveToState(type);
            var summaryId = sdSummaryIdFor(type);
            var summary = (document.getElementById(summaryId).value || '').substring(0, 500);
            try {
                var r = await apiCall('/api/admin/legal/documents/' + type + '/draft', 'POST', {
                    sections_json: JSON.stringify(st.sections),
                    preamble_html: st.preamble_html || '',
                    change_summary: summary
                });
                if (!r || !r.success) throw new Error((r && r.message) || 'save failed');
                window.notificationService.showSuccess('Draft saved (version ' + r.version.version_number + ').');
                document.getElementById(summaryId).value = '';
                st.dirty = false;
                sdLoadDocument(type);
            } catch (e) { window.notificationService.showError((e && e.message) || 'Could not save draft.'); }
        };

        window.sdPublishDocument = async function (type) {
            sdSaveActiveToState(type);
            var st = sdGetState(type);
            if (st.dirty) {
                if (!(await window.notificationService.showConfirm({ message: 'You have unsaved changes. Save as draft first, then publish?', isDestructive: false }))) return;
                await sdSaveDraft(type);
            }
            if (!(await window.notificationService.showConfirm({ message: 'Publish the latest version? It becomes the live public document immediately.', isDestructive: false }))) return;
            try {
                var r = await apiCall('/api/admin/legal/documents/' + type + '/publish', 'POST', {});
                if (!r || !r.success) throw new Error('publish failed');
                window.notificationService.showSuccess('Published version ' + r.version_number + '.');
                sdLoadDocument(type);
            } catch (e) { window.notificationService.showError('Could not publish document.'); }
        };

        window.sdPreviewDocument = function (type) {
            var st = sdGetState(type);
            sdSaveActiveToState(type);
            var html = '';
            st.sections.forEach(function (s, i) {
                html += sdRenderSectionPreview(s, String(i + 1));
            });
            document.getElementById('lcPreviewModalTitle').textContent = sdLabelFor(type) + ' — Preview';
            document.getElementById('lcPreviewModalBody').innerHTML = '<div class="sd-preview-body">' + html + '</div>';
            $('#lcPreviewModal').modal('show');
        };

        function sdRenderSectionPreview(section, num) {
            var html = '<h5>' + esc(num) + '. ' + esc(section.heading || '(untitled)') + '</h5>';
            if (section.body_html) html += section.body_html;
            (section.children || []).forEach(function (c, j) {
                html += sdRenderSectionPreview(c, num + '.' + (j + 1));
            });
            return html;
        }

        function sdParseHtmlToSections(html) {
            if (!html) return [];
            var tmp = document.createElement('div');
            tmp.innerHTML = html;
            var headings = tmp.querySelectorAll('h1,h2,h3,h4,h5,h6');
            if (!headings.length) return [];
            var sections = [];
            headings.forEach(function (h) {
                var rawHeading = (h.textContent || '').trim().replace(/^\d+(\.\d+)*\.?\s*/, '');
                if (!rawHeading) rawHeading = (h.textContent || '').trim();
                var body = '';
                var el = h.nextElementSibling;
                while (el && !el.matches('h1,h2,h3,h4,h5,h6')) {
                    body += el.outerHTML;
                    el = el.nextElementSibling;
                }
                sections.push({
                    id: Date.now().toString(36) + Math.random().toString(36).substr(2, 6) + sections.length,
                    heading: rawHeading,
                    body_html: body,
                    children: []
                });
            });
            return sections;
        }

        async function sdLoadDocument(type) {
            var st = sdGetState(type), pfx = sdPrefixFor(type);
            try {
                var r = await apiCall('/api/admin/legal/documents/' + type);
                if (!r || !r.success) throw new Error('load failed');
                var doc = r.document;

                if (doc.current_sections_json) {
                    try {
                        var data = JSON.parse(doc.current_sections_json);
                        st.sections = data.sections || [];
                        st.preamble_html = data.preamble_html || '';
                    } catch (e) {
                        st.sections = sdParseHtmlToSections(doc.current_content_html);
                        st.preamble_html = '';
                    }
                } else if (doc.current_content_html) {
                    st.sections = sdParseHtmlToSections(doc.current_content_html);
                    st.preamble_html = '';
                } else {
                    st.sections = [];
                    st.preamble_html = '';
                }

                st.activeId = null;
                st.dirty = false;
                document.getElementById(pfx + 'SectionCard').style.display = 'none';
                var hint = document.getElementById(pfx + 'EmptyHint');
                if (hint) hint.style.display = st.sections.length ? '' : '';

                var statusEl = document.getElementById(sdStatusIdFor(type));
                var published = doc.status === 'published';
                if (statusEl) {
                    statusEl.textContent = published ? 'Published' : 'Draft';
                    statusEl.className = 'lc-doc-status ' + (published ? 'lc-doc-status--published' : 'lc-doc-status--draft');
                }
                var metaEl = document.getElementById(sdMetaIdFor(type));
                if (metaEl) metaEl.textContent = 'Version ' + (doc.current_version_number || '-') +
                    (doc.last_published_by ? ' · by ' + doc.last_published_by : '') +
                    (doc.last_published_at ? ' · ' + formatDate(doc.last_published_at) : '');
                lcRenderMiniVersions(sdVersionsIdFor(type), type, (doc.versions || []).slice(0, 5));
                sdRenderOutline(type);

                if (st.sections.length) {
                    sdSelectSection(type, st.sections[0].id);
                }

                // RBAC gating
                var admin = lcIsAdmin();
                var panel = document.getElementById(sdPanelIdFor(type));
                if (panel) panel.querySelectorAll('button[onclick^="sdSaveDraft"], button[onclick^="sdPublishDocument"], button[onclick^="sdAddSection"], button[onclick^="sdAddChild"], button[onclick^="sdDeleteSection"]').forEach(function (b) { b.style.display = admin ? '' : 'none'; });
            } catch (e) { console.error('sdLoadDocument error:', e); window.notificationService.showError('Could not load document.'); }
        }

        window.lcInitEditor = function (type) {
            if (SD_TYPES[type]) { sdLoadDocument(type); return; }
            var cfg = LC_DOC[type]; if (!cfg) return;
            if (!window[cfg.init]) {
                if (typeof Quill === 'undefined') { window.notificationService.showError('Editor library unavailable.'); return; }
                window[cfg.quill] = new Quill('#' + cfg.editor, { theme: 'snow', modules: { toolbar: legacyDocToolbar } });
                window[cfg.init] = true;
            }
            loadLegalDocument(type);
        };

        function lcRenderMiniVersions(containerId, type, versions) {
            var host = document.getElementById(containerId);
            if (!host) return;
            if (!versions.length) { host.innerHTML = '<p class="text-muted" style="font-size:12px;">No versions yet.</p>'; return; }
            host.innerHTML = versions.map(function (v) {
                var badge = v.is_published == 1
                    ? '<span class="lc-doc-status lc-doc-status--published" style="padding:2px 8px;font-size:9px;">Published</span>'
                    : '<span class="lc-doc-status lc-doc-status--draft" style="padding:2px 8px;font-size:9px;">Draft</span>';
                var restoreBtn = lcIsAdmin() ? '<button class="um-btn um-btn--ghost um-btn--sm" onclick="restoreLegalVersion(\'' + type + '\',' + v.id + ')">Restore</button>' : '';
                return '<div class="lc-version-item"><div style="min-width:0;"><span class="lc-version-num">v' + esc(v.version_number) + '</span> ' + badge +
                    '<div class="lc-version-meta">' + formatDate(v.created_at) + '</div></div>' + restoreBtn + '</div>';
            }).join('');
        }

        window.loadLegalDocument = async function (type) {
            if (SD_TYPES[type]) { sdLoadDocument(type); return; }
            var cfg = LC_DOC[type]; if (!cfg) return;
            try {
                var r = await apiCall('/api/admin/legal/documents/' + type);
                if (!r || !r.success) throw new Error('load failed');
                var doc = r.document;
                if (window[cfg.quill]) window[cfg.quill].root.innerHTML = doc.current_content_html || '';
                var statusEl = document.getElementById(cfg.status);
                var published = doc.status === 'published';
                statusEl.textContent = published ? 'Published' : 'Draft';
                statusEl.className = 'lc-doc-status ' + (published ? 'lc-doc-status--published' : 'lc-doc-status--draft');
                document.getElementById(cfg.meta).textContent = 'Version ' + (doc.current_version_number || '-') +
                    (doc.last_published_by ? ' · by ' + doc.last_published_by : '') +
                    (doc.last_published_at ? ' · ' + formatDate(doc.last_published_at) : '');
                lcRenderMiniVersions(cfg.versions, type, (doc.versions || []).slice(0, 5));
                lcApplyEditorGating(cfg);
            } catch (e) { window.notificationService.showError('Could not load document.'); }
        };

        window.saveLegalDraft = async function (type) {
            if (SD_TYPES[type]) { sdSaveDraft(type); return; }
            var cfg = LC_DOC[type]; if (!cfg || !window[cfg.quill]) return;
            var content = window[cfg.quill].root.innerHTML;
            if (!content || !window[cfg.quill].getText().trim()) { window.notificationService.showError('Content cannot be empty.'); return; }
            var summary = (document.getElementById(cfg.summary).value || '').substring(0, 500);
            try {
                var r = await apiCall('/api/admin/legal/documents/' + type + '/draft', 'POST', { content_html: content, change_summary: summary });
                if (!r || !r.success) throw new Error('save failed');
                window.notificationService.showSuccess('Draft saved (version ' + r.version.version_number + ').');
                document.getElementById(cfg.summary).value = '';
                loadLegalDocument(type);
            } catch (e) { window.notificationService.showError('Could not save draft.'); }
        };

        window.publishLegalDocument = async function (type) {
            if (SD_TYPES[type]) { sdPublishDocument(type); return; }
            if (!(await window.notificationService.showConfirm({ message: 'Publish the latest version of this document? It becomes the live version.', isDestructive: false }))) return;
            try {
                var r = await apiCall('/api/admin/legal/documents/' + type + '/publish', 'POST', {});
                if (!r || !r.success) throw new Error('publish failed');
                window.notificationService.showSuccess('Published version ' + r.version_number + '.');
                loadLegalDocument(type);
            } catch (e) { window.notificationService.showError('Could not publish document.'); }
        };

        window.restoreLegalVersion = async function (type, versionId) {
            if (!(await window.notificationService.showConfirm({ message: 'Restore this version as a new draft? Your current content is kept as history.', isDestructive: false }))) return;
            try {
                var r = await apiCall('/api/admin/legal/documents/' + type + '/restore/' + versionId, 'POST', {});
                if (!r || !r.success) throw new Error('restore failed');
                window.notificationService.showSuccess('Restored as a new draft.');
                lcInitEditor(type);
                var vhPanel = document.getElementById('lcPanelVersionHistory');
                if (vhPanel && vhPanel.classList.contains('active')) loadLegalVersionHistory();
            } catch (e) { window.notificationService.showError('Could not restore version.'); }
        };

        // ---- Overview (Tab 1) ----
        window.loadLegalOverview = async function () {
            try {
                var r = await apiCall('/api/admin/legal/overview');
                if (!r || !r.success) throw new Error('overview failed');
                var s = r.stats || {};
                document.getElementById('lcStatDocs').textContent = s.active_documents != null ? s.active_documents : '-';
                document.getElementById('lcStatVersions').textContent = s.published_versions != null ? s.published_versions : '-';
                document.getElementById('lcStatConsent').textContent = s.total_consent_records != null ? s.total_consent_records : '-';
                document.getElementById('lcStatSigned').textContent = s.signed_contracts != null ? s.signed_contracts : '-';
                document.getElementById('lcStatDraft').textContent = s.draft_contracts != null ? s.draft_contracts : '-';
                var act = r.recent_activity || [];
                var host = document.getElementById('lcRecentActivity');
                host.innerHTML = act.length ? act.map(function (a) {
                    return '<div class="lc-version-item"><div style="min-width:0;"><span class="lc-version-num">v' + esc(a.version_number) + '</span> <strong style="color:var(--atl-ink);font-size:12px;">' + esc(a.title) + '</strong>' +
                        '<div class="lc-version-meta">' + (a.is_published == 1 ? 'Published' : 'Draft') + ' · ' + formatDate(a.created_at) + (a.change_summary ? ' · ' + esc(a.change_summary) : '') + '</div></div></div>';
                }).join('') : '<p class="text-muted">No recent activity.</p>';
            } catch (e) {
                ['lcStatDocs', 'lcStatVersions', 'lcStatConsent', 'lcStatSigned', 'lcStatDraft'].forEach(function (id) { var el = document.getElementById(id); if (el) el.textContent = '-'; });
                window.notificationService.showError('Could not load legal overview.');
            }
        };

        // ---- Consent Audit (Tab 5) ----
        var lcConsentPage = 1;
        window.loadConsentAudit = async function (reset) {
            if (reset) lcConsentPage = 1;
            var search = document.getElementById('lcConsentSearch').value || '';
            var type = document.getElementById('lcConsentType').value || 'all';
            var limit = document.getElementById('lcConsentLimit').value || 20;
            try {
                var r = await apiCall('/api/admin/legal/consent-audit?page=' + lcConsentPage + '&limit=' + limit + '&type=' + encodeURIComponent(type) + '&search=' + encodeURIComponent(search));
                if (!r || !r.success) throw new Error('consent failed');
                var tb = document.getElementById('lcConsentTable');
                if (!r.records.length) { tb.innerHTML = ''; document.getElementById('lcConsentEmpty').style.display = 'block'; }
                else {
                    document.getElementById('lcConsentEmpty').style.display = 'none';
                    tb.innerHTML = r.records.map(function (rec) {
                        return '<tr><td>' + rec.id + '</td><td>' + formatDate(rec.consented_at) + '</td>' +
                            '<td><span class="atl-badge atl-badge--info">' + esc(rec.consent_source || 'public_form') + '</span></td>' +
                            '<td>' + esc(rec.booking_name || '-') + '<br><small style="color:var(--atl-muted)">' + esc(rec.booking_email || rec.source_email || '-') + '</small></td>' +
                            '<td style="font-family:var(--atl-mono,monospace);font-size:11px;">' + esc(rec.ip_address || '-') + '</td>' +
                            '<td>' + esc(rec.consent_type || 'booking') + '</td><td>' + esc(rec.policy_version || '-') + '</td></tr>';
                    }).join('');
                }
                document.getElementById('lcConsentPageInfo').textContent = 'Page ' + r.page + ' of ' + (r.pages || 1) + ' · ' + r.total + ' records';
                document.getElementById('lcConsentPrev').disabled = r.page <= 1;
                document.getElementById('lcConsentNext').disabled = r.page >= (r.pages || 1);
            } catch (e) { window.notificationService.showError('Could not load consent records.'); }
        };
        window.exportConsentCsv = async function () {
            try {
                var type = document.getElementById('lcConsentType').value || 'all';
                var search = document.getElementById('lcConsentSearch').value || '';
                var r = await apiCall('/api/admin/legal/consent-audit?page=1&limit=10000&type=' + encodeURIComponent(type) + '&search=' + encodeURIComponent(search));
                if (!r || !r.success) throw new Error('export failed');
                var rows = [['ID', 'Date', 'Consent Type', 'Source', 'Name', 'Email', 'IP Address', 'Policy Version']];
                r.records.forEach(function (rec) { rows.push([rec.id, rec.consented_at, rec.consent_type || 'booking', rec.consent_source || '', rec.booking_name || '', rec.booking_email || rec.source_email || '', rec.ip_address || '', rec.policy_version || '']); });
                var csv = rows.map(function (row) { return row.map(function (c) { return '"' + String(c == null ? '' : c).replace(/"/g, '""') + '"'; }).join(','); }).join('\r\n');
                var blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
                var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'consent-audit-' + new Date().toISOString().slice(0, 10) + '.csv';
                document.body.appendChild(a); a.click(); document.body.removeChild(a); URL.revokeObjectURL(a.href);
            } catch (e) { window.notificationService.showError('Export failed. Try again or reduce the range.'); }
        };
        $(document).on('input', '#lcConsentSearch', lcDebounce(function () { loadConsentAudit(true); }, 300));
        $(document).on('change', '#lcConsentType, #lcConsentLimit', function () { loadConsentAudit(true); });
        $(document).on('click', '#lcConsentPrev', function () { if (lcConsentPage > 1) { lcConsentPage--; loadConsentAudit(); } });
        $(document).on('click', '#lcConsentNext', function () { lcConsentPage++; loadConsentAudit(); });

        // ---- Contract Registry (Tab 7) ----
        var lcContractPage = 1;
        window.loadLegalContracts = async function (reset) {
            if (reset) lcContractPage = 1;
            var search = document.getElementById('lcContractSearch').value || '';
            var status = document.getElementById('lcContractStatus').value || 'all';
            var limit = document.getElementById('lcContractLimit').value || 20;
            try {
                var r = await apiCall('/api/admin/legal/contracts?page=' + lcContractPage + '&limit=' + limit + '&status=' + encodeURIComponent(status) + '&search=' + encodeURIComponent(search));
                if (!r || !r.success) throw new Error('contracts failed');
                var tb = document.getElementById('lcContractsTbody');
                if (!r.contracts.length) { tb.innerHTML = ''; document.getElementById('lcContractsEmpty').style.display = 'block'; }
                else {
                    document.getElementById('lcContractsEmpty').style.display = 'none';
                    tb.innerHTML = r.contracts.map(function (c) {
                        var st = c.status === 'signed' ? '<span class="atl-badge atl-badge--confirmed">Signed</span>' : '<span class="atl-badge atl-badge--pending">' + esc(c.status || 'draft') + '</span>';
                        var client = c.client_name ? esc(c.client_name) : '<em style="color:var(--atl-muted)">Deleted Booking</em>';
                        var act = c.booking_id ? '<button class="um-btn um-btn--ghost um-btn--sm" onclick="lcViewBooking(' + c.booking_id + ')">View Booking</button>' : '-';
                        if (c.booking_id && c.pdf_url && c.status !== 'signed' && c.is_frozen !== 1) {
                            act += ' <button class="um-btn um-btn--ghost um-btn--sm" onclick="lcSendContract(' + c.booking_id + ', this)">' + (c.status === 'draft' ? 'Send' : 'Re-send') + '</button>';
                        }
                        // Booking/payment column exists to catch the exact risk this registry can't
                        // otherwise show: a booking that's moved past acceptance (or already fully
                        // paid — including via a client's own self-service deposit, which can
                        // auto-confirm with no admin click at all) while this contract is still
                        // unsigned. Flag that specific combination in clay; otherwise render plainly.
                        var bStatus = c.booking_status || '-';
                        var pStatus = c.booking_payment_status || '';
                        var payLblMap = { PAID: '✓ Paid', DEPOSIT_PAID: '◐ Deposit', PARTIALLY_PAID: '◑ Partial', UNPAID: '○ Unpaid' };
                        var payText = payLblMap[pStatus] || pStatus || '';
                        var riskyGap = ['ACCEPTED', 'CONFIRMED', 'COMPLETED'].includes(bStatus) && c.status !== 'signed' && c.is_frozen !== 1;
                        var bookingCell = '<span' + (riskyGap ? ' style="color:var(--atl-clay);font-weight:600;" title="Booking has moved past acceptance but this contract is not signed"' : '') + '>' + esc(bStatus) + (payText ? ' · ' + esc(payText) : '') + '</span>';
                        return '<tr><td>' + c.id + '</td><td>' + client + '<br><small style="color:var(--atl-muted)">' + esc(c.client_email || '') + '</small></td>' +
                            '<td>' + esc(c.event_name || '-') + '</td><td>' + (c.event_date ? formatDate(c.event_date) : '-') + '</td><td>' + st + '</td>' +
                            '<td>' + bookingCell + '</td>' +
                            '<td>' + esc(c.template_version || '-') + '</td><td>' + esc(c.signed_by || '-') + '</td><td>' + (c.signed_date ? formatDate(c.signed_date) : '-') + '</td><td>' + act + '</td></tr>';
                    }).join('');
                }
                document.getElementById('lcContractsPageInfo').textContent = 'Page ' + r.page + ' of ' + (r.pages || 1) + ' · ' + r.total + ' contracts';
                document.getElementById('lcContractsPrev').disabled = r.page <= 1;
                document.getElementById('lcContractsNext').disabled = r.page >= (r.pages || 1);
            } catch (e) { window.notificationService.showError('Could not load contracts.'); }
        };
        window.lcViewBooking = function (bookingId) {
            if (typeof switchTab === 'function') switchTab('bookingsAdmin');
            try { $('#bookingStatusFilter').val('All').trigger('change'); } catch (e) {}
            setTimeout(function () {
                if (typeof window.toggleBookingDetail === 'function') window.toggleBookingDetail(bookingId, true);
            }, 400);
        };
        // Emails the contract straight from the registry list — same route as the Deal View's
        // Send to Client button, so both surfaces share one source of truth (no duplicated logic).
        window.lcSendContract = async function (bookingId, btn) {
            var $btn = $(btn);
            var orig = $btn.html();
            $btn.prop('disabled', true).html('<i class="fa-solid fa-spinner fa-spin"></i>');
            try {
                var r = await apiCall('/api/admin/bookings/' + bookingId + '/contract/send', 'POST', {});
                if (r && r.success) {
                    window.notificationService.showSuccess('Contract sent. The client can now review and sign it online.');
                    loadLegalContracts();
                } else {
                    window.notificationService.showError((r && r.message) || 'Could not send the contract.');
                    $btn.prop('disabled', false).html(orig);
                }
            } catch (e) {
                window.notificationService.showError((e && e.message) || 'Could not send the contract.');
                $btn.prop('disabled', false).html(orig);
            }
        };
        $(document).on('input', '#lcContractSearch', lcDebounce(function () { loadLegalContracts(true); }, 300));
        $(document).on('change', '#lcContractStatus, #lcContractLimit', function () { loadLegalContracts(true); });
        $(document).on('click', '#lcContractsPrev', function () { if (lcContractPage > 1) { lcContractPage--; loadLegalContracts(); } });
        $(document).on('click', '#lcContractsNext', function () { lcContractPage++; loadLegalContracts(); });

        // ---- Version History (Tab 8) ----
        window.loadLegalVersionHistory = async function () {
            var type = document.getElementById('lcVhType').value || 'all';
            var host = document.getElementById('lcVhList');
            host.innerHTML = '<p class="text-muted">Loading…</p>';
            try {
                var types = type === 'all' ? ['privacy_policy', 'terms_of_use', 'cookie_policy'] : [type];
                var results = await Promise.all(types.map(function (t) { return apiCall('/api/admin/legal/documents/' + t + '/history').catch(function () { return { versions: [] }; }); }));
                var merged = [];
                results.forEach(function (res, i) { (res.versions || []).forEach(function (v) { v.__type = types[i]; merged.push(v); }); });
                merged.sort(function (a, b) { return new Date(b.created_at) - new Date(a.created_at); });
                var search = (document.getElementById('lcVhSearch').value || '').toLowerCase().trim();
                if (search) merged = merged.filter(function (v) { return (v.change_summary || '').toLowerCase().indexOf(search) !== -1 || String(v.version_number || '').toLowerCase().indexOf(search) !== -1; });
                if (!merged.length) { host.innerHTML = '<p class="text-muted">No versions found.</p>'; return; }
                var titles = { privacy_policy: 'Privacy Policy', terms_of_use: 'Terms of Use', cookie_policy: 'Cookie & Consent' };
                host.innerHTML = merged.map(function (v) {
                    var badge = v.is_published == 1 ? '<span class="lc-doc-status lc-doc-status--published">Published</span>' : '<span class="lc-doc-status lc-doc-status--draft">Draft</span>';
                    return '<div class="lc-version-item" style="align-items:flex-start;"><div style="min-width:0;"><div style="margin-bottom:4px;"><span class="lc-version-num">' + esc(titles[v.__type] || v.__type) + ' v' + esc(v.version_number) + '</span> ' + badge + '</div>' +
                        '<div class="lc-version-meta">' + (v.published_by ? 'By ' + esc(v.published_by) + ' · ' : '') + formatDate(v.created_at) + (v.change_summary ? ' · ' + esc(v.change_summary) : '') + '</div></div>' +
                        '<div style="display:flex;gap:6px;flex-shrink:0;"><button class="um-btn um-btn--ghost um-btn--sm" onclick="lcPreviewVersion(' + v.id + ',\'' + v.__type + '\')">Preview</button>' +
                        (lcIsAdmin() ? '<button class="um-btn um-btn--ghost um-btn--sm" onclick="restoreLegalVersion(\'' + v.__type + '\',' + v.id + ')">Restore</button>' : '') + '</div></div>';
                }).join('');
            } catch (e) { host.innerHTML = '<p class="text-muted">Could not load version history.</p>'; }
        };
        window.lcPreviewVersion = async function (versionId, type) {
            try {
                var r = await apiCall('/api/admin/legal/documents/' + type + '/history');
                var v = (r.versions || []).find(function (x) { return x.id === versionId; });
                if (!v) { window.notificationService.showError('Version not found.'); return; }
                var titles = { privacy_policy: 'Privacy Policy', terms_of_use: 'Terms of Use', cookie_policy: 'Cookie & Consent' };
                document.getElementById('lcPreviewModalTitle').textContent = (titles[type] || type) + ' v' + v.version_number;
                document.getElementById('lcPreviewModalBody').innerHTML = v.content_html || '<p>(empty)</p>';
                $('#lcPreviewModal').modal('show');
            } catch (e) { window.notificationService.showError('Could not preview version.'); }
        };
        $(document).on('change', '#lcVhType', function () { loadLegalVersionHistory(); });
        $(document).on('input', '#lcVhSearch', lcDebounce(function () { loadLegalVersionHistory(); }, 300));
    })();
