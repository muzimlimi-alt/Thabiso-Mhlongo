# Graph Report - lib  (2026-12-07)

## Corpus Check
- 124 files · ~158,047 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 1537 nodes · 4018 edges · 65 communities (57 shown, 8 thin omitted)
- Extraction: 83% EXTRACTED · 17% INFERRED · 0% AMBIGUOUS · INFERRED: 698 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- M365 Calendar Sync
- Contact Intake & Spam Guard
- Payment Gateways (PayFast/Ozow)
- Booking Config & Reschedule
- Ticketing Core & QR Codes
- Admin Page Rendering
- Notification Engine
- Google Calendar & Config
- Event Ticketing CRUD
- Booking Lines & Notifications
- Accolades CMS
- Rate Card & Pricing
- Booking Amounts & Revenue
- Business Profile Core
- POPIA Data Erasure (Bookings)
- Business Profile & Invoicing
- Background Job Clerk
- Payment Notification Emails
- Actor Resolution & Cancellation
- EFT Payment Details
- DB Helpers & Reconciliation
- Payment Processing & Ledger
- Payment Plans & Schedules
- Compliance Monitor
- Object Storage (R2/Disk)
- Google Places Integration
- Abandoned Booking Recovery
- Quote Approval & VAT
- EFT Banking Core
- Overdue Invoices & Job Monitor
- PayFast Reconciliation
- Notification Store & Events
- Scheduled Reminders & Cron
- Email Service & Newsletter Send
- M365 Graph API Client
- Booking Adjustments & Discounts
- Runtime Paths & Uploads
- Analytics Rollup & Birthday
- RBAC Permission Engine
- SMTP Config & OAuth
- Queued Attachments
- Social Media Stats
- Audit Log & Business Profile
- Newsletter Scheduling
- Legal Pages Rendering
- EFT Approval & Ledger Reconcile
- FAQ CMS
- Cloudflare Analytics
- Ticketing Check-In
- Admin User Management
- Booking Tracking & OTP
- Ticketing Search & Issue
- Data Retention Caretaker
- Post-Event Follow-Up
- Image Optimization
- Ticketing Schema Migrations
- Cancellation Refund & POPIA
- POPIA Anonymization Pipeline
- Turnstile Bot Protection
- FAQ Schema
- Homepage Service Cards
- Notifications Schema
- Input Validation
- POPIA Request Creation

## God Nodes (most connected - your core abstractions)
1. `dbGet()` - 116 edges
2. `dbRun()` - 99 edges
3. `dbAll()` - 89 edges
4. `getEmailFooterContext()` - 52 edges
5. `decodeStoredText()` - 48 edges
6. `inTransaction()` - 34 edges
7. `withDbTransaction()` - 29 edges
8. `escapeEmailFields()` - 29 edges
9. `emit()` - 26 edges
10. `emailBaseUrl()` - 24 edges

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

## Communities (65 total, 8 thin omitted)

### Community 0 - "M365 Calendar Sync"
Cohesion: 0.07
Nodes (80): BACKOFF_MS, chunks(), createRemote(), crypto, currentWindow(), dbAll(), dbGet(), dbRun() (+72 more)

### Community 1 - "Contact Intake & Spam Guard"
Cohesion: 0.06
Nodes (66): adminNotification(), dbGet(), inflight, PER_ADDRESS_LIMIT, persistAndNotify(), resolveReceiver(), submitContact(), visitorReceipt() (+58 more)

### Community 2 - "Payment Gateways (PayFast/Ozow)"
Cohesion: 0.06
Nodes (60): RFC-4180, buildOzowPaymentRequest(), crypto, generateNotificationHash(), generateRequestHash(), isOzowCancelled(), isOzowComplete(), NOTIFY_HASH_FIELDS (+52 more)

### Community 3 - "Booking Config & Reschedule"
Cohesion: 0.06
Nodes (25): bookingConfig, applyExternalSchedule(), minutesOf(), moment, rescheduleBooking(), blocksDate(), NON_BUSY_TYPES, checkDateAvailability() (+17 more)

### Community 4 - "Ticketing Core & QR Codes"
Cohesion: 0.07
Nodes (51): loadIssuer(), decodeStoredText(), crypto, csvCell(), csvRow(), eventBlockReason(), eventStart(), eventSummary() (+43 more)

