// Standalone /privacy, /terms and /refund-policy pages (lib/legal-pages.js, routes/public/legal-pages.js).
// Content is served from the database (legal_documents / legal_document_versions).  The index.html modals
// were removed — these tests verify the pages render from DB, are public, indexable, and carry correct metadata.
const http = require('http');
const support = require('./support');

const get = async (p, opts) => {
    const r = await fetch(support.BASE + p, Object.assign({ redirect: 'manual' }, opts || {}));
    return { status: r.status, headers: r.headers, text: r.status === 200 || (opts && opts.method === 'HEAD') ? await r.text() : await r.text().catch(() => '') };
};

const conditionalGet = (p, etag) => new Promise((resolve, reject) => {
    http.get(support.BASE + p, { headers: { 'If-None-Match': etag } }, (res) => { res.resume(); res.on('end', () => resolve(res.statusCode)); }).on('error', reject);
});

module.exports = async function ({ check }) {
    const DOCS = [
        { path: '/privacy', title: 'Privacy Policy', other: '/terms' },
        { path: '/terms', title: 'Terms &amp; Conditions', other: '/privacy' },
        { path: '/refund-policy', title: 'Refund &amp; Cancellation Policy', other: '/terms' }
    ];

    for (const d of DOCS) {
        const r = await get(d.path);
        const html = r.text;
        check(`${d.path}: a public page - 200, HTML, UTF-8, no login needed`, r.status === 200 && /^text\/html; charset=utf-8/i.test(r.headers.get('content-type') || ''), r.status + ' ' + r.headers.get('content-type'));
        check(`${d.path}: has its own title, a heading, a description and a canonical address on this site`,
            html.includes(`<title>${d.title} | Thabiso Mhlongo</title>`) && html.includes(`<h1>${d.title}</h1>`) && /<meta name="description" content="[^"]{40,}">/.test(html) && html.includes(`<link rel="canonical" href="`) && new RegExp(`rel="canonical" href="https?://[^"]+${d.path}"`).test(html), html.slice(0, 600));
        check(`${d.path}: has content (not just the shell)`, html.includes('<div class="lp-doc">') && html.length > 2000, '');
        check(`${d.path}: nothing that only works in a pop-up is left (no data-toggle / data-target / modal markup, no icon font)`, !/data-toggle|data-target|data-dismiss|class="[^"]*\bmodal\b|\bfa-(solid|regular|brands)/i.test(html), (html.match(/data-toggle|data-target|data-dismiss|class="[^"]*\bmodal\b|\bfa-(solid|regular|brands)/i) || [])[0]);
        check(`${d.path}: links to the other document and back home are real links`, html.includes(`href="${d.other}"`) && html.includes('href="/"') && !/href="#"/.test(html), '');
        check(`${d.path}: indexable - no noindex, and a viewport for phones`, !/noindex/i.test(html) && /<meta name="robots" content="index, follow">/.test(html) && /<meta name="viewport" content="width=device-width, initial-scale=1">/.test(html), '');
        check(`${d.path}: revalidates (no-cache) and carries an ETag`, /no-cache/.test(r.headers.get('cache-control') || '') && !!r.headers.get('etag'), r.headers.get('cache-control') + ' / ' + r.headers.get('etag'));
        const s304 = await conditionalGet(d.path, r.headers.get('etag'));
        check(`${d.path}: a browser that already has it gets a 304, not the whole page again`, s304 === 304, String(s304));
        const head = await get(d.path, { method: 'HEAD' });
        check(`${d.path}: HEAD works (link checkers, crawlers)`, head.status === 200 && head.text === '', String(head.status));
        const slash = await get(d.path + '/');
        check(`${d.path}/ (trailing slash) shows the same page`, slash.status === 200 && slash.text === html, String(slash.status));
        const q = await get(d.path + '?x=%3Cscript%3Ealert(1)%3C/script%3E');
        check(`${d.path}: nothing from the query string is ever echoed into the page`, q.status === 200 && !q.text.includes('alert(1)') && q.text === html, String(q.status));
        check(`${d.path}: the site-wide security headers still apply`, !!r.headers.get('content-security-policy') && /nosniff/i.test(r.headers.get('x-content-type-options') || ''), '');
    }

    // names people guess
    for (const [from, to] of [['/privacy-policy', '/privacy'], ['/privacy.html', '/privacy'], ['/terms-and-conditions', '/terms'], ['/terms-of-use', '/terms'], ['/terms-of-service', '/terms'], ['/terms.html', '/terms'],
        ['/refund', '/refund-policy'], ['/refunds', '/refund-policy'], ['/cancellation-policy', '/refund-policy'], ['/refund-and-cancellation-policy', '/refund-policy'], ['/refund-policy.html', '/refund-policy']]) {
        const r = await get(from);
        check(`${from} -> permanent redirect to ${to}`, r.status === 301 && (r.headers.get('location') || '').endsWith(to), r.status + ' ' + r.headers.get('location'));
    }

    // search engines may read them; the homepage footer links point to the standalone pages
    const robots = await get('/robots.txt');
    check('robots.txt does not block /privacy, /terms or /refund-policy', robots.status === 200 && !/Disallow:\s*\/(privacy|terms|refund)/i.test(robots.text) && !/Disallow:\s*\/\s*$/m.test(robots.text), robots.text);
    const nf = await get('/privacy-policies-of-nothing');
    check('an unknown address still gets the normal 404 (the new routes do not swallow everything)', nf.status === 404, String(nf.status));
};
