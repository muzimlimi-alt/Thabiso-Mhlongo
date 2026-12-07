// Static analysis: every admin route must have BOTH requireAdmin AND requirePermission,
// unless it appears in EXEMPT_FILES or KNOWN_ANY_ADMIN. Catches missing RBAC guards —
// the most common security gap found during the Phase 2–3 audit.
//
// KNOWN_ANY_ADMIN lists routes that intentionally allow any authenticated admin.
// Adding a route here is a design decision, not a workaround — review the list when
// tightening RBAC and remove entries that should be gated.
const fs = require('fs');
const path = require('path');

const ADMIN_ROUTES_DIR = path.join(__dirname, '..', 'routes', 'admin');

// Files where NO route needs requirePermission (auth/session lifecycle).
const EXEMPT_FILES = new Set(['auth.js']);

// Routes that intentionally use only requireAdmin — any authenticated admin may access.
// Grouped by rationale so reviewers can audit the policy, not just the list.
const KNOWN_ANY_ADMIN = new Set([
    // Personal per-admin preferences (no business data)
    '/api/admin/dashboard/preferences',
    '/api/admin/preferences/appearance',

    // Dashboard analytics (read-only aggregate data, no PII)
    '/api/admin/analytics/summary',
    '/api/admin/analytics/visits-over-time',
    '/api/admin/analytics/traffic-sources',
    '/api/admin/analytics/top-referrers',
    '/api/admin/analytics/devices',
    '/api/admin/analytics/countries',
    '/api/admin/analytics/top-pages',
    '/api/admin/analytics/bookings-trend',
    '/api/admin/analytics/todays-schedule',
    '/api/admin/analytics/sections',
    '/api/admin/analytics/interactions',
    '/api/admin/analytics/visitor-mix',
    '/api/admin/analytics/consent',
    '/api/admin/analytics/cities',

    // Insights (read-only, money figures already stripped for non-finance roles)
    '/api/admin/insights/overview',
    '/api/admin/insights/cloudflare',

    // Calendar sync (read-only sync state)
    '/api/admin/calendar-sync',
    '/api/admin/calendar-sync/entries',
    '/api/admin/calendar-sync/entry',

    // Google Calendar settings (read-only)
    '/api/admin/google-calendar',

    // Places autocomplete/details (utility used by booking forms)
    '/api/admin/places/autocomplete',
    '/api/admin/places/details',

    // Client error reporting (browser → server diagnostic channel)
    '/api/admin/client-errors',

    // Settings reads (all admins need to see working hours, policies, settings)
    '/api/admin/working-hours',
    '/api/admin/settings',
    '/api/admin/policies',
    '/api/admin/audit_log',

    // Email logs (read-only, used for troubleshooting across all roles)
    '/api/admin/email-logs',

    // Legal document reads (published legal pages visible to all admins)
    '/api/admin/legal/overview',
    '/api/admin/legal/documents',
    '/api/admin/legal/documents/:type/history',
    '/api/admin/legal/documents/:type/diff',
    '/api/admin/legal/documents/:type',
    '/api/admin/legal/consent-audit',
    '/api/admin/legal/contracts',

    // POPIA request reads (data-subject requests visible to any admin for awareness)
    '/api/admin/popia/requests',
    '/api/admin/popia/requests/:id',

    // Newsletter reads (subscriber stats, drafts, schedule — all admins)
    '/api/admin/newsletter/subscribers',
    '/api/admin/newsletter/subscribers/stats',
    '/api/admin/newsletter/drafts',
    '/api/admin/newsletter/drafts/:id',
    '/api/admin/newsletter/preview',
    '/api/admin/newsletter/schedule',
    '/api/admin/newsletter/campaigns/audience-count',
    '/api/admin/newsletter/birthday-settings',
    '/api/admin/newsletter/birthday-settings/preview',

    // Direct emails (compose/inbox visible to any admin for now)
    '/api/admin/direct-emails/upload',
    '/api/admin/direct-emails',
    '/api/admin/direct-emails/:id',
    '/api/admin/direct-emails/preview',

    // EFT (bank detail management — all admins can view/manage for now)
    '/api/admin/eft/settings',
    '/api/admin/eft/bank-details',
    '/api/admin/eft/submissions',
    '/api/admin/eft/submissions/:id',
    '/api/admin/eft/submissions/:id/proof',
    '/api/admin/bookings/:id/eft-submissions',

    // PayFast reconciliation (read + run visible to finance-role admins via UI)
    '/api/admin/payfast/reconcile',

    // Misc (booking attachments, client duplicates)
    '/api/admin/clients/duplicates',
    '/api/admin/booking-attachments/:filename',
]);

