# Graph Report - lib  (2026-12-01)

## Corpus Check
- 124 files · ~157,850 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 1537 nodes · 4012 edges · 66 communities (57 shown, 9 thin omitted)
- Extraction: 83% EXTRACTED · 17% INFERRED · 0% AMBIGUOUS · INFERRED: 698 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- Financial Reporting & KPIs
- Microsoft 365 Calendar Sync
- Booking Intake Pipeline
- Payment Gateway (Ozow)
- Booking Configuration
- QR Code & Crypto
- Payment Email Notifications
- Background Email Workers
- Rate Card & Pricing Engine
- Financial Amounts & Status
- Admin Booking View
- POPIA Data Erasure
- Invoice & Tax Documents
- Newsletter & Deposit Reminders
- Google Calendar OAuth
- Accolades Management
- EFT Payment Processing
- Notification Queue Clerk
- HTML Template Renderer
- Payment Schedule Milestones
- Quote Builder & Sending
- File Storage Layer
- Google Places Autocomplete
- PayFast Transaction Processing
- Notification Builder
- Actor Resolution & RBAC
- Banking Summary & Utils
- Overdue Payment Monitoring
- Cache & Activity Store
- Scheduled Job Registry
- Audit Logging
- Graph & URL Utilities
- Financial Adjustments
- Settings & OAuth Config
- File Upload (Multer)
- User Administration
- Analytics Daily Rollup
- Events Management
- Permission Engine
- HTTP & OAuth Transport
- FAQ Management
- Public Section Visibility
- Email Attachments
- Social Embed Stats
- Static Page Renderer
- Client Notifications
- Cloudflare Analytics
- Site Content CMS
- Template File Cache
- Ledger Reconciliation
- Booking Tracking & OTP
- Abandoned Booking Recovery
- Data Retention Caretaker
- Review Request Emails
- PayFast Pending Timeout
- Image Optimization (Sharp)
- DB Schema Migration 113
- Cancellation Refund Logic
- POPIA Anonymization Process
- Turnstile CAPTCHA
- DB Schema Starters
- Card Rendering
- DB Schema Migration 120
- Input Validation
- POPIA Request Creation

## God Nodes (most connected - your core abstractions)
1. `dbGet()` - 114 edges
2. `dbRun()` - 98 edges
3. `dbAll()` - 89 edges
4. `getEmailFooterContext()` - 52 edges
5. `decodeStoredText()` - 48 edges
6. `inTransaction()` - 34 edges
7. `escapeEmailFields()` - 29 edges
8. `withDbTransaction()` - 28 edges
9. `emit()` - 26 edges
10. `approveSubmission()` - 23 edges

## Surprising Connections (you probably didn't know these)
- `findDuplicate()` --calls--> `dbGet()`  [EXTRACTED]
  accolades.js → db-helpers.js
- `startBackgroundClerk()` --indirect_call--> `syncCalendarHolds()`  [INFERRED]
  background-clerk.js → calendar-sync.js
- `pruneNotificationData()` --calls--> `dbRun()`  [EXTRACTED]
  data-retention-caretaker.js → db-helpers.js
- `openInvoicesOnVersion()` --calls--> `dbGet()`  [EXTRACTED]
  eft.js → db-helpers.js
- `pendingCount()` --calls--> `dbGet()`  [EXTRACTED]
  eft.js → db-helpers.js

## Import Cycles
- 2-file cycle: `payfast-reconcile.js -> ticketing-payments.js -> payfast-reconcile.js`

## Communities (66 total, 9 thin omitted)

### Community 0 - "Financial Reporting & KPIs"
Cohesion: 0.05
Nodes (108): revenueRowsSql(), checkItem(), daysBetween(), KINDS, listItems(), registerComplianceMonitor(), runComplianceCheck(), stageFor() (+100 more)

### Community 1 - "Microsoft 365 Calendar Sync"
Cohesion: 0.07
Nodes (80): BACKOFF_MS, chunks(), createRemote(), crypto, currentWindow(), dbAll(), dbGet(), dbRun() (+72 more)

### Community 2 - "Booking Intake Pipeline"
Cohesion: 0.06
Nodes (66): adminNotification(), dbGet(), inflight, PER_ADDRESS_LIMIT, persistAndNotify(), resolveReceiver(), submitContact(), visitorReceipt() (+58 more)