### Community 5 - "Admin Page Rendering"
Cohesion: 0.07
Nodes (43): cleanInput(), ADMIN_FILE, cache, fs, last, path, renderAdminPage(), template() (+35 more)

### Community 6 - "Notification Engine"
Cohesion: 0.06
Nodes (37): actorOf(), build(), crypto, DROP_FROM_DETAILS, emitAsync(), ADMIN, ALL, audienceOf() (+29 more)

### Community 7 - "Google Calendar & Config"
Cohesion: 0.10
Nodes (46): beginAuthorization(), blankKind(), calendarProbe(), classify(), coded(), completeAuthorization(), crypto, diagnose() (+38 more)

### Community 8 - "Event Ticketing CRUD"
Cohesion: 0.13
Nodes (46): assertAllocationFits(), attendees(), claimEventNotice(), closeSalesForEvent(), randomToken(), createTier(), deleteTier(), deleteUnsoldTiersOfEvent() (+38 more)

### Community 9 - "Booking Lines & Notifications"
Cohesion: 0.10
Nodes (27): withStoredDescriptions(), adminPlanCardRows(), bookingServiceLines(), displayEventDate(), fs, generateBookingICS(), moment, path (+19 more)

### Community 10 - "Accolades CMS"
Cohesion: 0.07
Nodes (36): CATEGORIES, CATEGORY_LABELS, FIELD_LABELS, findDuplicate(), fs, getAdminAccoladesView(), IMAGE_EXTS, isAccoladesSectionVisible() (+28 more)

### Community 11 - "Rate Card & Pricing"
Cohesion: 0.09
Nodes (34): applyOnce(), applyRateCard(), exec(), get(), lit(), NEW_COLUMNS, planRateCard(), RATE_CARD (+26 more)

### Community 12 - "Booking Amounts & Revenue"
Cohesion: 0.14
Nodes (27): AGREED_STATUSES, agreedAmountSql(), AMOUNT_BASIS_LABEL, receivedAmountSql(), bookingActivity(), bookingMoney(), bucketFormat(), cents() (+19 more)

### Community 13 - "Business Profile Core"
Cohesion: 0.10
Nodes (27): adminView(), addressLines(), ALL_FIELDS, bbbeeStatus(), BOOL_FIELDS, BUSINESS_TYPES, canonical(), clean() (+19 more)

### Community 15 - "Business Profile & Invoicing"
Cohesion: 0.09
Nodes (17): taxInvoiceAdvice(), issuerFromSnapshot(), snapshotOf(), findOrCreateClient(), findOrCreateVenueFromPlace(), encodeUserHtml(), autoBuildDepositBalanceSchedule(), fs (+9 more)

### Community 16 - "Background Job Clerk"
Cohesion: 0.09
Nodes (7): checkStuckNotifications(), dbRunWait(), moment, processNotificationQueue(), startBackgroundClerk(), sendPendingExpiredEmail(), sendQuoteExpiredEmail()

### Community 17 - "Payment Notification Emails"
Cohesion: 0.13
Nodes (15): sendAdminPaymentNotification(), sendBookingConfirmedEmail(), sendDepositBalanceDueEmail(), sendPaidReceiptEmail(), sendPaymentReceivedEmail(), syncBookingToCalendar(), NO_PAYMENT_STATUSES, rejectSubmission() (+7 more)

### Community 18 - "Actor Resolution & Cancellation"
Cohesion: 0.09
Nodes (7): resolveActor(), sendCancellationEmail(), sendBookingUnderReviewEmail(), sendQuoteRevertedEmail(), applyStatusChange(), deleteGoogleEvent(), notifyPopiaCancellations()

### Community 19 - "EFT Payment Details"
Cohesion: 0.13
Nodes (26): bookingOutstanding(), bookingTotal(), clientView(), paymentReference(), printableBankDetails(), safeDisplayName(), createSubmission(), crypto (+18 more)

### Community 20 - "DB Helpers & Reconciliation"
Cohesion: 0.20
Nodes (25): revenueRowsSql(), dbAll(), getRules(), getSettings(), listFindings(), addTo(), blank(), bookingRevenue() (+17 more)