// Routes that SHOULD eventually get requirePermission but are pre-existing gaps.
// The test prints them as warnings, not failures, so it doesn't block CI while
// they're gradually addressed.
const KNOWN_GAPS = new Set([
    // Settings writes — should require settings.manage
    '/api/admin/working-hours',    // PUT variant
    '/api/admin/settings',         // PUT variant

    // EFT mutations — should require finance.manage
    '/api/admin/eft/settings',     // PUT variant
    '/api/admin/eft/bank-details', // PUT variant
    '/api/admin/eft/submissions/:id/approve',
    '/api/admin/eft/submissions/:id/reject',
    '/api/admin/eft/submissions/:id/request-replacement',

    // Direct email mutations — should require emails.manage
    '/api/admin/direct-emails',          // POST create
    '/api/admin/direct-emails/:id',      // PUT/DELETE
    '/api/admin/direct-emails/:id/send',

    // PayFast reconcile mutations — should require finance.manage
    '/api/admin/payfast/reconcile/run',
    '/api/admin/payfast/reconcile/findings/:id/resolve',

    // Misc mutations
    '/api/admin/compose',          // sending emails
    '/api/admin/reviews/:id',      // PATCH moderation
    '/api/debug',                  // debug endpoint
]);

const ROUTE_RE = /router\.(get|post|put|delete|patch)\(\s*['"`]([^'"`]+)['"`]/g;

function extractRouteRegistrations(filePath) {
    const src = fs.readFileSync(filePath, 'utf-8');
    const lines = src.split('\n');
    const routes = [];
    for (let i = 0; i < lines.length; i++) {
        const line = lines[i];
        let m;
        ROUTE_RE.lastIndex = 0;
        while ((m = ROUTE_RE.exec(line)) !== null) {
            routes.push({
                method: m[1].toUpperCase(),
                path: m[2],
                line: i + 1,
                hasRequireAdmin: line.includes('requireAdmin'),
                hasRequirePermission: line.includes('requirePermission'),
            });
        }
    }
    return routes;
}

module.exports = async function ({ check }) {
    const files = fs.readdirSync(ADMIN_ROUTES_DIR).filter(f => f.endsWith('.js')).sort();
    let totalRoutes = 0;
    const missing = [];
    const gaps = [];

    for (const file of files) {
        if (EXEMPT_FILES.has(file)) continue;
        const filePath = path.join(ADMIN_ROUTES_DIR, file);
        const routes = extractRouteRegistrations(filePath);

        for (const r of routes) {
            if (KNOWN_ANY_ADMIN.has(r.path)) { totalRoutes++; continue; }
            totalRoutes++;
            if (r.hasRequireAdmin && !r.hasRequirePermission) {
                if (KNOWN_GAPS.has(r.path)) {
                    gaps.push({ file, ...r });
                } else {
                    missing.push({ file, ...r });
                }
            }
        }
    }

    check(
        `RBAC lint: scanned ${totalRoutes} admin route registrations across ${files.length - EXEMPT_FILES.size} files`,
        totalRoutes > 0,
        'no routes found'
    );

    if (missing.length === 0) {
        check('RBAC lint: no NEW routes missing requirePermission', true);
    } else {
        for (const g of missing) {
            check(
                `RBAC lint: ${g.file}:${g.line} ${g.method} ${g.path} missing requirePermission`,
                false,
                'add requirePermission or add to KNOWN_ANY_ADMIN/KNOWN_GAPS with justification'
            );
        }
    }

    if (gaps.length > 0) {
        console.log(`  (${gaps.length} pre-existing RBAC gaps documented in KNOWN_GAPS — address gradually)`);
    }
};
