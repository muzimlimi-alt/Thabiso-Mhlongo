'use strict';
const crypto = require('crypto');

function generateSectionId() {
    return crypto.randomBytes(12).toString('hex');
}

function validateSectionTree(sections, maxDepth) {
    if (!Array.isArray(sections)) return 'sections must be an array';
    const md = maxDepth || 3;
    function walk(nodes, depth) {
        for (const s of nodes) {
            if (!s.id || typeof s.id !== 'string') return 'every section must have a string id';
            if (typeof s.heading !== 'string') return 'every section must have a string heading';
            if (s.heading.length > 200) return 'heading too long: ' + s.heading.substring(0, 40) + '…';
            if (typeof s.body_html !== 'string') return 'section ' + s.heading + ' missing body_html';
            if (depth > md) return 'max nesting depth (' + md + ') exceeded at ' + s.heading;
            if (s.children && s.children.length) {
                const err = walk(s.children, depth + 1);
                if (err) return err;
            }
        }
        return null;
    }
    return walk(sections, 1);
}

function assignIds(sections) {
    if (!Array.isArray(sections)) return [];
    return sections.map(function (s) {
        return Object.assign({}, s, {
            id: s.id || generateSectionId(),
            children: assignIds(s.children || [])
        });
    });
}

function computeNumbering(sections) {
    var result = [];
    sections.forEach(function (s, i) {
        var num = String(i + 1);
        result.push({ id: s.id, number: num, heading: s.heading });
        (s.children || []).forEach(function (c, j) {
            var cnum = num + '.' + (j + 1);
            result.push({ id: c.id, number: cnum, heading: c.heading });
            (c.children || []).forEach(function (gc, k) {
                result.push({ id: gc.id, number: cnum + '.' + (k + 1), heading: gc.heading });
            });
        });
    });
    return result;
}