### Community 21 - "Payment Processing & Ledger"
Cohesion: 0.10
Nodes (10): dbTxnQueue, withDbTransaction(), saveBankDetails(), alignMilestonePayments(), ITN_REJECT_REASONS, rebalanceScheduleAfterAdjustment(), updateBookingMilestones(), approvePopiaRequest() (+2 more)

### Community 22 - "Payment Plans & Schedules"
Cohesion: 0.14
Nodes (18): buildPlanContext(), describeSummaryRow(), getMinInstallmentAmount(), hasPaymentInProgress(), judgeEditability(), loadLiveRows(), loadPlanState(), moment (+10 more)

### Community 23 - "Compliance Monitor"
Cohesion: 0.13
Nodes (21): checkItem(), daysBetween(), KINDS, listItems(), registerComplianceMonitor(), runComplianceCheck(), stageFor(), STAGES (+13 more)

### Community 24 - "Object Storage (R2/Disk)"
Cohesion: 0.14
Nodes (20): openProofFile(), deleteFile(), deleteObject(), diskPathForKey(), enabled, fileExists(), fs, getObject() (+12 more)

### Community 25 - "Google Places Integration"
Cohesion: 0.20
Nodes (22): classifyLegacyError(), classifyNewError(), createPlacesService(), autocomplete(), details(), diagnose(), legacyAutocomplete(), legacyDetails() (+14 more)

### Community 26 - "Abandoned Booking Recovery"
Cohesion: 0.13
Nodes (13): sendAbandonedBookingReminderEmail(), monitoredReminder, registerAbandonedBookingJobs(), runAbandonedBookingPurgeJob(), runAbandonedBookingReminderJob(), moment, monitoredRun, registerDepositBalanceReminderJob() (+5 more)

### Community 27 - "Quote Approval & VAT"
Cohesion: 0.18
Nodes (15): approvedQuoteBasis(), sameService(), storedVatRate(), sendQuoteEmail(), getVatRate(), resolveLineTaxClasses(), buildQuotationConditions(), conditionsHtml() (+7 more)

### Community 28 - "EFT Banking Core"
Cohesion: 0.15
Nodes (20): bankingSummary(), ACCOUNT_TYPE_ALIASES, ACCOUNT_TYPES, addDays(), auditViewOfBankDetails(), checkProofFile(), DECLARED_MIME_ALIASES, DETAIL_FIELDS (+12 more)

### Community 29 - "Overdue Invoices & Job Monitor"
Cohesion: 0.20
Nodes (18): ago(), beat(), checkMissed(), dbRunReady(), failed(), health(), JOBS, monitored() (+10 more)

### Community 30 - "PayFast Reconciliation"
Cohesion: 0.21
Nodes (20): alreadySettledReason(), config(), esc(), getState(), getStatus(), insertFinding(), lastForBooking, mailFailure() (+12 more)

### Community 31 - "Notification Store & Events"
Cohesion: 0.21
Nodes (21): categoriesFor(), invalidateCaches(), activity(), get(), getPrefs(), like(), list(), markAllRead() (+13 more)

### Community 32 - "Scheduled Reminders & Cron"
Cohesion: 0.14
Nodes (13): monitoredRun, registerEventReminderJob(), runEventReminderJob(), monitoredRun, registerInvoicePreDueReminderJob(), runInvoicePreDueReminderJob(), moment, monitoredRun (+5 more)

### Community 33 - "Email Service & Newsletter Send"
Cohesion: 0.18
Nodes (12): clientEmail(), eventLine(), rand(), sendAdminProofNotification(), sendProofApprovedEmail(), sendProofReceivedEmail(), sendProofRejectedEmail(), trackUrl() (+4 more)

### Community 34 - "M365 Graph API Client"
Cohesion: 0.19
Nodes (18): buildUrl(), classify(), crypto, diagnose(), diagnoseCalendar(), graphBase(), graphGet(), graphRequest() (+10 more)

### Community 35 - "Booking Adjustments & Discounts"
Cohesion: 0.16
Nodes (12): applyAdjustments(), parseAdjustmentRow(), round2(), assembleContractHtml(), CONTRACT_ELIGIBLE_STATUSES, crypto, DEFAULT_CONTRACT_CLAUSES, generateContract() (+4 more)