### Community 3 - "Payment Gateway (Ozow)"
Cohesion: 0.06
Nodes (60): RFC-4180, buildOzowPaymentRequest(), crypto, generateNotificationHash(), generateRequestHash(), isOzowCancelled(), isOzowComplete(), NOTIFY_HASH_FIELDS (+52 more)

### Community 4 - "Booking Configuration"
Cohesion: 0.06
Nodes (25): bookingConfig, applyExternalSchedule(), minutesOf(), moment, rescheduleBooking(), blocksDate(), NON_BUSY_TYPES, checkDateAvailability() (+17 more)

### Community 5 - "QR Code & Crypto"
Cohesion: 0.07
Nodes (51): loadIssuer(), decodeStoredText(), crypto, csvCell(), csvRow(), eventBlockReason(), eventStart(), eventSummary() (+43 more)

### Community 6 - "Payment Email Notifications"
Cohesion: 0.09
Nodes (26): sendAdminPaymentNotification(), sendBookingConfirmedEmail(), sendDepositBalanceDueEmail(), sendPaidReceiptEmail(), sendPaymentReceivedEmail(), syncBookingToCalendar(), dbTxnQueue, approveSubmission() (+18 more)

### Community 7 - "Background Email Workers"
Cohesion: 0.09
Nodes (36): startBackgroundClerk(), sendCancellationEmail(), withStoredDescriptions(), adminPlanCardRows(), bookingServiceLines(), displayEventDate(), fs, generateBookingICS() (+28 more)

### Community 8 - "Rate Card & Pricing Engine"
Cohesion: 0.09
Nodes (34): applyOnce(), applyRateCard(), exec(), get(), lit(), NEW_COLUMNS, planRateCard(), RATE_CARD (+26 more)

### Community 9 - "Financial Amounts & Status"
Cohesion: 0.14
Nodes (27): AGREED_STATUSES, agreedAmountSql(), AMOUNT_BASIS_LABEL, receivedAmountSql(), bookingActivity(), bookingMoney(), bucketFormat(), cents() (+19 more)

### Community 10 - "Admin Booking View"
Cohesion: 0.10
Nodes (27): adminView(), addressLines(), ALL_FIELDS, bbbeeStatus(), BOOL_FIELDS, BUSINESS_TYPES, canonical(), clean() (+19 more)

### Community 12 - "Invoice & Tax Documents"
Cohesion: 0.09
Nodes (17): taxInvoiceAdvice(), issuerFromSnapshot(), snapshotOf(), findOrCreateClient(), findOrCreateVenueFromPlace(), encodeUserHtml(), autoBuildDepositBalanceSchedule(), fs (+9 more)

### Community 13 - "Newsletter & Deposit Reminders"
Cohesion: 0.09
Nodes (13): moment, monitoredRun, registerDepositBalanceReminderJob(), runDepositBalanceReminderJob(), _emailFooterCache, buildSegmentCondition(), loadPendingScheduledJobs(), schedule (+5 more)

### Community 14 - "Google Calendar OAuth"
Cohesion: 0.19
Nodes (29): beginAuthorization(), blankKind(), calendarProbe(), classify(), coded(), completeAuthorization(), crypto, diagnose() (+21 more)

### Community 15 - "Accolades Management"
Cohesion: 0.11
Nodes (24): CATEGORIES, CATEGORY_LABELS, FIELD_LABELS, findDuplicate(), fs, getAdminAccoladesView(), IMAGE_EXTS, isPubliclyVisible() (+16 more)

### Community 16 - "EFT Payment Processing"
Cohesion: 0.13
Nodes (26): bookingOutstanding(), bookingTotal(), clientView(), paymentReference(), printableBankDetails(), safeDisplayName(), createSubmission(), crypto (+18 more)

### Community 17 - "Notification Queue Clerk"
Cohesion: 0.09
Nodes (4): checkStuckNotifications(), dbRunWait(), moment, processNotificationQueue()

### Community 18 - "HTML Template Renderer"
Cohesion: 0.14
Nodes (22): addClass(), addStyle(), applyEdits(), cache, esc(), fill(), filled(), findAll() (+14 more)

