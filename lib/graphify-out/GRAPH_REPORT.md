# Graph Report - lib  (2026-12-04)

## Corpus Check
- 124 files · ~157,862 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 1537 nodes · 4012 edges · 66 communities (57 shown, 9 thin omitted)
- Extraction: 83% EXTRACTED · 17% INFERRED · 0% AMBIGUOUS · INFERRED: 698 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `0b874d97`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- dbGet
- calendar-m365.js
- html-sanitize.js
- ticketing-payments.js
- calendar-sync.js
- ticketing-core.js
- payment-processing.js
- booking-notifications.js
- service-pricing.js
- insights.js
- business-profile-core.js
- popia.js
- invoicing.js
- newsletter-scheduling.js
- google-config.js
- accolades.js
- eft.js
- background-clerk.js
- homepage-render.js
- payment-plan.js
- ext_database_js
- object-storage.js
- createPlacesService
- payfast-reconcile.js
- notify.js
- booking-status.js
- eft-core.js
- job-monitor.js
- notify-store.js
- scheduled-job-emails.js
- dbRun
- m365-graph.js
- contracts.js
- smtp-config.js
- runtime-paths.js
- c_users_muzim_onedrive_muzi_s_office_dev_beast_thabiso_mhlongo_official_website_thabiso_mhlongo_offcial_website_js_emailservice_sendemail
- newsletter-birthday.js
- notify-events.js
- rbac-engine.js
- smtp-oauth.js
- faq.js
- team.js
- queued-attachments.js
- social-stats.js
- legal-pages.js
- eft-notifications.js
- cloudflare-analytics.js
- homepage-content.js
- admin-page-render.js
- resolve
- ref_crypto
- abandoned-booking-email.js
- data-retention-caretaker.js
- post-event-followup-job.js
- ext_database_repositories_finance_repository_js
- image-optimize.js
- ticketing-schema.js
- calculateCancellationRefund
- processPopiaRequest
- turnstile.js
- faq-schema.js
- homepage-service-cards.js
- notifications-schema.js
- validation.js
- createPopiaRequest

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

### Community 0 - "dbGet"
Cohesion: 0.05
Nodes (108): revenueRowsSql(), checkItem(), daysBetween(), KINDS, listItems(), registerComplianceMonitor(), runComplianceCheck(), stageFor() (+100 more)

### Community 1 - "calendar-m365.js"
Cohesion: 0.07
Nodes (80): BACKOFF_MS, chunks(), createRemote(), crypto, currentWindow(), dbAll(), dbGet(), dbRun() (+72 more)

### Community 2 - "html-sanitize.js"
Cohesion: 0.06
Nodes (66): adminNotification(), dbGet(), inflight, PER_ADDRESS_LIMIT, persistAndNotify(), resolveReceiver(), submitContact(), visitorReceipt() (+58 more)

### Community 3 - "ticketing-payments.js"
Cohesion: 0.06
Nodes (60): RFC-4180, buildOzowPaymentRequest(), crypto, generateNotificationHash(), generateRequestHash(), isOzowCancelled(), isOzowComplete(), NOTIFY_HASH_FIELDS (+52 more)

### Community 4 - "calendar-sync.js"
Cohesion: 0.06
Nodes (25): bookingConfig, applyExternalSchedule(), minutesOf(), moment, rescheduleBooking(), blocksDate(), NON_BUSY_TYPES, checkDateAvailability() (+17 more)

### Community 5 - "ticketing-core.js"
Cohesion: 0.07
Nodes (51): loadIssuer(), decodeStoredText(), crypto, csvCell(), csvRow(), eventBlockReason(), eventStart(), eventSummary() (+43 more)

### Community 6 - "payment-processing.js"
Cohesion: 0.09
Nodes (26): sendAdminPaymentNotification(), sendBookingConfirmedEmail(), sendDepositBalanceDueEmail(), sendPaidReceiptEmail(), sendPaymentReceivedEmail(), syncBookingToCalendar(), dbTxnQueue, approveSubmission() (+18 more)

### Community 7 - "booking-notifications.js"
Cohesion: 0.09
Nodes (36): startBackgroundClerk(), sendCancellationEmail(), withStoredDescriptions(), adminPlanCardRows(), bookingServiceLines(), displayEventDate(), fs, generateBookingICS() (+28 more)

### Community 8 - "service-pricing.js"
Cohesion: 0.09
Nodes (34): applyOnce(), applyRateCard(), exec(), get(), lit(), NEW_COLUMNS, planRateCard(), RATE_CARD (+26 more)

### Community 9 - "insights.js"
Cohesion: 0.14
Nodes (27): AGREED_STATUSES, agreedAmountSql(), AMOUNT_BASIS_LABEL, receivedAmountSql(), bookingActivity(), bookingMoney(), bucketFormat(), cents() (+19 more)