function slugify(str) {
    return String(str || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').substring(0, 60) || 'section';
}

function renderSectionsToHtml(sections, options) {
    var opts = options || {};
    var headingTag = opts.headingTag || 'h5';
    var withIds = opts.withIds !== false;
    var lines = [];
    function walk(nodes, prefix) {
        nodes.forEach(function (s, i) {
            var num = prefix ? prefix + '.' + (i + 1) : String(i + 1);
            var idAttr = withIds ? ' id="s-' + slugify(s.heading || num) + '"' : '';
            lines.push('<' + headingTag + idAttr + '>' + num + '. ' + escHtml(decHtml(s.heading)) + '</' + headingTag + '>');
            if (s.body_html && s.body_html.trim()) lines.push(s.body_html);
            if (s.children && s.children.length) walk(s.children, num);
        });
    }
    walk(sections, '');
    return lines.join('\n');
}

function collectToc(sections) {
    var items = [];
    function walk(nodes, prefix) {
        nodes.forEach(function (s, i) {
            var num = prefix ? prefix + '.' + (i + 1) : String(i + 1);
            items.push({ num: num, heading: decHtml(s.heading || '(untitled)'), slug: 's-' + slugify(s.heading || num), depth: prefix ? prefix.split('.').length : 0 });
            if (s.children && s.children.length) walk(s.children, num);
        });
    }
    walk(sections, '');
    return items;
}

function renderForPublicPage(doc, options) {
    var opts = options || {};
    if (!doc) return opts.withToc ? { html: '', toc: [] } : '';
    if (doc.sections_json) {
        try {
            var data = typeof doc.sections_json === 'string' ? JSON.parse(doc.sections_json) : doc.sections_json;
            var parts = [];
            if (data.preamble_html && data.preamble_html.trim()) parts.push(data.preamble_html);
            if (data.sections && data.sections.length) parts.push(renderSectionsToHtml(data.sections, { withIds: true }));
            var html = parts.join('\n');
            if (opts.withToc) return { html: html, toc: data.sections ? collectToc(data.sections) : [] };
            return html;
        } catch (e) {
            var fallback = doc.content_html || '';
            return opts.withToc ? { html: fallback, toc: [] } : fallback;
        }
    }
    var plain = doc.content_html || '';
    if (opts.withToc && plain) {
        var parsed = parseHtmlToSections(plain);
        if (parsed.sections && parsed.sections.length) {
            var rebuilt = renderSectionsToHtml(parsed.sections, { withIds: true });
            var fullHtml = parsed.preamble_html ? parsed.preamble_html + '\n' + rebuilt : rebuilt;
            return { html: fullHtml, toc: collectToc(parsed.sections) };
        }
    }
    return opts.withToc ? { html: plain, toc: [] } : plain;
}

function escHtml(s) {
    return String(s == null ? '' : s)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

function decHtml(s) {
    return String(s == null ? '' : s)
        .replace(/&amp;/g, '&')
        .replace(/&lt;/g, '<')
        .replace(/&gt;/g, '>')
        .replace(/&quot;/g, '"')
        .replace(/&#39;/g, "'");
}

function parseHtmlToSections(html) {
    if (!html || typeof html !== 'string') return { preamble_html: '', sections: [] };
    var re = /<h([1-6])[^>]*>[\s\S]*?<\/h\1>/gi;
    var match, headings = [], positions = [];
    while ((match = re.exec(html)) !== null) {
        headings.push(match[0]);
        positions.push({ start: match.index, end: match.index + match[0].length });
    }
    var preamble = (positions.length ? html.slice(0, positions[0].start) : html).trim();
    var sections = [];
    for (var i = 0; i < headings.length; i++) {
        var headingMatch = headings[i].match(/<h[1-6][^>]*>([\s\S]*?)<\/h[1-6]>/i);
        if (!headingMatch) continue;
        var rawHeading = headingMatch[1].replace(/<[^>]*>/g, '').trim();
        var heading = rawHeading.replace(/^\d+(\.\d+)*\.?\s*/, '');
        if (!heading) heading = rawHeading;
        var bodyStart = positions[i].end;
        var bodyEnd = i + 1 < positions.length ? positions[i + 1].start : html.length;
        var bodyHtml = html.slice(bodyStart, bodyEnd).trim();
        sections.push({
            id: generateSectionId(),
            heading: heading,
            body_html: bodyHtml,
            children: []
        });
    }
    return { preamble_html: preamble, sections: sections };
}

function diffSections(oldSections, newSections) {
    var oldData = typeof oldSections === 'string' ? JSON.parse(oldSections) : oldSections;
    var newData = typeof newSections === 'string' ? JSON.parse(newSections) : newSections;
    var oldMap = {};
    var newMap = {};
    function flatMap(secs, map) {
        (secs || []).forEach(function (s) {
            map[s.id] = s;
            if (s.children) flatMap(s.children, map);
        });
    }
    flatMap((oldData && oldData.sections) || [], oldMap);
    flatMap((newData && newData.sections) || [], newMap);
    var changes = [];
    Object.keys(newMap).forEach(function (id) {
        if (!oldMap[id]) {
            changes.push({ type: 'added', id: id, heading: newMap[id].heading });
        } else {
            if (oldMap[id].heading !== newMap[id].heading) {
                changes.push({ type: 'renamed', id: id, old_heading: oldMap[id].heading, new_heading: newMap[id].heading });
            }
            if (oldMap[id].body_html !== newMap[id].body_html) {
                changes.push({ type: 'body_changed', id: id, heading: newMap[id].heading });
            }
        }
    });
    Object.keys(oldMap).forEach(function (id) {
        if (!newMap[id]) {
            changes.push({ type: 'removed', id: id, heading: oldMap[id].heading });
        }
    });
    var oldPreamble = (oldData && oldData.preamble_html) || '';
    var newPreamble = (newData && newData.preamble_html) || '';
    if (oldPreamble !== newPreamble) changes.push({ type: 'preamble_changed' });
    return changes;
}

module.exports = {
    generateSectionId,
    validateSectionTree,
    assignIds,
    computeNumbering,
    renderSectionsToHtml,
    renderForPublicPage,
    parseHtmlToSections,
    diffSections,
    escHtml,
    collectToc,
    slugify,
    decHtml
};