### Community 19 - "Payment Schedule Milestones"
Cohesion: 0.14
Nodes (18): buildPlanContext(), describeSummaryRow(), getMinInstallmentAmount(), hasPaymentInProgress(), judgeEditability(), loadLiveRows(), loadPlanState(), moment (+10 more)

### Community 20 - "Quote Builder & Sending"
Cohesion: 0.17
Nodes (15): approvedQuoteBasis(), sameService(), storedVatRate(), sendQuoteEmail(), getVatRate(), resolveLineTaxClasses(), buildQuotationConditions(), conditionsHtml() (+7 more)

### Community 21 - "File Storage Layer"
Cohesion: 0.14
Nodes (20): openProofFile(), deleteFile(), deleteObject(), diskPathForKey(), enabled, fileExists(), fs, getObject() (+12 more)

### Community 22 - "Google Places Autocomplete"
Cohesion: 0.20
Nodes (22): classifyLegacyError(), classifyNewError(), createPlacesService(), autocomplete(), details(), diagnose(), legacyAutocomplete(), legacyDetails() (+14 more)

### Community 23 - "PayFast Transaction Processing"
Cohesion: 0.21
Nodes (21): emit(), alreadySettledReason(), config(), esc(), getState(), getStatus(), insertFinding(), lastForBooking (+13 more)

### Community 24 - "Notification Builder"
Cohesion: 0.15
Nodes (19): actorOf(), build(), crypto, DROP_FROM_DETAILS, emitAsync(), get(), json(), markEmail() (+11 more)

### Community 26 - "Banking Summary & Utils"
Cohesion: 0.15
Nodes (20): bankingSummary(), ACCOUNT_TYPE_ALIASES, ACCOUNT_TYPES, addDays(), auditViewOfBankDetails(), checkProofFile(), DECLARED_MIME_ALIASES, DETAIL_FIELDS (+12 more)

### Community 27 - "Overdue Payment Monitoring"
Cohesion: 0.20
Nodes (18): ago(), beat(), checkMissed(), dbRunReady(), failed(), health(), JOBS, monitored() (+10 more)

### Community 28 - "Cache & Activity Store"
Cohesion: 0.21
Nodes (21): categoriesFor(), invalidateCaches(), activity(), get(), getPrefs(), like(), list(), markAllRead() (+13 more)

### Community 29 - "Scheduled Job Registry"
Cohesion: 0.14
Nodes (13): monitoredRun, registerEventReminderJob(), runEventReminderJob(), monitoredRun, registerInvoicePreDueReminderJob(), runInvoicePreDueReminderJob(), moment, monitoredRun (+5 more)

### Community 30 - "Audit Logging"
Cohesion: 0.18
Nodes (16): logAudit(), getRow(), luhn(), REGISTRATION_FIELDS, registrationChanges(), revealDirectorId(), saveProfile(), SENSITIVE_FOR_MANAGERS (+8 more)

### Community 31 - "Graph & URL Utilities"
Cohesion: 0.19
Nodes (18): buildUrl(), classify(), crypto, diagnose(), diagnoseCalendar(), graphBase(), graphGet(), graphRequest() (+10 more)

### Community 32 - "Financial Adjustments"
Cohesion: 0.16
Nodes (12): applyAdjustments(), parseAdjustmentRow(), round2(), assembleContractHtml(), CONTRACT_ELIGIBLE_STATUSES, crypto, DEFAULT_CONTRACT_CLAUSES, generateContract() (+4 more)

### Community 33 - "Settings & OAuth Config"
Cohesion: 0.19
Nodes (17): classifyOauthToken(), classifySmtpError(), crypto, decryptSecret(), encryptionKey(), has(), isPrivateHost(), KEYS (+9 more)

### Community 34 - "File Upload (Multer)"
Cohesion: 0.16
Nodes (15): docsWriteDir(), ensureDir(), fs, LEGACY_DOCS_DIR, path, uploadsWriteDir(), emailAttachStorage, emailAttachUpload (+7 more)

### Community 35 - "User Administration"
Cohesion: 0.12
Nodes (5): bcrypt, crypto, VALID_ADMIN_ROLES, monitoredRun, registerStalledBookingAlertJob()