### Community 10 - "business-profile-core.js"
Cohesion: 0.10
Nodes (27): adminView(), addressLines(), ALL_FIELDS, bbbeeStatus(), BOOL_FIELDS, BUSINESS_TYPES, canonical(), clean() (+19 more)

### Community 12 - "invoicing.js"
Cohesion: 0.09
Nodes (17): taxInvoiceAdvice(), issuerFromSnapshot(), snapshotOf(), findOrCreateClient(), findOrCreateVenueFromPlace(), encodeUserHtml(), autoBuildDepositBalanceSchedule(), fs (+9 more)

### Community 13 - "newsletter-scheduling.js"
Cohesion: 0.09
Nodes (13): moment, monitoredRun, registerDepositBalanceReminderJob(), runDepositBalanceReminderJob(), _emailFooterCache, buildSegmentCondition(), loadPendingScheduledJobs(), schedule (+5 more)

### Community 14 - "google-config.js"
Cohesion: 0.19
Nodes (29): beginAuthorization(), blankKind(), calendarProbe(), classify(), coded(), completeAuthorization(), crypto, diagnose() (+21 more)

### Community 15 - "accolades.js"
Cohesion: 0.11
Nodes (24): CATEGORIES, CATEGORY_LABELS, FIELD_LABELS, findDuplicate(), fs, getAdminAccoladesView(), IMAGE_EXTS, isPubliclyVisible() (+16 more)

### Community 16 - "eft.js"
Cohesion: 0.13
Nodes (26): bookingOutstanding(), bookingTotal(), clientView(), paymentReference(), printableBankDetails(), safeDisplayName(), createSubmission(), crypto (+18 more)

### Community 17 - "background-clerk.js"
Cohesion: 0.09
Nodes (4): checkStuckNotifications(), dbRunWait(), moment, processNotificationQueue()

### Community 18 - "homepage-render.js"
Cohesion: 0.14
Nodes (22): addClass(), addStyle(), applyEdits(), cache, esc(), fill(), filled(), findAll() (+14 more)

### Community 19 - "payment-plan.js"
Cohesion: 0.14
Nodes (18): buildPlanContext(), describeSummaryRow(), getMinInstallmentAmount(), hasPaymentInProgress(), judgeEditability(), loadLiveRows(), loadPlanState(), moment (+10 more)

### Community 20 - "ext_database_js"
Cohesion: 0.17
Nodes (15): approvedQuoteBasis(), sameService(), storedVatRate(), sendQuoteEmail(), getVatRate(), resolveLineTaxClasses(), buildQuotationConditions(), conditionsHtml() (+7 more)

### Community 21 - "object-storage.js"
Cohesion: 0.14
Nodes (20): openProofFile(), deleteFile(), deleteObject(), diskPathForKey(), enabled, fileExists(), fs, getObject() (+12 more)

### Community 22 - "createPlacesService"
Cohesion: 0.20
Nodes (22): classifyLegacyError(), classifyNewError(), createPlacesService(), autocomplete(), details(), diagnose(), legacyAutocomplete(), legacyDetails() (+14 more)

### Community 23 - "payfast-reconcile.js"
Cohesion: 0.21
Nodes (21): emit(), alreadySettledReason(), config(), esc(), getState(), getStatus(), insertFinding(), lastForBooking (+13 more)

### Community 24 - "notify.js"
Cohesion: 0.15
Nodes (19): actorOf(), build(), crypto, DROP_FROM_DETAILS, emitAsync(), get(), json(), markEmail() (+11 more)

### Community 26 - "eft-core.js"
Cohesion: 0.15
Nodes (20): bankingSummary(), ACCOUNT_TYPE_ALIASES, ACCOUNT_TYPES, addDays(), auditViewOfBankDetails(), checkProofFile(), DECLARED_MIME_ALIASES, DETAIL_FIELDS (+12 more)

### Community 27 - "job-monitor.js"
Cohesion: 0.20
Nodes (18): ago(), beat(), checkMissed(), dbRunReady(), failed(), health(), JOBS, monitored() (+10 more)

### Community 28 - "notify-store.js"
Cohesion: 0.21
Nodes (21): categoriesFor(), invalidateCaches(), activity(), get(), getPrefs(), like(), list(), markAllRead() (+13 more)

### Community 29 - "scheduled-job-emails.js"
Cohesion: 0.14
Nodes (13): monitoredRun, registerEventReminderJob(), runEventReminderJob(), monitoredRun, registerInvoicePreDueReminderJob(), runInvoicePreDueReminderJob(), moment, monitoredRun (+5 more)