### Community 36 - "Runtime Paths & Uploads"
Cohesion: 0.16
Nodes (15): docsWriteDir(), ensureDir(), fs, LEGACY_DOCS_DIR, path, uploadsWriteDir(), emailAttachStorage, emailAttachUpload (+7 more)

### Community 37 - "Analytics Rollup & Birthday"
Cohesion: 0.16
Nodes (11): schedule, sanitizeAboutHtml(), BIRTHDAY_SETTING_DEFAULTS, BIRTHDAY_SETTING_KEYS, getBirthdaySettings(), mergeBirthdayOverrides(), moment, registerBirthdayJob() (+3 more)

### Community 38 - "RBAC Permission Engine"
Cohesion: 0.16
Nodes (11): _cache, getEffectivePermissions(), requirePermission(), SYSTEM_ROLES, allPermissionKeys(), allPermissionsForRole(), MODULES, ROLE_DEFAULTS (+3 more)

### Community 39 - "SMTP Config & OAuth"
Cohesion: 0.17
Nodes (12): toTransportOptions(), authority(), cache, cacheKey(), crypto, getAccessToken(), http, https (+4 more)

### Community 40 - "Queued Attachments"
Cohesion: 0.23
Nodes (13): blobHashes(), crypto, extras(), get(), load(), path, release(), resolvePath() (+5 more)

### Community 41 - "Social Media Stats"
Cohesion: 0.29
Nodes (13): disabled(), enrichEmbeds(), fetchVimeoStats(), fetchYouTubeStats(), getText(), inFlight, isStale(), jsonUnescape() (+5 more)

### Community 42 - "Audit Log & Business Profile"
Cohesion: 0.32
Nodes (10): logAudit(), getRow(), luhn(), REGISTRATION_FIELDS, registrationChanges(), revealDirectorId(), saveProfile(), SENSITIVE_FOR_MANAGERS (+2 more)

### Community 43 - "Newsletter Scheduling"
Cohesion: 0.18
Nodes (5): buildSegmentCondition(), loadPendingScheduledJobs(), schedule, scheduledJobs, scheduleNewsletterSend()

### Community 44 - "Legal Pages Rendering"
Cohesion: 0.22
Nodes (12): baseUrl(), cache, DOCS, esc(), extract(), fs, INDEX_FILE, innerOfDiv() (+4 more)

### Community 45 - "EFT Approval & Ledger Reconcile"
Cohesion: 0.30
Nodes (12): approveSubmission(), fail(), reviewWithoutPayment(), eventRow(), findLedgerDiscrepancies(), runLedgerReconciliationJob(), emit(), resolve() (+4 more)

### Community 46 - "FAQ CMS"
Cohesion: 0.20
Nodes (10): CATEGORIES, CATEGORY_LABELS, findDuplicate(), getAdminFaqView(), LIMITS, listPublicFaqs(), nextOrder(), PUBLIC_FIELDS (+2 more)

### Community 47 - "Cloudflare Analytics"
Cohesion: 0.29
Nodes (10): AUTOMATED, buildQuery(), cache, callCloudflare(), config(), IP_CLASS_LABEL, resourceCategory(), summarise() (+2 more)

### Community 48 - "Ticketing Check-In"
Cohesion: 0.24
Nodes (8): checkIn(), isTokenShape(), crypto, listPasses(), resolvePass(), revokePass(), ticketByToken(), undoCheckIn()

### Community 49 - "Admin User Management"
Cohesion: 0.22
Nodes (3): bcrypt, crypto, VALID_ADMIN_ROLES

### Community 51 - "Ticketing Search & Issue"
Cohesion: 0.31
Nodes (8): NATIONAL_PHONE_SQL(), oneLine(), parseSearch(), issueDetails(), reissueTicket(), validateComp(), listOrders(), searchTickets()

### Community 52 - "Data Retention Caretaker"
Cohesion: 0.29
Nodes (3): monitoredPrune, pruneNotificationData(), startDataRetentionCaretaker()

### Community 53 - "Post-Event Follow-Up"
Cohesion: 0.38
Nodes (4): sendReviewRequestEmail(), monitoredRun, registerPostEventFollowupJob(), runPostEventFollowupJob()