### Community 36 - "Analytics Daily Rollup"
Cohesion: 0.16
Nodes (11): schedule, sanitizeAboutHtml(), BIRTHDAY_SETTING_DEFAULTS, BIRTHDAY_SETTING_KEYS, getBirthdaySettings(), mergeBirthdayOverrides(), moment, registerBirthdayJob() (+3 more)

### Community 37 - "Events Management"
Cohesion: 0.13
Nodes (10): ADMIN, ALL, audienceOf(), CATEGORIES, EVENTS, eventsFor(), FIN_EFT, OPS (+2 more)

### Community 38 - "Permission Engine"
Cohesion: 0.16
Nodes (11): _cache, getEffectivePermissions(), requirePermission(), SYSTEM_ROLES, allPermissionKeys(), allPermissionsForRole(), MODULES, ROLE_DEFAULTS (+3 more)

### Community 39 - "HTTP & OAuth Transport"
Cohesion: 0.17
Nodes (12): toTransportOptions(), authority(), cache, cacheKey(), crypto, getAccessToken(), http, https (+4 more)

### Community 40 - "FAQ Management"
Cohesion: 0.16
Nodes (13): cleanInput(), CATEGORIES, CATEGORY_LABELS, findDuplicate(), getAdminFaqView(), LIMITS, listPublicFaqs(), nextOrder() (+5 more)

### Community 41 - "Public Section Visibility"
Cohesion: 0.19
Nodes (12): isAccoladesSectionVisible(), isPublicSectionVisible(), getAdminTeamView(), isPubliclyVisible(), isTeamSectionVisible(), LINK_FIELDS, listPublicMembers(), PUBLIC_FIELDS (+4 more)

### Community 42 - "Email Attachments"
Cohesion: 0.23
Nodes (13): blobHashes(), crypto, extras(), get(), load(), path, release(), resolvePath() (+5 more)

### Community 43 - "Social Embed Stats"
Cohesion: 0.29
Nodes (13): disabled(), enrichEmbeds(), fetchVimeoStats(), fetchYouTubeStats(), getText(), inFlight, isStale(), jsonUnescape() (+5 more)

### Community 44 - "Static Page Renderer"
Cohesion: 0.22
Nodes (12): baseUrl(), cache, DOCS, esc(), extract(), fs, INDEX_FILE, innerOfDiv() (+4 more)

### Community 45 - "Client Notifications"
Cohesion: 0.39
Nodes (10): clientEmail(), eventLine(), rand(), sendAdminProofNotification(), sendProofApprovedEmail(), sendProofReceivedEmail(), sendProofRejectedEmail(), trackUrl() (+2 more)

### Community 46 - "Cloudflare Analytics"
Cohesion: 0.29
Nodes (10): AUTOMATED, buildQuery(), cache, callCloudflare(), config(), IP_CLASS_LABEL, resourceCategory(), summarise() (+2 more)

### Community 47 - "Site Content CMS"
Cohesion: 0.25
Nodes (10): getAboutMe(), getContactInfo(), getManager(), getSiteContent(), PRELOADER_FIELDS, PRELOADER_STYLES, PUBLIC_THEMES, SITE_CONTENT_KEYS (+2 more)

### Community 48 - "Template File Cache"
Cohesion: 0.27
Nodes (8): ADMIN_FILE, cache, fs, last, path, renderAdminPage(), template(), fillPreloaderToken()

### Community 49 - "Ledger Reconciliation"
Cohesion: 0.31
Nodes (9): findLedgerDiscrepancies(), runLedgerReconciliationJob(), resolve(), closeGone(), daysBetween(), registerOpsMonitor(), runOpsCheck(), sastToday() (+1 more)

### Community 51 - "Abandoned Booking Recovery"
Cohesion: 0.39
Nodes (5): sendAbandonedBookingReminderEmail(), monitoredReminder, registerAbandonedBookingJobs(), runAbandonedBookingPurgeJob(), runAbandonedBookingReminderJob()

### Community 52 - "Data Retention Caretaker"
Cohesion: 0.29
Nodes (3): monitoredPrune, pruneNotificationData(), startDataRetentionCaretaker()