### Community 30 - "dbRun"
Cohesion: 0.18
Nodes (16): logAudit(), getRow(), luhn(), REGISTRATION_FIELDS, registrationChanges(), revealDirectorId(), saveProfile(), SENSITIVE_FOR_MANAGERS (+8 more)

### Community 31 - "m365-graph.js"
Cohesion: 0.19
Nodes (18): buildUrl(), classify(), crypto, diagnose(), diagnoseCalendar(), graphBase(), graphGet(), graphRequest() (+10 more)

### Community 32 - "contracts.js"
Cohesion: 0.16
Nodes (12): applyAdjustments(), parseAdjustmentRow(), round2(), assembleContractHtml(), CONTRACT_ELIGIBLE_STATUSES, crypto, DEFAULT_CONTRACT_CLAUSES, generateContract() (+4 more)

### Community 33 - "smtp-config.js"
Cohesion: 0.19
Nodes (17): classifyOauthToken(), classifySmtpError(), crypto, decryptSecret(), encryptionKey(), has(), isPrivateHost(), KEYS (+9 more)

### Community 34 - "runtime-paths.js"
Cohesion: 0.16
Nodes (15): docsWriteDir(), ensureDir(), fs, LEGACY_DOCS_DIR, path, uploadsWriteDir(), emailAttachStorage, emailAttachUpload (+7 more)

### Community 35 - "c_users_muzim_onedrive_muzi_s_office_dev_beast_thabiso_mhlongo_official_website_thabiso_mhlongo_offcial_website_js_emailservice_sendemail"
Cohesion: 0.12
Nodes (5): bcrypt, crypto, VALID_ADMIN_ROLES, monitoredRun, registerStalledBookingAlertJob()

### Community 36 - "newsletter-birthday.js"
Cohesion: 0.16
Nodes (11): schedule, sanitizeAboutHtml(), BIRTHDAY_SETTING_DEFAULTS, BIRTHDAY_SETTING_KEYS, getBirthdaySettings(), mergeBirthdayOverrides(), moment, registerBirthdayJob() (+3 more)

### Community 37 - "notify-events.js"
Cohesion: 0.13
Nodes (10): ADMIN, ALL, audienceOf(), CATEGORIES, EVENTS, eventsFor(), FIN_EFT, OPS (+2 more)

### Community 38 - "rbac-engine.js"
Cohesion: 0.16
Nodes (11): _cache, getEffectivePermissions(), requirePermission(), SYSTEM_ROLES, allPermissionKeys(), allPermissionsForRole(), MODULES, ROLE_DEFAULTS (+3 more)

### Community 39 - "smtp-oauth.js"
Cohesion: 0.17
Nodes (12): toTransportOptions(), authority(), cache, cacheKey(), crypto, getAccessToken(), http, https (+4 more)

### Community 40 - "faq.js"
Cohesion: 0.16
Nodes (13): cleanInput(), CATEGORIES, CATEGORY_LABELS, findDuplicate(), getAdminFaqView(), LIMITS, listPublicFaqs(), nextOrder() (+5 more)

### Community 41 - "team.js"
Cohesion: 0.19
Nodes (12): isAccoladesSectionVisible(), isPublicSectionVisible(), getAdminTeamView(), isPubliclyVisible(), isTeamSectionVisible(), LINK_FIELDS, listPublicMembers(), PUBLIC_FIELDS (+4 more)

### Community 42 - "queued-attachments.js"
Cohesion: 0.23
Nodes (13): blobHashes(), crypto, extras(), get(), load(), path, release(), resolvePath() (+5 more)

### Community 43 - "social-stats.js"
Cohesion: 0.29
Nodes (13): disabled(), enrichEmbeds(), fetchVimeoStats(), fetchYouTubeStats(), getText(), inFlight, isStale(), jsonUnescape() (+5 more)

### Community 44 - "legal-pages.js"
Cohesion: 0.22
Nodes (12): baseUrl(), cache, DOCS, esc(), extract(), fs, INDEX_FILE, innerOfDiv() (+4 more)

### Community 45 - "eft-notifications.js"
Cohesion: 0.39
Nodes (10): clientEmail(), eventLine(), rand(), sendAdminProofNotification(), sendProofApprovedEmail(), sendProofReceivedEmail(), sendProofRejectedEmail(), trackUrl() (+2 more)

### Community 46 - "cloudflare-analytics.js"
Cohesion: 0.29
Nodes (10): AUTOMATED, buildQuery(), cache, callCloudflare(), config(), IP_CLASS_LABEL, resourceCategory(), summarise() (+2 more)

### Community 47 - "homepage-content.js"
Cohesion: 0.25
Nodes (10): getAboutMe(), getContactInfo(), getManager(), getSiteContent(), PRELOADER_FIELDS, PRELOADER_STYLES, PUBLIC_THEMES, SITE_CONTENT_KEYS (+2 more)

