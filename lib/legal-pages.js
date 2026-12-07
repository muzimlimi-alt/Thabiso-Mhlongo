// Standalone /privacy, /terms and /refund-policy pages.
// Content is served from the database (legal_documents / legal_document_versions) via renderFromDb().
// The index.html modal scrape fallback is kept for backward compatibility with the test harness but
// is no longer the primary path — the modals were removed from index.html on 2026-12-07.
'use strict';
const fs = require('fs');
const path = require('path');
const { renderForPublicPage, collectToc } = require('./legal-sections');

const INDEX_FILE = path.join(__dirname, '..', 'index.html');
const SITE = 'Thabiso Mhlongo';
const DOCS = {
    privacy: { modalId: 'privacyModal', path: '/privacy', title: 'Privacy Policy', blurb: 'How Thabiso Mhlongo and Thabiso Mhlongo Management collect, use and protect personal information, in line with POPIA.', dbType: 'privacy_policy' },
    terms: { modalId: 'termsModal', path: '/terms', title: 'Terms & Conditions', blurb: 'The terms that apply to using the Thabiso Mhlongo website and to booking Thabiso Mhlongo for events.', dbType: 'terms_of_use' },
    refund: { modalId: 'refundModal', path: '/refund-policy', title: 'Refund & Cancellation', blurb: 'How cancellations and refunds work for Thabiso Mhlongo event bookings and show tickets paid for on this website.', dbType: 'refund_policy' }
};
const MODAL_TO_PATH = Object.fromEntries(Object.values(DOCS).map(d => [d.modalId, d.path]));

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// Returns the inner HTML of the <div ...> that starts at `openIdx` (balanced, so nested divs are handled), or null.
function innerOfDiv(html, openIdx) {
    const openEnd = html.indexOf('>', openIdx);
    if (openEnd < 0) return null;
    const re = /<(\/?)div\b[^>]*>/gi;
    re.lastIndex = openEnd + 1;
    let depth = 1, m;
    while ((m = re.exec(html))) {
        depth += m[1] ? -1 : 1;
        if (depth === 0) return html.slice(openEnd + 1, m.index);
    }
    return null;
}

// Pulls one document out of index.html. Throws if the pop-up cannot be found (the tests guard the structure).
function extract(html, doc) {
    const start = html.indexOf('id="' + doc.modalId + '"');
    if (start < 0) throw new Error('legal-pages: #' + doc.modalId + ' not found in index.html');
    const next = html.indexOf('class="modal fade', start + 10);
    const scope = html.slice(start, next < 0 ? html.length : next);
    const sub = /<small class="tm-modal-subtitle">([\s\S]*?)<\/small>/.exec(scope);
    const bodyAt = scope.indexOf('<div class="legal-ms">');
    if (bodyAt < 0) throw new Error('legal-pages: .legal-ms body not found in #' + doc.modalId);
    let body = innerOfDiv(scope, bodyAt);
    if (!body || body.length < 500) throw new Error('legal-pages: #' + doc.modalId + ' body looks empty');
    body = body
        .replace(/<i\b[^>]*class="[^"]*\bfa-[^"]*"[^>]*><\/i>\s*/gi, '')                                  // icon font is not loaded here
        .replace(/<a\b[^>]*data-target="#(\w+)"[^>]*>/gi, (m, id) => MODAL_TO_PATH[id] ? '<a href="' + MODAL_TO_PATH[id] + '">' : m); // pop-up links -> real pages
    return { updated: sub ? sub[1].replace(/<[^>]*>/g, '').trim() : '', body: body.trim() };
}

function baseUrl() { return String(process.env.BASE_URL || 'https://www.thabisomhlongo.com').trim().replace(/\/+$/, ''); }

function renderTocHtml(toc) {
    if (!toc || !toc.length) return '';
    return toc.map(t => {
        const indent = t.depth ? ' style="padding-left:' + (t.depth * 16) + 'px"' : '';
        return `<a href="#${esc(t.slug)}" class="lp-toc__link"${indent}><span class="lp-toc__num">${esc(t.num)}</span>${esc(t.heading)}</a>`;
    }).join('\n');
}