### Community 53 - "Review Request Emails"
Cohesion: 0.38
Nodes (4): sendReviewRequestEmail(), monitoredRun, registerPostEventFollowupJob(), runPostEventFollowupJob()

### Community 54 - "PayFast Pending Timeout"
Cohesion: 0.40
Nodes (3): monitoredRun, registerPayFastPendingTimeoutJob(), runPayFastPendingTimeoutJob()

### Community 55 - "Image Optimization (Sharp)"
Cohesion: 0.47
Nodes (4): formatForName(), FORMATS, optimizeImageBuffer(), sharp

### Community 56 - "DB Schema Migration 113"
Cohesion: 0.33
Nodes (4): AFTER_113, ALTERS, ALTERS_113, STATEMENTS

### Community 57 - "Cancellation Refund Logic"
Cohesion: 0.50
Nodes (4): calculateCancellationRefund(), cancelActiveBookingsForErasure(), getBookingErasureImpact(), isBookingInPopiaErasureScope()

### Community 58 - "POPIA Anonymization Process"
Cohesion: 0.60
Nodes (5): anonymizeClientData(), completePopiaAnonymization(), getUnresolvedRefundBookingIds(), processPopiaRequest(), resolvePopiaTargets()

### Community 59 - "Turnstile CAPTCHA"
Cohesion: 0.70
Nodes (4): config(), requireTurnstile(), verify(), VERIFY_URL()

## Knowledge Gaps
- **1 isolated node(s):** `RFC-4180`
  These have ≤1 connection - possible missing edges. (Counts symbols only; 437 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **9 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `dbGet()` connect `Financial Reporting & KPIs` to `Payment Gateway (Ozow)`, `QR Code & Crypto`, `Payment Email Notifications`, `Background Email Workers`, `Financial Amounts & Status`, `Admin Booking View`, `POPIA Data Erasure`, `Invoice & Tax Documents`, `Accolades Management`, `EFT Payment Processing`, `Payment Schedule Milestones`, `PayFast Transaction Processing`, `Notification Builder`, `Banking Summary & Utils`, `Overdue Payment Monitoring`, `Cache & Activity Store`, `Audit Logging`, `Financial Adjustments`, `FAQ Management`, `Cancellation Refund Logic`, `POPIA Anonymization Process`?**
  _High betweenness centrality (0.088) - this node is a cross-community bridge._
- **What connects `RFC-4180` to the rest of the system?**
  _1 weakly-connected nodes found - possible missing edges._
- **Should `Financial Reporting & KPIs` be split into smaller, more focused modules?**
  _Cohesion score 0.05258583224684919 - nodes in this community are weakly interconnected._
- **Why does `decodeStoredText()` connect `QR Code & Crypto` to `Financial Reporting & KPIs`, `Microsoft 365 Calendar Sync`, `Booking Intake Pipeline`, `Settings & OAuth Config`, `Booking Configuration`, `Payment Email Notifications`, `FAQ Management`, `Rate Card & Pricing Engine`, `Admin Booking View`, `Client Notifications`, `Google Calendar OAuth`, `Abandoned Booking Recovery`, `Notification Builder`, `Banking Summary & Utils`?**
  _High betweenness centrality (0.077) - this node is a cross-community bridge._
- **Should `Microsoft 365 Calendar Sync` be split into smaller, more focused modules?**
  _Cohesion score 0.06569133677567413 - nodes in this community are weakly interconnected._
- **Why does `dbAll()` connect `Financial Reporting & KPIs` to `Payment Gateway (Ozow)`, `QR Code & Crypto`, `Payment Email Notifications`, `FAQ Management`, `Financial Amounts & Status`, `POPIA Data Erasure`, `Accolades Management`, `EFT Payment Processing`, `Ledger Reconciliation`, `Payment Schedule Milestones`, `PayFast Transaction Processing`, `Notification Builder`, `POPIA Anonymization Process`, `Overdue Payment Monitoring`, `Cache & Activity Store`, `Audit Logging`?**
  _High betweenness centrality (0.068) - this node is a cross-community bridge._
- **Should `Booking Intake Pipeline` be split into smaller, more focused modules?**
  _Cohesion score 0.06468797564687975 - nodes in this community are weakly interconnected._