### Community 48 - "admin-page-render.js"
Cohesion: 0.27
Nodes (8): ADMIN_FILE, cache, fs, last, path, renderAdminPage(), template(), fillPreloaderToken()

### Community 49 - "resolve"
Cohesion: 0.31
Nodes (9): findLedgerDiscrepancies(), runLedgerReconciliationJob(), resolve(), closeGone(), daysBetween(), registerOpsMonitor(), runOpsCheck(), sastToday() (+1 more)

### Community 51 - "abandoned-booking-email.js"
Cohesion: 0.39
Nodes (5): sendAbandonedBookingReminderEmail(), monitoredReminder, registerAbandonedBookingJobs(), runAbandonedBookingPurgeJob(), runAbandonedBookingReminderJob()

### Community 52 - "data-retention-caretaker.js"
Cohesion: 0.29
Nodes (3): monitoredPrune, pruneNotificationData(), startDataRetentionCaretaker()

### Community 53 - "post-event-followup-job.js"
Cohesion: 0.38
Nodes (4): sendReviewRequestEmail(), monitoredRun, registerPostEventFollowupJob(), runPostEventFollowupJob()

### Community 54 - "ext_database_repositories_finance_repository_js"
Cohesion: 0.40
Nodes (3): monitoredRun, registerPayFastPendingTimeoutJob(), runPayFastPendingTimeoutJob()

### Community 55 - "image-optimize.js"
Cohesion: 0.47
Nodes (4): formatForName(), FORMATS, optimizeImageBuffer(), sharp

### Community 56 - "ticketing-schema.js"
Cohesion: 0.33
Nodes (4): AFTER_113, ALTERS, ALTERS_113, STATEMENTS

### Community 57 - "calculateCancellationRefund"
Cohesion: 0.50
Nodes (4): calculateCancellationRefund(), cancelActiveBookingsForErasure(), getBookingErasureImpact(), isBookingInPopiaErasureScope()

### Community 58 - "processPopiaRequest"
Cohesion: 0.60
Nodes (5): anonymizeClientData(), completePopiaAnonymization(), getUnresolvedRefundBookingIds(), processPopiaRequest(), resolvePopiaTargets()

### Community 59 - "turnstile.js"
Cohesion: 0.70
Nodes (4): config(), requireTurnstile(), verify(), VERIFY_URL()

## Knowledge Gaps
- **1 isolated node(s):** `RFC-4180`
  These have ≤1 connection - possible missing edges. (Counts symbols only; 437 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **9 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `dbGet()` connect `dbGet` to `ticketing-payments.js`, `ticketing-core.js`, `payment-processing.js`, `booking-notifications.js`, `insights.js`, `business-profile-core.js`, `popia.js`, `invoicing.js`, `accolades.js`, `eft.js`, `payment-plan.js`, `payfast-reconcile.js`, `notify.js`, `eft-core.js`, `job-monitor.js`, `notify-store.js`, `dbRun`, `contracts.js`, `faq.js`, `calculateCancellationRefund`, `processPopiaRequest`?**
  _High betweenness centrality (0.088) - this node is a cross-community bridge._
- **What connects `RFC-4180` to the rest of the system?**
  _1 weakly-connected nodes found - possible missing edges._
- **Should `dbGet` be split into smaller, more focused modules?**
  _Cohesion score 0.05258583224684919 - nodes in this community are weakly interconnected._
- **Why does `decodeStoredText()` connect `ticketing-core.js` to `dbGet`, `calendar-m365.js`, `html-sanitize.js`, `smtp-config.js`, `calendar-sync.js`, `payment-processing.js`, `faq.js`, `service-pricing.js`, `business-profile-core.js`, `eft-notifications.js`, `google-config.js`, `abandoned-booking-email.js`, `notify.js`, `eft-core.js`?**
  _High betweenness centrality (0.077) - this node is a cross-community bridge._
- **Should `calendar-m365.js` be split into smaller, more focused modules?**
  _Cohesion score 0.06569133677567413 - nodes in this community are weakly interconnected._
- **Why does `dbAll()` connect `dbGet` to `ticketing-payments.js`, `ticketing-core.js`, `payment-processing.js`, `faq.js`, `insights.js`, `popia.js`, `accolades.js`, `eft.js`, `resolve`, `payment-plan.js`, `payfast-reconcile.js`, `notify.js`, `processPopiaRequest`, `job-monitor.js`, `notify-store.js`, `dbRun`?**
  _High betweenness centrality (0.068) - this node is a cross-community bridge._
- **Should `html-sanitize.js` be split into smaller, more focused modules?**
  _Cohesion score 0.06468797564687975 - nodes in this community are weakly interconnected._