### Community 54 - "Image Optimization"
Cohesion: 0.47
Nodes (4): formatForName(), FORMATS, optimizeImageBuffer(), sharp

### Community 55 - "Ticketing Schema Migrations"
Cohesion: 0.33
Nodes (4): AFTER_113, ALTERS, ALTERS_113, STATEMENTS

### Community 56 - "Cancellation Refund & POPIA"
Cohesion: 0.50
Nodes (4): calculateCancellationRefund(), cancelActiveBookingsForErasure(), getBookingErasureImpact(), isBookingInPopiaErasureScope()

### Community 57 - "POPIA Anonymization Pipeline"
Cohesion: 0.60
Nodes (5): anonymizeClientData(), completePopiaAnonymization(), getUnresolvedRefundBookingIds(), processPopiaRequest(), resolvePopiaTargets()

### Community 58 - "Turnstile Bot Protection"
Cohesion: 0.70
Nodes (4): config(), requireTurnstile(), verify(), VERIFY_URL()

## Knowledge Gaps
- **1 isolated node(s):** `RFC-4180`
  These have ≤1 connection - possible missing edges. (Counts symbols only; 437 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **8 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `dbGet()` connect `Compliance Monitor` to `Payment Gateways (PayFast/Ozow)`, `Ticketing Core & QR Codes`, `Notification Engine`, `Event Ticketing CRUD`, `Booking Lines & Notifications`, `Accolades CMS`, `Booking Amounts & Revenue`, `Business Profile Core`, `POPIA Data Erasure (Bookings)`, `Business Profile & Invoicing`, `Payment Notification Emails`, `EFT Payment Details`, `DB Helpers & Reconciliation`, `Payment Processing & Ledger`, `Payment Plans & Schedules`, `EFT Banking Core`, `Overdue Invoices & Job Monitor`, `PayFast Reconciliation`, `Notification Store & Events`, `Booking Adjustments & Discounts`, `Audit Log & Business Profile`, `EFT Approval & Ledger Reconcile`, `FAQ CMS`, `Ticketing Check-In`, `Ticketing Search & Issue`, `Cancellation Refund & POPIA`, `POPIA Anonymization Pipeline`?**
  _High betweenness centrality (0.092) - this node is a cross-community bridge._
- **What connects `RFC-4180` to the rest of the system?**
  _1 weakly-connected nodes found - possible missing edges._
- **Should `M365 Calendar Sync` be split into smaller, more focused modules?**
  _Cohesion score 0.06569133677567413 - nodes in this community are weakly interconnected._
- **Why does `decodeStoredText()` connect `Ticketing Core & QR Codes` to `M365 Calendar Sync`, `Contact Intake & Spam Guard`, `Email Service & Newsletter Send`, `Booking Config & Reschedule`, `Admin Page Rendering`, `Notification Engine`, `Google Calendar & Config`, `Event Ticketing CRUD`, `Rate Card & Pricing`, `Business Profile Core`, `Payment Notification Emails`, `Abandoned Booking Recovery`, `EFT Banking Core`?**
  _High betweenness centrality (0.077) - this node is a cross-community bridge._
- **Should `Contact Intake & Spam Guard` be split into smaller, more focused modules?**
  _Cohesion score 0.06468797564687975 - nodes in this community are weakly interconnected._
- **Why does `dbAll()` connect `DB Helpers & Reconciliation` to `Payment Gateways (PayFast/Ozow)`, `Ticketing Core & QR Codes`, `Notification Engine`, `Event Ticketing CRUD`, `Accolades CMS`, `Booking Amounts & Revenue`, `POPIA Data Erasure (Bookings)`, `Payment Notification Emails`, `EFT Payment Details`, `Payment Plans & Schedules`, `Compliance Monitor`, `Overdue Invoices & Job Monitor`, `PayFast Reconciliation`, `Notification Store & Events`, `Audit Log & Business Profile`, `FAQ CMS`, `Ticketing Check-In`, `Ticketing Search & Issue`, `POPIA Anonymization Pipeline`?**
  _High betweenness centrality (0.068) - this node is a cross-community bridge._
- **Should `Payment Gateways (PayFast/Ozow)` be split into smaller, more focused modules?**
  _Cohesion score 0.05955734406438632 - nodes in this community are weakly interconnected._