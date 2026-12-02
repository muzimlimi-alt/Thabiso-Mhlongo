/* Roles & Permissions admin section — js/admin/roles-permissions.js
   Drives the #rolesAdmin section: role cards, permission matrix, perm-edit drawer,
   role create/edit drawer, and the RBAC audit log tab. */
(function () {
    'use strict';

    var $ = window.jQuery;
    var esc = typeof window.escHtml === 'function' ? window.escHtml : function (s) {
        return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    };

    var _rolesCache = null;
    var _matrixCache = null;

    function api(method, path, body) {
        var opts = { method: method, credentials: 'include', headers: { 'Content-Type': 'application/json', 'ngrok-skip-browser-warning': 'true' } };
        if (body) opts.body = JSON.stringify(body);
        return fetch(path, opts).then(function (r) { return r.json(); });
    }

    /* ================================================================
       PANEL 1 — Role Cards
    ================================================================ */
    function loadRoles() {
        api('GET', '/api/admin/roles').then(function (d) {
            if (!d.success) return;
            _rolesCache = d.roles;
            renderRoleCards(d.roles);
        });
    }

    var ROLE_ICONS = {
        administrator: 'fa-solid fa-crown',
        manager: 'fa-solid fa-briefcase',
        assistant: 'fa-solid fa-headset'
    };

    function renderRoleCards(roles) {
        var grid = document.getElementById('rbacRolesGrid');
        if (!grid) return;
        if (!roles.length) { grid.innerHTML = '<p class="ntf-empty">No roles found.</p>'; return; }
        grid.innerHTML = roles.map(function (r) {
            var badge = r.is_system ? 'system' : (r.status === 'active' ? 'custom' : 'inactive');
            var badgeLabel = r.is_system ? 'System' : (r.status === 'active' ? 'Custom' : 'Inactive');
            var icon = ROLE_ICONS[r.key] || 'fa-solid fa-user-shield';
            var badgeClass = badge === 'system' ? 'atl-badge--info' : (badge === 'custom' ? 'atl-badge--confirmed' : 'atl-badge--unpaid');
            var stats = [];
            stats.push((r.active_user_count || 0) + ' users');
            stats.push((r.permission_count || 0) + ' permissions');

            var html = '<article class="atl-edit-card" data-role-id="' + r.id + '">';
            html += '<div class="atl-card-inner" style="padding:16px 20px;">';
            html += '<div class="atl-edit-card__header" style="cursor:default; align-items:center;">';
            html += '<div class="rbac-role-icon"><i class="' + icon + '"></i></div>';
            html += '<div style="flex:1; min-width:0;">';
            html += '<h3 class="atl-edit-card__title">' + esc(r.name) + '</h3>';
            html += '<p class="atl-edit-card__subtitle" style="color:var(--atl-muted); font-size:12px;">' + stats.join(' &middot; ') + '</p>';
            html += '<div class="atl-edit-card__desc">';
            html += '<span class="atl-badge ' + badgeClass + '">' + badgeLabel + '</span>';
            if (r.description) html += ' &nbsp;<span style="color:var(--atl-muted); font-size:12px;">' + esc(r.description) + '</span>';
            html += '</div>';
            html += '</div>';
            html += '<div style="display:flex; flex-direction:column; align-items:flex-end; gap:6px; flex-shrink:0;">';
            if (!window.can || window.can('roles.manage')) html += '<button class="atl-btn atl-btn--ghost atl-btn--sm rbac-edit-perms" data-role-id="' + r.id + '" title="Edit permissions"><i class="fa-solid fa-sliders"></i></button>';
            if (!r.is_system) {
                if (!window.can || window.can('roles.edit')) html += '<button class="atl-btn atl-btn--ghost atl-btn--sm rbac-edit-role" data-role-id="' + r.id + '" title="Edit role"><i class="fa-solid fa-pen"></i></button>';
                if (!window.can || window.can('roles.delete')) html += '<button class="um-btn um-btn--danger um-btn--sm rbac-delete-role" data-role-id="' + r.id + '" data-role-name="' + esc(r.name) + '" title="Delete role"><i class="fa-solid fa-trash-can"></i></button>';
            }
            html += '</div>';
            html += '</div></div></article>';
            return html;
        }).join('');
    }

    /* ================================================================
       PANEL 2 — Permission Matrix (read-only overview)
    ================================================================ */
    function loadMatrix() {
        api('GET', '/api/admin/permissions').then(function (d) {
            if (!d.success) return;
            _matrixCache = d;
            renderMatrix(d);
        });
    }

    function renderMatrix(d) {
        var wrap = document.getElementById('rbacMatrixWrap');
        if (!wrap) return;
        var roles = d.roles || [];
        var perms = d.permissions || [];
        var modules = d.modules || [];

        // Build lookup: module key → sorted list of permission objects
        var byModule = {};
        perms.forEach(function (p) {
            if (!byModule[p.module]) byModule[p.module] = [];
            byModule[p.module].push(p);
        });

        // Build grant set per role: role.id → Set of permission keys
        var grantsByRole = {};
        roles.forEach(function (r) {
            grantsByRole[r.id] = new Set(r.grants || []);
        });

        var html = '<table class="rbac-matrix"><thead><tr><th>Permission</th>';
        roles.forEach(function (r) { html += '<th>' + esc(r.name) + '</th>'; });
        html += '</tr></thead><tbody>';

        modules.forEach(function (mod) {
            var modPerms = byModule[mod.key] || [];
            if (!modPerms.length) return;
            html += '<tr class="rbac-matrix__module"><td colspan="' + (roles.length + 1) + '">' + esc(mod.label || mod.key) + '</td></tr>';
            modPerms.forEach(function (p) {
                html += '<tr><td class="rbac-matrix__perm">' + esc(p.action) + '</td>';
                roles.forEach(function (r) {
                    if (grantsByRole[r.id] && grantsByRole[r.id].has(p.key)) {
                        html += '<td><i class="fa-solid fa-check rbac-matrix__check"></i></td>';
                    } else {
                        html += '<td><span class="rbac-matrix__blank">&mdash;</span></td>';
                    }
                });
                html += '</tr>';
            });
        });
        html += '</tbody></table>';
        wrap.innerHTML = html;
    }

    /* ================================================================
       PANEL 3 — RBAC Audit Log
    ================================================================ */
    function loadAuditLog() {
        api('GET', '/api/admin/audit_log?search=rbac_&limit=100').then(function (d) {
            var list = document.getElementById('rbacAuditList');
            if (!list) return;
            var rows = Array.isArray(d) ? d : (d.logs || d.rows || []);
            if (!rows.length) { list.innerHTML = '<p class="ntf-empty">No RBAC changes recorded yet.</p>'; return; }

            list.innerHTML = rows.map(function (r) {
                var changes = '';
                try { changes = typeof r.changes_json === 'string' ? r.changes_json : JSON.stringify(r.changes_json || ''); } catch (e) { changes = ''; }
                var ts = r.change_timestamp || r.created_at || '';
                var who = r.actor_username || r.actor_full_name || r.changed_by || 'system';
                return '<div class="rbac-audit-row">' +
                    '<div class="rbac-audit-row__icon"><i class="fa-solid fa-shield-halved"></i></div>' +
                    '<div class="rbac-audit-row__detail">' +
                    '<span class="rbac-audit-row__action">' + esc(r.action || '-') + '</span> on <strong>' + esc(r.table_name || '') + '</strong> #' + (r.record_id || '-') +
                    ' by ' + esc(who) +
                    (changes ? '<div style="font-size:11px; color:var(--atl-muted); margin-top:2px; word-break:break-all;">' + esc(changes.substring(0, 200)) + '</div>' : '') +
                    '</div>' +
                    '<span class="rbac-audit-row__time">' + esc(ts) + '</span>' +
                    '</div>';
            }).join('');
        });
    }

    /* ================================================================
       DRAWER — Create / Edit Role
    ================================================================ */
    function nameToKey(name) {
        return name.toLowerCase().replace(/\s+/g, '_').replace(/[^a-z0-9_-]/g, '');
    }

    function openRoleDrawer(roleId) {
        var $form = $('#rbacRoleForm');
        $form[0].reset();
        $('#rbacRoleId').val('');
        $('#rbacRoleBase').closest('.dk-field').show();
        dkMessage('#rbacRoleMsg', '', '');

        // Wire auto-fill: name → key (create mode only; listener is re-set each open)
        $('#rbacRoleName').off('input.rbacKey').on('input.rbacKey', function () {
            $('#rbacRoleKey').val(nameToKey($(this).val()));
        });

        if (roleId) {
            $('#rbacRoleDrawerTitle').text('Edit Role');
            $('#rbacRoleName').off('input.rbacKey'); // no auto-fill in edit mode
            var role = (_rolesCache || []).find(function (r) { return r.id === roleId; });
            if (role) {
                $('#rbacRoleId').val(role.id);
                $('#rbacRoleName').val(role.name);
                $('#rbacRoleKey').val(role.key);
                $('#rbacRoleDesc').val(role.description || '');
                $('#rbacRoleBase').val(role.base_role || 'manager').closest('.dk-field').hide();
            }
        } else {
            $('#rbacRoleDrawerTitle').text('New Role');
            $('#rbacRoleKey').val(''); // start blank; fills as user types
        }
        openAtlDrawer('rbacRoleDrawer');
    }

    function saveRole() {
        var id = $('#rbacRoleId').val();
        var payload = {
            name: $('#rbacRoleName').val().trim(),
            key: $('#rbacRoleKey').val().trim(),
            description: $('#rbacRoleDesc').val().trim(),
            base_role: $('#rbacRoleBase').val()
        };
        if (!payload.name) { dkMessage('#rbacRoleMsg', 'bad', 'Name is required.'); return; }
        if (!payload.key) { dkMessage('#rbacRoleMsg', 'bad', 'Key is required.'); return; }

        var method = id ? 'PUT' : 'POST';
        var url = id ? '/api/admin/roles/' + id : '/api/admin/roles';
        api(method, url, payload).then(function (d) {
            if (d.success) {
                closeAtlDrawer('rbacRoleDrawer');
                loadRoles();
                loadMatrix();
            } else {
                dkMessage('#rbacRoleMsg', 'bad', d.error || d.message || 'Save failed.');
            }
        });
    }

    /* ================================================================
       DRAWER — Edit Permissions (per role)
    ================================================================ */
    var _permEditRoleId = null;
    var _permEditData = null;

    function openPermDrawer(roleId) {
        _permEditRoleId = roleId;
        $('#rbacPermGrid').html('<p class="ntf-empty">Loading…</p>');
        dkMessage('#rbacPermMsg', '', '');

        api('GET', '/api/admin/roles/' + roleId).then(function (d) {
            if (!d.success) return;
            _permEditData = d;
            $('#rbacPermDrawerTitle').text('Permissions: ' + (d.role.name || d.role.key));
            renderPermEditor(d);
            openAtlDrawer('rbacPermDrawer');
        });
    }

    var PERM_ICONS = {
        dashboard:'fa-solid fa-gauge-high', notifications:'fa-solid fa-bell', bookings:'fa-solid fa-calendar-check',
        calendar:'fa-solid fa-calendar-days', events:'fa-solid fa-champagne-glasses', finance:'fa-solid fa-coins',
        payments:'fa-solid fa-credit-card', invoices:'fa-solid fa-file-invoice-dollar', services:'fa-solid fa-concierge-bell',
        'payment-setup':'fa-solid fa-gear', inquiries:'fa-solid fa-inbox', newsletter:'fa-solid fa-envelope-open-text',
        social:'fa-solid fa-share-nodes', contact:'fa-solid fa-address-book', 'site-content':'fa-solid fa-pen-nib',
        'business-profile':'fa-solid fa-building', legal:'fa-solid fa-scale-balanced', branding:'fa-solid fa-palette',
        integrations:'fa-solid fa-plug', settings:'fa-solid fa-sliders', users:'fa-solid fa-users-gear',
        roles:'fa-solid fa-user-shield', security:'fa-solid fa-shield-halved', 'email-logs':'fa-solid fa-envelope',
        'email-banners':'fa-solid fa-image', 'direct-email':'fa-solid fa-paper-plane'
    };

    function renderPermEditor(d) {
        var container = document.getElementById('rbacPermGrid');
        if (!container) return;
        var grantedKeys = {};
        (d.permissions || []).forEach(function (p) { grantedKeys[p.key] = true; });
        var isProtected = d.role && d.role.is_protected;

        api('GET', '/api/admin/permissions').then(function (mx) {
            if (!mx.success) return;
            var allPerms = mx.permissions || [];
            var html = '';
            (mx.modules || []).forEach(function (mod) {
                var modPerms = allPerms.filter(function (p) { return p.module === mod.key; });
                if (!modPerms.length) return;
                var checkedCount = modPerms.filter(function (p) { return grantedKeys[p.key]; }).length;
                var allSelected = checkedCount === modPerms.length;
                var someSelected = checkedCount > 0 && !allSelected;
                var icon = PERM_ICONS[mod.key] || 'fa-solid fa-shield-halved';
                var title = esc(mod.label || mod.key).replace(/-/g, ' ');
                var allLabel = '';
                if (!isProtected) {
                    allLabel = '<label class="rbac-perm-select-all-label" onclick="event.stopPropagation();">' +
                        '<span>All</span>' +
                        '<input type="checkbox" class="rbac-perm-select-all"' +
                        (allSelected ? ' checked' : '') +
                        (someSelected ? ' data-indeterminate="true"' : '') +
                        '></label>';
                }
                html += '<details class="dk-card" open>';
                html += '<summary><i class="' + icon + ' dk-card__icon" aria-hidden="true"></i>' +
                    '<span class="dk-card__title">' + title + '</span>' +
                    '<i class="dk-card__chev fa-solid fa-chevron-up" aria-hidden="true"></i>' +
                    allLabel + '</summary>';
                html += '<div class="dk-card__body">';
                modPerms.forEach(function (p) {
                    var checked = grantedKeys[p.key] ? ' checked' : '';
                    var disabled = isProtected ? ' disabled' : '';
                    html += '<div class="rbac-perm-row">';
                    html += '<label><input type="checkbox" data-perm-key="' + esc(p.key) + '"' + checked + disabled + '> ' + esc(p.label || p.action || p.key) + '</label>';
                    if (p.is_sensitive) html += '<span style="font-size:10px; color:var(--atl-orange); margin-left:auto;">SENSITIVE</span>';
                    html += '</div>';
                });
                html += '</div></details>';
            });
            container.innerHTML = html || '<p class="ntf-empty">No permissions found.</p>';
            container.querySelectorAll('.rbac-perm-select-all[data-indeterminate="true"]').forEach(function (cb) {
                cb.indeterminate = true;
            });
        }).catch(function (e) {
            console.error('[rbac] renderPermEditor fetch failed:', e);
            container.innerHTML = '<p class="ntf-empty" style="color:var(--atl-clay);">Failed to load permissions.</p>';
        });
    }

    function savePermissions() {
        if (!_permEditRoleId) return;
        var perms = [];
        $('#rbacPermGrid input[data-perm-key]:checked').each(function () {
            perms.push($(this).attr('data-perm-key'));
        });
        api('PUT', '/api/admin/roles/' + _permEditRoleId + '/permissions', { permissions: perms }).then(function (d) {
            if (d.success) {
                closeAtlDrawer('rbacPermDrawer');
                loadRoles();
                loadMatrix();
            } else {
                dkMessage('#rbacPermMsg', 'bad', d.error || d.message || 'Save failed.');
            }
        });
    }

    /* ================================================================
       EVENT BINDINGS
    ================================================================ */
    $(function () {
        $(document).on('click', '#rbacCreateRoleBtn', function () { openRoleDrawer(null); });
        $(document).on('click', '.rbac-edit-role', function () { openRoleDrawer(Number($(this).attr('data-role-id'))); });
        $(document).on('click', '.rbac-edit-perms', function () { openPermDrawer(Number($(this).attr('data-role-id'))); });
        $(document).on('click', '.rbac-delete-role', async function () {
            var roleId = Number($(this).attr('data-role-id'));
            var roleName = $(this).attr('data-role-name');
            var confirmed = await window.notificationService.showConfirm({
                message: 'Delete role “' + roleName + '”? This cannot be undone. Any users assigned this role must be reassigned first.',
                isDestructive: true
            });
            if (!confirmed) return;
            api('DELETE', '/api/admin/roles/' + roleId).then(function (d) {
                if (d.success) {
                    window.notificationService.showSuccess('Role “' + roleName + '” deleted.');
                    loadRoles();
                    loadMatrix();
                } else {
                    window.notificationService.showError(d.message || 'Could not delete role.');
                }
            }).catch(function () { window.notificationService.showError('Request failed. Please try again.'); });
        });
        $(document).on('click', '#rbacRoleSaveBtn', saveRole);
        $(document).on('click', '#rbacPermSaveBtn', savePermissions);
        $(document).on('click', '#rbacAuditRefresh', loadAuditLog);

        // Select-all toggle: check/uncheck every perm in the module
        $(document).on('change', '#rbacPermGrid .rbac-perm-select-all', function () {
            var $card = $(this).closest('.dk-card');
            var checked = this.checked;
            this.indeterminate = false;
            $card.find('input[data-perm-key]:not(:disabled)').prop('checked', checked);
        });

        // Individual perm change: sync the module's select-all state
        $(document).on('change', '#rbacPermGrid input[data-perm-key]', function () {
            var $card = $(this).closest('.dk-card');
            var $selectAll = $card.find('.rbac-perm-select-all');
            if (!$selectAll.length) return;
            var $perms = $module.find('input[data-perm-key]:not(:disabled)');
            var total = $perms.length;
            var checked = $perms.filter(':checked').length;
            if (checked === 0) {
                $selectAll.prop('checked', false).prop('indeterminate', false);
            } else if (checked === total) {
                $selectAll.prop('checked', true).prop('indeterminate', false);
            } else {
                $selectAll.prop('checked', false).prop('indeterminate', true);
            }
        });
    });

    /* ================================================================
       INIT — called lazily by switchTab when sectionId === 'rolesAdmin'
    ================================================================ */
    window.initRbacSection = function () {
        loadRoles();
        loadMatrix();
        loadAuditLog();
    };
})();