const ICONS = {
    privacy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2l7 4v5c0 5.25-3.5 9.74-7 11-3.5-1.26-7-5.75-7-11V6l7-4z"/><path d="M9 12l2 2 4-4"/></svg>',
    terms: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="9" y1="13" x2="15" y2="13"/><line x1="9" y1="17" x2="15" y2="17"/></svg>',
    refund: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 105.64-10.36L1 10"/></svg>'
};

function render(key, content) {
    const doc = DOCS[key], others = Object.keys(DOCS).filter(k => k !== key).map(k => DOCS[k]);
    const url = baseUrl() + doc.path;
    const toc = content.toc || [];
    const hasToc = toc.length > 0;
    const tocHtml = renderTocHtml(toc);
    const icon = ICONS[key] || ICONS.terms;
    return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#0a0a0a">
<title>${esc(doc.title)} | ${SITE}</title>
<meta name="description" content="${esc(doc.blurb)}">
<meta name="robots" content="index, follow">
<link rel="canonical" href="${esc(url)}">
<link rel="icon" href="/favicon.ico?v=4">
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(doc.title)} | ${SITE}">
<meta property="og:description" content="${esc(doc.blurb)}">
<meta property="og:url" content="${esc(url)}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400;1,500;1,600;1,700&family=Outfit:wght@300;400;500;600&display=swap" rel="stylesheet">
<style>
:root {
  --bg-page:#0a0a0a; --bg-section:#111; --bg-surface:#1a1a1a; --bg-elevated:#242424;
  --y-base:#D4AF37; --y-hover:#E8C14B; --y-light:#F4E4B5; --y-dark:#9A7B2C; --y-muted:rgba(212,175,55,.12);
  --text-primary:#fff; --text-secondary:#b0b0b0; --text-muted:#8c8c8c;
  --border-low:rgba(255,255,255,.08); --border-default:rgba(255,255,255,.15);
  --f-display:'Cormorant Garamond',Georgia,serif; --f-body:'Outfit',-apple-system,sans-serif;
  --r:2px; --r-md:4px; --r-lg:8px;
  --ease:cubic-bezier(.25,.46,.45,.94); --t:.35s;
  --gutter:clamp(20px,4vw,32px);
}
*,*::before,*::after{box-sizing:border-box}
html{-webkit-text-size-adjust:100%;scroll-behavior:smooth;scroll-padding-top:90px}
body{margin:0;padding-top:72px;background:var(--bg-page);color:var(--text-secondary);font:16px/1.75 var(--f-body);-webkit-font-smoothing:antialiased}
a{color:var(--y-base);text-decoration:none;transition:color var(--t) var(--ease)}
a:hover,a:focus-visible{color:var(--y-hover)}
a:focus-visible{outline:2px solid var(--y-base);outline-offset:2px}
.skip{position:absolute;left:-999px;top:0;background:var(--y-base);color:#0a0a0a;padding:8px 14px;z-index:100;font:500 14px/1 var(--f-body)}
.skip:focus{left:8px;top:8px;text-decoration:none;border-radius:var(--r)}

/* ---- Header (matches main site tm-header) ---- */
.lp-header{position:fixed;top:0;left:0;right:0;z-index:1000;background:var(--bg-page);border:none !important;outline:0;box-shadow:none;transition:box-shadow var(--t) var(--ease)}
.lp-header.is-scrolled{box-shadow:0 2px 12px rgba(0,0,0,.3)}
.lp-navbar{width:100%;display:flex;align-items:center;justify-content:space-between;height:72px;padding:0 var(--gutter);position:relative;background:transparent}
@media(min-width:992px){.lp-navbar{display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);align-items:center;gap:1rem}}
.lp-navbar__left{display:flex;align-items:center;gap:1rem;min-width:0}
.lp-navbar__right{display:flex;align-items:center;gap:1rem;min-width:0;justify-content:flex-end;margin-left:auto}
.lp-brand{font-family:var(--f-display);font-size:1.65rem;font-weight:500;color:var(--text-primary);letter-spacing:.01em;white-space:nowrap;text-align:center;display:flex;align-items:center;gap:10px;justify-content:center;text-decoration:none}
.lp-brand em{font-style:italic;color:var(--y-base);font-weight:500}
.lp-brand img{height:32px;width:auto}
.lp-brand:hover{color:var(--y-base);text-decoration:none}
.lp-navlinks{display:none;gap:18px;list-style:none;padding:0;margin:0}
@media(min-width:992px){.lp-navlinks{display:flex}}
.lp-navlinks a{font:400 .74rem/1 var(--f-body);letter-spacing:.16em;text-transform:uppercase;color:var(--text-secondary);position:relative;padding:6px 0;text-decoration:none;transition:color var(--t) var(--ease)}
.lp-navlinks a::after{content:"";position:absolute;left:0;right:0;bottom:0;height:2px;background:var(--y-base);transform:scaleX(0);transform-origin:right;transition:transform var(--t) var(--ease)}
.lp-navlinks a:hover,.lp-navlinks a:focus{color:var(--y-hover);text-decoration:none}
.lp-navlinks a:hover::after,.lp-navlinks a[aria-current="page"]::after{transform:scaleX(1);transform-origin:left}
.lp-navlinks a[aria-current="page"]{color:var(--y-hover)}
.lp-cta{display:flex;align-items:center;gap:14px}
.lp-cta__back{display:inline-flex;align-items:center;gap:8px;padding:8px 20px;font:600 .68rem/1 var(--f-body);letter-spacing:.12em;text-transform:uppercase;border-radius:2px;cursor:pointer;text-decoration:none;transition:transform var(--t) var(--ease),background var(--t) var(--ease),box-shadow var(--t) var(--ease);background:var(--y-base);color:#0a0a0a;border:1px solid var(--y-base)}
.lp-cta__back:hover{background:var(--y-hover);border-color:var(--y-hover);transform:translateY(-2px);box-shadow:0 8px 25px rgba(212,175,55,.18);color:#0a0a0a;text-decoration:none}
.lp-cta__back:focus-visible{outline:2px solid var(--y-base);outline-offset:4px}
.lp-cta__back svg{width:14px;height:14px}
/* Hamburger */
.lp-burger{display:none;width:36px;height:36px;flex-direction:column;justify-content:center;gap:5px;background:transparent;border:none;cursor:pointer;padding:0}
.lp-burger span{display:block;width:24px;height:1.5px;background:var(--text-primary);transition:all var(--t) var(--ease);margin:0 auto}
.lp-burger[aria-expanded="true"] span:nth-child(1){transform:translateY(6.5px) rotate(45deg)}
.lp-burger[aria-expanded="true"] span:nth-child(2){opacity:0}
.lp-burger[aria-expanded="true"] span:nth-child(3){transform:translateY(-6.5px) rotate(-45deg)}
@media(max-width:991px){.lp-burger{display:flex}.lp-navbar__left{flex:0 0 auto;gap:12px}.lp-navbar__right{flex:0 0 auto;gap:12px}.lp-brand{font-size:1.15rem}.lp-brand img{height:24px}}
/* Mobile menu */
.lp-mobile-menu{position:fixed;top:72px;left:0;right:0;background:var(--bg-page);border-bottom:1px solid var(--border-low);padding:24px var(--gutter) 32px;transform:translateY(-110%);transition:transform var(--t) var(--ease);z-index:999;box-shadow:0 4px 24px rgba(0,0,0,.3)}
.lp-mobile-menu.is-open{transform:translateY(0)}
.lp-mobile-menu a{display:block;font:400 .82rem/1 var(--f-body);letter-spacing:.14em;text-transform:uppercase;color:var(--text-secondary);padding:14px 0;border-bottom:1px solid var(--border-low);text-decoration:none;transition:color var(--t) var(--ease)}
.lp-mobile-menu a:last-child{border-bottom:0}
.lp-mobile-menu a:hover{color:var(--y-hover)}
.lp-mobile-menu a[aria-current="page"]{color:var(--y-base)}

/* ---- Hero banner ---- */
.lp-hero{background:var(--bg-page);border-bottom:1px solid var(--border-low);padding:clamp(24px,4vw,40px) 0 clamp(20px,3vw,40px)}
.lp-hero__inner{max-width:820px;margin:0 auto;padding:0 var(--gutter)}
.lp-hero__icon{width:48px;height:48px;color:var(--y-base);margin-bottom:20px;opacity:.7}
.lp-hero__eyebrow{font:500 11px/1 var(--f-body);letter-spacing:.18em;text-transform:uppercase;color:var(--y-base);margin:0 0 12px}
.lp-hero h1{margin:0 0 12px;color:var(--text-primary);font:400 clamp(32px,6vw,48px)/1.1 var(--f-display)}
.lp-hero__blurb{margin:0 0 16px;color:var(--text-secondary);font-size:clamp(15px,1.1vw,17px);max-width:600px;line-height:1.6}
.lp-hero__meta{font:400 13px/1 var(--f-body);color:var(--text-muted);display:flex;align-items:center;gap:8px}
.lp-hero__meta svg{width:14px;height:14px}

/* ---- Layout ---- */
.lp-body{max-width:1200px;margin:0 auto;padding:clamp(32px,5vw,56px) var(--gutter) 80px;display:grid;grid-template-columns:1fr;gap:40px}
${hasToc ? '.lp-body{grid-template-columns:240px 1fr;gap:48px}' : ''}

/* ---- Table of contents ---- */
.lp-toc{position:sticky;top:90px;align-self:start;max-height:calc(100vh - 110px);overflow-y:auto;padding-right:12px;scrollbar-width:thin;scrollbar-color:var(--border-default) transparent}
.lp-toc::-webkit-scrollbar{width:3px}
.lp-toc::-webkit-scrollbar-thumb{background:var(--border-default);border-radius:4px}
.lp-toc__label{font:500 10px/1 var(--f-body);letter-spacing:.18em;text-transform:uppercase;color:var(--text-muted);margin:0 0 16px;padding-bottom:8px;border-bottom:1px solid var(--border-low)}
.lp-toc__link{display:block;font:400 13px/1.5 var(--f-body);color:var(--text-muted);padding:6px 0 6px 12px;border-left:2px solid transparent;transition:all .2s var(--ease)}
.lp-toc__link:hover{color:var(--text-secondary);text-decoration:none;border-left-color:var(--border-default)}
.lp-toc__link.is-active{color:var(--y-base);border-left-color:var(--y-base)}
.lp-toc__num{color:var(--y-dark);margin-right:6px;font-size:12px;font-weight:500}

/* ---- Mobile TOC toggle ---- */
.lp-toc-mobile{display:none}
.lp-toc-mobile__btn{width:100%;display:flex;align-items:center;justify-content:space-between;background:var(--bg-surface);border:1px solid var(--border-low);border-radius:var(--r-md);padding:12px 16px;color:var(--text-secondary);font:500 13px/1 var(--f-body);letter-spacing:.06em;text-transform:uppercase;cursor:pointer;transition:border-color var(--t) var(--ease)}
.lp-toc-mobile__btn:hover{border-color:var(--y-dark)}
.lp-toc-mobile__btn svg{width:16px;height:16px;transition:transform var(--t) var(--ease)}
.lp-toc-mobile__btn[aria-expanded="true"] svg{transform:rotate(180deg)}
.lp-toc-mobile__list{display:none;background:var(--bg-surface);border:1px solid var(--border-low);border-top:0;border-radius:0 0 var(--r-md) var(--r-md);padding:8px 0;max-height:50vh;overflow-y:auto}
.lp-toc-mobile__list.is-open{display:block}
.lp-toc-mobile__list .lp-toc__link{padding:8px 16px;border-left:0}
.lp-toc-mobile__list .lp-toc__link:hover{background:var(--bg-elevated)}

/* ---- Legal document body ---- */
.lp-doc{min-width:0}
.lp-doc h5{margin:40px 0 12px;color:var(--y-base);font:600 12px/1.4 var(--f-body);letter-spacing:.14em;text-transform:uppercase;padding-top:16px;border-top:1px solid var(--border-low);scroll-margin-top:90px}
.lp-doc h5:first-child{border-top:0;margin-top:0;padding-top:0}
.lp-doc p{margin:0 0 14px;color:var(--text-secondary);line-height:1.8}
.lp-doc ul,.lp-doc ol{padding-left:24px;margin:0 0 14px}
.lp-doc li{margin:6px 0;color:var(--text-secondary);line-height:1.7}
.lp-doc li::marker{color:var(--y-dark)}
.lp-doc strong{color:var(--text-primary);font-weight:600}
.lp-doc a{text-decoration:underline;text-decoration-color:rgba(212,175,55,.3);text-underline-offset:2px;transition:text-decoration-color var(--t) var(--ease)}
.lp-doc a:hover{text-decoration-color:var(--y-base)}
.lp-doc hr{border:0;border-top:1px solid var(--border-low);margin:32px 0}
.lp-doc blockquote{margin:16px 0;padding:12px 20px;border-left:3px solid var(--y-dark);background:var(--y-muted);border-radius:0 var(--r) var(--r) 0}
.lp-doc blockquote p{color:var(--text-secondary);margin:0}

/* ---- Footer ---- */
.lp-footer{background:var(--bg-section);border-top:1px solid var(--border-low)}
.lp-footer__inner{max-width:1200px;margin:0 auto;padding:40px var(--gutter)}
.lp-footer__grid{display:grid;grid-template-columns:2fr 1fr 1fr;gap:40px;margin-bottom:32px}
.lp-footer__brand-name{font:500 24px/1.2 var(--f-display);color:var(--text-primary);margin-bottom:8px}
.lp-footer__brand-name em{font-style:italic;color:var(--y-base)}
.lp-footer__tagline{color:var(--text-muted);font-size:14px;line-height:1.6;max-width:300px;margin:0}
.lp-footer__col h4{font:500 11px/1 var(--f-body);letter-spacing:.14em;text-transform:uppercase;color:var(--text-muted);margin:0 0 16px}
.lp-footer__col ul{list-style:none;padding:0;margin:0}
.lp-footer__col li{margin:0 0 10px}
.lp-footer__col a{color:var(--text-secondary);font-size:14px}
.lp-footer__col a:hover{color:var(--y-base)}
.lp-footer__col a[aria-current="page"]{color:var(--y-base)}
.lp-footer__bottom{border-top:1px solid var(--border-low);padding-top:24px;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px 24px;font-size:13px;color:var(--text-muted)}

/* ---- Back to top ---- */
.lp-top{position:fixed;bottom:24px;right:24px;width:40px;height:40px;border-radius:50%;background:var(--bg-surface);border:1px solid var(--border-low);color:var(--y-base);display:flex;align-items:center;justify-content:center;opacity:0;pointer-events:none;transition:opacity var(--t) var(--ease),transform var(--t) var(--ease);transform:translateY(8px);cursor:pointer;z-index:40}
.lp-top:hover{background:var(--bg-elevated);border-color:var(--y-dark)}
.lp-top.is-visible{opacity:1;pointer-events:auto;transform:translateY(0)}
.lp-top svg{width:18px;height:18px}

/* ---- Responsive ---- */
@media(max-width:900px){
  .lp-body{grid-template-columns:1fr !important;gap:0}
  .lp-toc{display:none}
  .lp-toc-mobile{display:block;margin-bottom:24px}
  .lp-footer__grid{grid-template-columns:1fr 1fr;gap:24px}
}
@media(max-width:520px){
  .lp-footer__grid{grid-template-columns:1fr}
}
@media print{
  body{background:#fff;color:#333}
  .lp-header,.lp-mobile-menu,.lp-footer,.lp-toc,.lp-toc-mobile,.lp-top,.skip{display:none !important}
  body{padding-top:0}
  .lp-hero{background:#fff;border:0;padding:24px 0}
  .lp-hero h1,.lp-hero__eyebrow,.lp-doc strong{color:#000}
  .lp-doc h5{color:#333;border-top-color:#ccc}
  .lp-doc p,.lp-doc li{color:#333}
  a{color:#333}
}
</style>
</head>
<body>
<a class="skip" href="#content">Skip to content</a>

<header class="lp-header" id="lpHeader">
  <nav class="lp-navbar" aria-label="Legal pages">
    <div class="lp-navbar__left">
      <button class="lp-burger" type="button" aria-expanded="false" aria-controls="lpMobileMenu" aria-label="Toggle menu">
        <span></span><span></span><span></span>
      </button>
      <ul class="lp-navlinks">
        ${Object.keys(DOCS).map(k => `<li><a href="${DOCS[k].path}"${k === key ? ' aria-current="page"' : ''}>${esc(DOCS[k].title)}</a></li>`).join('')}
      </ul>
    </div>
    <a class="lp-brand" href="/" aria-label="Thabiso Mhlongo home">
      <img class="site-logo" src="" alt="Thabiso Mhlongo" style="display:none; max-height:40px; width:auto;">
      <span class="tm-navbar__logo-text">Thabiso <em>Mhlongo</em></span>
    </a>
    <div class="lp-navbar__right">
      <div class="lp-cta">
        <a href="/" class="lp-cta__back"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><polyline points="15 18 9 12 15 6"/></svg>Back to Home</a>
      </div>
    </div>
  </nav>
</header>
<div class="lp-mobile-menu" id="lpMobileMenu">
  ${Object.keys(DOCS).map(k => `<a href="${DOCS[k].path}"${k === key ? ' aria-current="page"' : ''}>${esc(DOCS[k].title)}</a>`).join('')}
  <a href="/">Back to Home</a>
</div>

<div class="lp-hero">
  <div class="lp-hero__inner">
    <div class="lp-hero__icon">${icon}</div>
    <p class="lp-hero__eyebrow">Legal</p>
    <h1>${esc(doc.title)}</h1>
    <p class="lp-hero__blurb">${esc(doc.blurb)}</p>
    ${content.updated ? `<p class="lp-hero__meta"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>${content.updated}</p>` : ''}
  </div>
</div>

<div class="lp-body" id="content">
  ${hasToc ? `<aside class="lp-toc" aria-label="Table of contents">
    <p class="lp-toc__label">Contents</p>
    ${tocHtml}
  </aside>` : ''}
  <div>
    ${hasToc ? `<div class="lp-toc-mobile">
      <button class="lp-toc-mobile__btn" aria-expanded="false" aria-controls="mobileToc" onclick="var l=document.getElementById('mobileToc');var o=l.classList.toggle('is-open');this.setAttribute('aria-expanded',o)">
        Contents <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"/></svg>
      </button>
      <div class="lp-toc-mobile__list" id="mobileToc">${tocHtml}</div>
    </div>` : ''}
    <div class="lp-doc">
${content.body}
    </div>
  </div>
</div>

<footer class="lp-footer">
  <div class="lp-footer__inner">
    <div class="lp-footer__grid">
      <div>
        <div class="lp-footer__brand-name">Thabiso <em>Mhlongo</em></div>
        <p class="lp-footer__tagline">South African stand-up comedian, writer, actor, podcaster &amp; TV presenter.</p>
      </div>
      <div class="lp-footer__col">
        <h4>Legal</h4>
        <ul>
          ${Object.keys(DOCS).map(k => `<li><a href="${DOCS[k].path}"${k === key ? ' aria-current="page"' : ''}>${esc(DOCS[k].title)}</a></li>`).join('\n          ')}
        </ul>
      </div>
      <div class="lp-footer__col">
        <h4>Quick Links</h4>
        <ul>
          <li><a href="/">Home</a></li>
          <li><a href="mailto:bookings@thabisomhlongo.com">bookings@thabisomhlongo.com</a></li>
        </ul>
      </div>
    </div>
    <div class="lp-footer__bottom">
      <span>&copy; ${new Date().getFullYear()} Thabiso Mhlongo Management. All rights reserved.</span>
      <span>South African POPIA Compliant Platform</span>
    </div>
  </div>
</footer>

<button class="lp-top" aria-label="Back to top" onclick="window.scrollTo({top:0,behavior:'smooth'})">
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><polyline points="18 15 12 9 6 15"/></svg>
</button>

<script>
(function(){
  var hdr=document.getElementById('lpHeader');
  var topBtn=document.querySelector('.lp-top');
  var burger=document.querySelector('.lp-burger');
  var menu=document.getElementById('lpMobileMenu');
  window.addEventListener('scroll',function(){
    var y=window.scrollY;
    if(hdr){hdr.classList.toggle('is-scrolled',y>10)}
    if(topBtn){topBtn.classList.toggle('is-visible',y>400)}
  },{passive:true});
  if(burger&&menu){burger.addEventListener('click',function(){var open=menu.classList.toggle('is-open');burger.setAttribute('aria-expanded',open)})}
  ${hasToc ? `var links=document.querySelectorAll('.lp-toc__link');
  var sects=[];
  links.forEach(function(a){var t=document.querySelector(a.getAttribute('href'));if(t)sects.push({el:t,link:a})});
  if(sects.length){
    var io=new IntersectionObserver(function(entries){
      entries.forEach(function(e){if(e.isIntersecting){
        links.forEach(function(l){l.classList.remove('is-active')});
        var hit=sects.find(function(s){return s.el===e.target});
        if(hit)hit.link.classList.add('is-active');
      }});
    },{rootMargin:'-80px 0px -60% 0px',threshold:0});
    sects.forEach(function(s){io.observe(s.el)});
  }
  document.querySelectorAll('.lp-toc-mobile__list .lp-toc__link').forEach(function(a){
    a.addEventListener('click',function(){
      document.getElementById('mobileToc').classList.remove('is-open');
      document.querySelector('.lp-toc-mobile__btn').setAttribute('aria-expanded','false');
    });
  });` : ''}
})();
</script>
<script src="/js/applyBranding.js"></script>
</body>
</html>
`;
}

// DB-driven render: reads the published version from the database (async sqlite3 API).
let dbCache = {};
function renderFromDb(key) {
    const doc = DOCS[key];
    if (!doc || !doc.dbType) return Promise.resolve(null);
    if (dbCache[key] && Date.now() - dbCache[key].ts < 30000) return Promise.resolve(dbCache[key].html);
    const db = require('../database');
    return new Promise(resolve => {
        db.get('SELECT id FROM legal_documents WHERE document_type = ?', [doc.dbType], (err, parent) => {
            if (err || !parent) return resolve(null);
            db.get(
                'SELECT content_html, sections_json, version_number, created_at FROM legal_document_versions WHERE document_id = ? AND is_published = 1 ORDER BY id DESC LIMIT 1',
                [parent.id], (e2, ver) => {
                    if (e2 || !ver) return resolve(null);
                    try {
                        const result = renderForPublicPage(ver, { withToc: true });
                        const body = result.html;
                        const toc = result.toc;
                        if (!body || body.trim().length < 50) return resolve(null);
                        const updated = ver.created_at ? 'Published ' + new Date(ver.created_at).toLocaleDateString('en-ZA', { year: 'numeric', month: 'long', day: 'numeric' }) : '';
                        const html = render(key, { updated, body, toc });
                        dbCache[key] = { ts: Date.now(), html };
                        resolve(html);
                    } catch (renderErr) {
                        console.error('legal-pages: render failed for', key, renderErr.message);
                        resolve(null);
                    }
                }
            );
        });
    });
}

// Render a single page: DB first, then index.html scrape fallback, then placeholder.
let scrapeCache = { mtimeMs: -1, pages: null };
async function renderPage(key) {
    const dbPage = await renderFromDb(key);
    if (dbPage) return dbPage;
    // Fallback: try index.html scrape (modals may still exist in test fixtures)
    try {
        const st = fs.statSync(INDEX_FILE);
        if (scrapeCache.mtimeMs !== st.mtimeMs) {
            const html = fs.readFileSync(INDEX_FILE, 'utf8');
            const fallback = {};
            for (const k of Object.keys(DOCS)) {
                try { fallback[k] = render(k, extract(html, DOCS[k])); } catch (_) { /* modal absent */ }
            }
            scrapeCache = { mtimeMs: st.mtimeMs, pages: fallback };
        }
        if (scrapeCache.pages && scrapeCache.pages[key]) return scrapeCache.pages[key];
    } catch (_) { /* index.html unreadable or modal absent */ }
    return render(key, { updated: '', body: '<p>This document has not been published yet. Please check back soon.</p>' });
}

// Legacy sync API: returns pre-cached pages (for test harness backward compatibility).
function pages() {
    const out = {};
    for (const key of Object.keys(DOCS)) {
        if (dbCache[key]) { out[key] = dbCache[key].html; continue; }
        try {
            const st = fs.statSync(INDEX_FILE);
            if (scrapeCache.mtimeMs !== st.mtimeMs) {
                const html = fs.readFileSync(INDEX_FILE, 'utf8');
                const fallback = {};
                for (const k of Object.keys(DOCS)) {
                    try { fallback[k] = render(k, extract(html, DOCS[k])); } catch (_) { /* modal absent */ }
                }
                scrapeCache = { mtimeMs: st.mtimeMs, pages: fallback };
            }
            if (scrapeCache.pages && scrapeCache.pages[key]) { out[key] = scrapeCache.pages[key]; continue; }
        } catch (_) {}
        out[key] = render(key, { updated: '', body: '<p>This document has not been published yet. Please check back soon.</p>' });
    }
    return out;
}

module.exports = { DOCS, pages, renderPage, extract, render, innerOfDiv, renderFromDb };
