# Graph Report - Thabiso Mhlongo Offcial Website  (2026-11-30)

## Corpus Check
- Large corpus: 626 files · ~1,171,266 words. Semantic extraction will be expensive (many Claude tokens). Consider running on a subfolder.

## Summary
- 4397 nodes · 11352 edges · 213 communities (177 shown, 36 thin omitted)
- Extraction: 87% EXTRACTED · 13% INFERRED · 0% AMBIGUOUS · INFERRED: 1462 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- app.js
- object-storage.js
- puppeteer
- database.js
- business-profile-core.js
- auth-users.repository.js
- middleware/auth.js
- booking-status.js
- routes/admin/inquiries.js
- admin/bookings.js
- lib/popia.js
- payment-processing.js
- eft-approval.js
- moment-timezone
- routes/admin/financials.js
- background-clerk.js
- quote-follow-up-job.js
- event-reminder-job.js
- decodeStoredText
- express
- calendar.repository.js
- public/misc.js
- public/bookings.js
- routes/admin/services.js
- payment.js
- finance.repository.js
- invoicing.js
- booking-notifications.js
- invoices-quotations.repository.js
- payfast-pending-timeout-job.js
- emailComponents.js
- advancing.js
- data-retention-caretaker.js
- newsletter.repository.js
- emailService.js
- lib/team.js
- accolades-view.js
- about.js
- js/admin/accolades.js
- bookings-actions.js
- bookings-contracts.js
- bookings-dealview.js
- bookings-finance.js
- bookings-pipeline.js
- bookings-quote.js
- branding.js
- js/admin/business-profile.js
- admin/calendar-m365.js
- js/admin/calendar.js
- career.js
- DataTable
- drawer.js
- Pagination
- dashboard-insights.js
- js/admin/dashboard.js
- js/admin/eft.js
- email-logs.js
- js/admin/events.js
- js/admin/faq.js
- finance-tickets.js
- js/admin/financials.js
- footprint.js
- gallery.js
- js/admin/google-calendar.js
- home-slider.js
- js/admin/inquiries.js
- legal-compliance.js
- nav-config.js
- admin/newsletter.js
- js/admin/notifications.js
- js/admin/payfast-reconcile.js
- preloader-settings.js
- public-theme.js
- roles-permissions.js
- security-audit.js
- js/admin/services.js
- sidebar-nav.js
- social.js
- system-settings.js
- js/admin/team.js
- testimonials.js
- js/admin/ticketing.js
- user-management.js
- applyBranding.js
- g
- checkin.js
- ref_path
- event-share.js
- faq-view.js
- jquery-2.1.1.min.js
- myscript.js
- tmSectionOff
- renderCareer
- renderAccolades
- ctGoTo
- bkSyncDurationSelect
- renderTimeSlots
- initAutocomplete
- tm-preloader.js
- renderGrid
- NotificationService
- overlay-stack.js
- payment-plan-builder.js
- .renderErrors
- PlanBuilder
- payment-plan-rules.js
- team-view.js
- tickets-drawer.js
- jsQR-1.4.0.js
- lib/accolades.js
- admin-page-render.js
- public/ticketing.js
- lib/eft.js
- lib/calendar-m365.js
- admin/insights.js
- dbGet
- lib/inbox-sync.js
- dbRun
- eft-notifications.js
- faq-schema.js
- routes/admin/faq.js
- google-config.js
- homepage-render.js
- optimize-images.js
- inquiry-messages.js
- lib/insights.js
- job-monitor.js
- ledger-reconciliation-job.js
- lib/legal-pages.js
- notifications-schema.js
- routes/admin/notifications.js
- notify.js
- lib/payfast-reconcile.js
- payfast-api.js
- payfast-signature.js
- middleware_rbac_requirepermission
- queued-attachments.js
- rate-card-2026.js
- roles.js
- home-social.js
- service-pricing.js
- ticketing-core.js
- lib/ticketing-door.js
- ticketing-schema.js
- package.json
- scripts
- sharp
- cleanup-test-data.js
- css-parity.js
- dev-itn-forwarder.js
- gen-admin-nav-map.js
- tracker.js
- admin.html (Admin Portal root)
- #loginSection (admin sign-in shell)
- #tmAdminSidebar (atl-nav section registry)
- #usersAdmin section (profile / users / roles)
- #inquiriesAdmin section (Mailbox / CRM inbox)
- #bookingsAdmin section (pipeline / archive / recovery)
- #calendarAdmin section (unified FullCalendar)
- #financeAdmin section (Finance: quotes/invoices/payments)
- #servicesAdmin section (services catalogue)
- #policiesAdmin section (Legal & Compliance)
- #socialAdmin section (social links/embeds)
- #eventsAdmin section (upcoming events)
- #newsletterAdmin section (campaigns)
- #brandingAdmin section (Site Appearance)
- #emailBannersAdmin section
- #rolesAdmin section (RBAC)
- #privacyModalAdmin (privacy policy modal)
- #termsModalAdmin (terms modal)
- #dealViewDrawer (Deal View, 6-tab atl-drawer)
- #manualBookingDrawer (admin-created booking form)
- index.html (Public Website)
- Tracking Drawer (#trackingDrawer)
- Newsletter Form (#newsletterSubscribeForm)
- Contact Form (#contactForm)
- Booking Form (#dedicatedBookingForm)
- Booking Step 2: Client Info (#bookStep2)
- Booking Step 3: Venue & Requirements (#bookStep3)
- Billing Address Card (#bkBillingSection)
- 22 Admin Sections
- bookings Table (113 reads, 43 writes)
- apiCall Wrapper (211 call-sites)
- 528 Inline Script Function Definitions
- 921 JS-Referenced DOM IDs
- Dashboard Admin Section
- O'luhle/TOCA Admin Reference
- Step 1 - Admin Token Layer Extension
- Step 2 - Shared Overlay Stack
- Step 3 - Three-Axis Appearance System
- JS-Managed Portal for Rail Flyout
- RBAC Route Inventory
- error.html
- Rate card 2026
- CSS Architecture README
- Client-designed payment plans
- Admin Calendar <-> M365 integration
- Event ticketing
- POST /api/public/newsletter/confirm
- POST /api/public/newsletter/unsubscribe
- docs-internal/admin-nav-map.md
- Client Pay by EFT panel (tracking drawer)
- Image Asset Reference Audit (79 files, Phase 1)
- robots.txt
- google207adc441471668c.html (Google Search Console verification)

## God Nodes (most connected - your core abstractions)
1. `dbGet()` - 127 edges
2. `dbRun()` - 110 edges
3. `dbAll()` - 93 edges
4. `db` - 87 edges
5. `sendEmail()` - 79 edges
6. `getEmailFooterContext()` - 65 edges
7. `express` - 64 edges
8. `decodeStoredText()` - 61 edges
9. `renderPremiumEmail()` - 57 edges
10. `resolveBanner()` - 46 edges

## Surprising Connections (you probably didn't know these)
- `initializeDatabase()` --indirect_call--> `normalizeEncodedText()`  [INFERRED]
  database.js → lib/html-sanitize.js
- `lastUpdated()` --calls--> `resolveActor()`  [EXTRACTED]
  routes/admin/accolades.js → lib/actor.js
- `lastUpdated()` --calls--> `resolveActor()`  [EXTRACTED]
  routes/admin/faq.js → lib/actor.js
- `logAuditSafe()` --calls--> `logAudit()`  [EXTRACTED]
  routes/admin/accolades.js → lib/audit-log.js
- `logAuditSafe()` --calls--> `logAudit()`  [EXTRACTED]
  routes/admin/faq.js → lib/audit-log.js

## Import Cycles
- 2-file cycle: `lib/payfast-reconcile.js -> lib/ticketing-payments.js -> lib/payfast-reconcile.js`

## Hyperedges (group relationships)
- **atl-drawer family — all drawers follow the same backdrop+aside+header/body/footer pattern and close via closeAtlDrawer()** — admin_dealviewdrawer, admin_manualbookingdrawer, admin_bookinginfodrawer, admin_bookingfinancialsdrawer, admin_bookingemaildrawer, admin_blockoutdrawer, admin_contractdrawer, admin_recordpaymentdrawer, admin_expensedrawer, admin_manualtxdrawer, admin_eftreviewdrawer, admin_umadduserdrawer, admin_editsubscriberdrawer, admin_inqdetaildrawer, admin_sociallinkdrawer, admin_socialembeddrawer, admin_bnrdrawer, admin_bnrassigndrawer, admin_homedrawer, admin_aboutdrawer, admin_careerdrawer, admin_accoladesdrawer, admin_footprintdrawer, admin_teamdrawer, admin_faqdrawer, admin_gallerydrawer, admin_testimonialsdrawer, admin_evtdrawer, admin_tktorderdrawer, admin_tktmanagedrawer, admin_herodrawer, admin_announcedrawer, admin_featuresdrawer, admin_servicesdrawer, admin_popiarequestdrawer, admin_popiaanonymizedrawer, admin_rbacroledrawer, admin_rbacpermdrawer, admin_abandonedbookingdrawer, admin_script_drawer, admin_script_drawerkit [EXTRACTED 1.00]
- **Deal View 6-tab tablist (dv-tab -> dv-panel aria-controls binding)** — admin_dealviewdrawer, admin_dvtaboverview, admin_dvtabprogress, admin_dvtaboffer, admin_dvtabinvoices, admin_dvtabadvancing, admin_dvtabtimeline, admin_dvtabfiles, admin_script_bookingsdealview [EXTRACTED 1.00]
- **Manual Booking drawer dk-panel group: client/event/services/notes + hidden place fields** — admin_manualbookingdrawer, admin_mbclientfields, admin_mbeventfields, admin_mbservicesfields, admin_mbnotesfields, admin_mblocationhidden [EXTRACTED 1.00]
- **Individual vs Company field grouping (bookCustomerType axis)** — index_bookCustomerType, index_customer_type_toggle, index_company_section, index_contact_section, index_billing_section, index_bookCompany, index_bookTradingName, index_bookCompanyReg, index_bookCoVatNumber, index_bookVatNumber [EXTRACTED 1.00]
- **Core customer identity fields on booking (always visible, labels change by customer type)** — index_bookName, index_bookEmail, index_bookCell, index_contact_section [EXTRACTED 1.00]
- **Billing address field cluster (both individual and company)** — index_billing_section, index_bookBillingStreet, index_bookBillingSuburb, index_bookBillingCity, index_bookBillingProvince, index_bookBillingPostal [EXTRACTED 1.00]
- **Admin Consolidation Steps Pipeline** — docs_internal_admin_consolidation_log_step1_tokens, docs_internal_admin_consolidation_log_step2_overlay_stack, docs_internal_admin_consolidation_log_step3_appearance, docs_internal_admin_consolidation_log_step4_sidebar_nav, docs_internal_admin_consolidation_log_step5_toca_shell, docs_internal_admin_consolidation_log_step6_token_apply [EXTRACTED 1.00]
- **High Write Fan-Out Core Tables** — docs_internal_data_access_bookings_table, docs_internal_data_access_audit_log_table, docs_internal_data_access_anonymize_client_data, docs_internal_data_access_log_audit_helper, docs_internal_data_access_generate_invoice_helper, docs_internal_data_access_sync_booking_to_calendar [EXTRACTED 1.00]
- **Admin Single-Page Architecture** — docs_internal_admin_html_map_22_admin_sections, docs_internal_admin_html_map_switch_tab, docs_internal_admin_html_map_api_call_wrapper, docs_internal_admin_html_map_528_function_definitions, docs_internal_admin_html_map_921_js_referenced_ids [EXTRACTED 1.00]
- **Quote -> Invoice -> Payment lifecycle integration** — docs_internal_rate_card_2026_quote_lifecycle, docs_internal_rate_card_2026_approved_quote, docs_internal_business_profile_2026_pdf_service, docs_internal_client_payment_plans_doc, docs_internal_routes_payfast_webhook, docs_internal_rate_card_2026_booking_amounts [EXTRACTED 1.00]
- **M365 integration surfaces (mail, inbox, calendar)** — docs_internal_smtp_email_oauth, docs_internal_contact_inquiries_m365_inbox_sync, docs_internal_calendar_m365_m365_graph, docs_internal_contact_inquiries_m365_mailbox [EXTRACTED 1.00]
- **RBAC coverage: registry + guards + inventory** — docs_internal_rbac_route_inventory_requirePermission, docs_internal_rbac_route_inventory_requireRole, docs_internal_rbac_route_inventory_requireAdmin, lib_rbac_registry, docs_internal_routes_doc [EXTRACTED 1.00]
- **Booking payment flow: PayFast + EFT share credit statement** — docs_internal_payfast_itn_handler, docs_internal_eft_payments_approve_submission, docs_internal_payfast_apply_payment_booking, docs_internal_admin_nav_map_finance_tab_transactions [EXTRACTED 1.00]
- **Admin Finance tabs covering invoices, EFT review, reconciliation** — docs_internal_admin_nav_map_finance_tab_invoices, docs_internal_admin_nav_map_finance_tab_eft, docs_internal_admin_nav_map_finance_tab_reconciliation, docs_internal_admin_nav_map_finance_tab_transactions [EXTRACTED 1.00]
- **Project rules + brand governance across README/CLAUDE constitution/Admin Guide** — _agents_rules_global_guide_project_constitution, readme_editorial_luxe, admin_guide_doc, _agents_rules_global_guide_brand_section [INFERRED 0.85]

## Communities (213 total, 36 thin omitted)

### Community 12 - "app.js"
Cohesion: 0.05
Nodes (46): express, session, bcrypt, cors, path, fs, crypto, scratchDir (+38 more)

### Community 40 - "object-storage.js"
Cohesion: 0.06
Nodes (31): serveFromObjectStorage(), invalidateCache(), mediaFileExists(), fs, path, multer, { S3Client, PutObjectCommand, GetObjectCommand, HeadObjectCommand, DeleteObjectCommand }, enabled (+23 more)

### Community 142 - "puppeteer"
Cohesion: 0.29
Nodes (6): puppeteer, devDependencies, nodemon@^3.1.14, nodemon, puppeteer@^24.42.0, puppeteer

### Community 7 - "database.js"
Cohesion: 0.06
Nodes (47): sqlite3, path, bcrypt, crypto, db, repairEncodedRichText(), RFC-5322, _cache (+39 more)

### Community 3 - "business-profile-core.js"
Cohesion: 0.05
Nodes (60): initializeDatabase(), PDFDocument, fs, path, moment, WORDMARK_FONT_REGULAR, WORDMARK_FONT_ITALIC, PDFService (+52 more)

### Community 15 - "auth-users.repository.js"
Cohesion: 0.07
Nodes (45): promisedGet(), getAdminByEmailFull(), updateAdminLastLogin(), getActiveAdministratorCountExcluding(), updateAdminPassword(), getAdminSessionProfileById(), getAdminSessionProfileByUsername(), getAdminIdAndUsernameByEmail() (+37 more)

### Community 85 - "middleware/auth.js"
Cohesion: 0.13
Nodes (11): getAdminActiveStatus(), later(), getSyncStatus(), requireAdmin, express, router, adminOnly, managerUp (+3 more)

### Community 67 - "booking-status.js"
Cohesion: 0.18
Nodes (19): getAdminNameRoleById(), getBookingOutstandingForCompleteGuard(), updateBookingStatusCore(), clearBookingPublicAndEventId(), setBookingCancellationAttribution(), releaseDateHoldsForBooking(), clearEventGoogleCalendarId(), getEventGoogleCalendarId() (+11 more)

### Community 45 - "routes/admin/inquiries.js"
Cohesion: 0.09
Nodes (25): getAssignableAdmins(), checkAdminActiveById(), getAdminDisplayNameById(), promisedGet(), promisedAll(), getInquiryIdsForEmail(), countInquiryNotesForIds(), countInquiries() (+17 more)

### Community 5 - "admin/bookings.js"
Cohesion: 0.06
Nodes (66): promised(), promisedGet(), stampReviewEmailSent(), unlinkBookingClient(), getBookingTotalAmount(), getActiveDuplicateBookingForEmailDate(), getActiveDuplicateBookingForEmailDateAsync(), insertAdminBooking() (+58 more)

### Community 28 - "lib/popia.js"
Cohesion: 0.09
Nodes (42): promisedAll(), getBookingIdsForEmail(), anonymizeBookingsForErasure(), deleteBookingAccessCodesForErasure(), deleteBookingAccessTokensForErasure(), redactBookingNotesForErasure(), getBookingsByIds(), promised() (+34 more)

### Community 52 - "payment-processing.js"
Cohesion: 0.14
Nodes (26): getBookingById(), applyManualPaymentToBooking(), getBookingForAutoEventOnPayment(), getBookingAmountPaid(), applyManualTransactionPaymentToBooking(), updateBookingLedgerAfterManualRefund(), updateBookingLedgerAfterAdjustment(), getActiveScheduleRowsForAlignment() (+18 more)

### Community 49 - "eft-approval.js"
Cohesion: 0.15
Nodes (26): getBookingByIdAsync(), setBookingEventId(), applyPayfastPaymentToBooking(), insertAutoCreatedEvent(), markPaymentIntentFulfilled(), getOzowTransactionByReference(), insertOzowTransaction(), markInvoicePaidIfOpenAsync() (+18 more)

### Community 72 - "moment-timezone"
Cohesion: 0.12
Nodes (17): getBookingsTrend(), getActiveDateHoldsBetween(), moment, MONTHS, PRESETS, granularityFor(), financialYear(), resolveRange() (+9 more)

### Community 62 - "routes/admin/financials.js"
Cohesion: 0.11
Nodes (21): getOutstandingTotal(), getBookingStatusCounts(), getTransactionRevenueTrend(), getTransactionRevenueByPeriod(), getPeriodRevenue(), getTotalTransactionCount(), getExpensesByPeriod(), getExpenseTrend() (+13 more)

### Community 43 - "background-clerk.js"
Cohesion: 0.10
Nodes (32): getStaleNewBookings(), promoteBookingToPending(), getConfirmedPaidPastEvents(), markBookingAutoCompleted(), getStalePendingBookings(), expirePendingBooking(), getOverdueQuotedBookings(), expireQuotedBooking() (+24 more)

### Community 68 - "quote-follow-up-job.js"
Cohesion: 0.19
Nodes (17): getBookingsForQuoteFollowUp(), markQuoteFollowUpSent(), computeDocumentTotals(), storedVatRate(), sameService(), approvedQuoteBasis(), getVatRate(), resolveLineTaxClasses() (+9 more)

### Community 151 - "event-reminder-job.js"
Cohesion: 0.53
Nodes (5): getConfirmedBookingsOnDate(), markEventReminderSent(), runEventReminderJob(), monitoredRun, registerEventReminderJob()

### Community 26 - "decodeStoredText"
Cohesion: 0.10
Nodes (39): insertLegacyBookingFromContactForm(), loadIssuer(), PER_ADDRESS_LIMIT, dbGet(), resolveReceiver(), adminNotification(), visitorReceipt(), inflight (+31 more)

### Community 54 - "express"
Cohesion: 0.11
Nodes (23): getAllBookingsForMigration(), updateBookingClientVenue(), SITE_CONTENT_KEYS, PRELOADER_STYLES, PRELOADER_FIELDS, PUBLIC_THEMES, getSiteContent(), getManager() (+15 more)

### Community 1 - "calendar.repository.js"
Cohesion: 0.04
Nodes (87): getBookingsOnDateForCalendarConflict(), setBookingGoogleEventId(), getBookingsWithGoogleEventIdAsync(), getBookingsOnDateForAvailability(), getFullDayBookingDatesForMonth(), getBookingsOnDateForHoldConflict(), getBookingsOnDateForEventConflict(), updateBookingDateAndTimeFields() (+79 more)

### Community 16 - "public/misc.js"
Cohesion: 0.05
Nodes (34): getBookingAccessTokenByHash(), touchBookingAccessToken(), getActiveDateHoldsForIcsFeed(), getEventsForSitemap(), getInquiriesForEmail(), crypto, asBookingText(), generateOtpCode() (+26 more)

### Community 23 - "public/bookings.js"
Cohesion: 0.07
Nodes (38): getBookingEmailForTracking(), getPaymentSchedulesForTracking(), getPaymentSchedulesForPayfastInit(), getNextPayableScheduleRow(), getCancellationSummaryForTracking(), moment, REASONS, todaySast() (+30 more)

### Community 109 - "routes/admin/services.js"
Cohesion: 0.15
Nodes (8): countBookingLineItemsForService(), getServiceDraftQuoteUsage(), countQuoteLineItemsForService(), PRICE_TYPE_INFO, express, moment, router, RATE_CARD_KEYS

### Community 29 - "payment.js"
Cohesion: 0.11
Nodes (36): markBookingPaymentFailedIfUnpaid(), crypto, sha512(), REQUEST_HASH_FIELDS, generateRequestHash(), NOTIFY_HASH_FIELDS, generateNotificationHash(), verifyNotificationHash() (+28 more)

### Community 17 - "finance.repository.js"
Cohesion: 0.06
Nodes (47): promised(), promisedGet(), supersedeLivePaymentSchedules(), insertAdminPaymentScheduleRow(), prepareUpdatePaymentScheduleAmount(), setPaymentScheduleAmount(), cancelPendingPaymentSchedulesAsync(), supersedePaymentSchedulesForRequote() (+39 more)

### Community 32 - "invoicing.js"
Cohesion: 0.10
Nodes (38): getLivePaymentScheduleCount(), getPaidPaymentScheduleSum(), insertPaymentScheduleMilestone(), getStandingAdjustmentRows(), getInvoiceForPaidCheck(), getActiveQuoteForInvoiceGen(), getQuoteLineItems(), getInvoiceNumberCollisionCount() (+30 more)

### Community 8 - "booking-notifications.js"
Cohesion: 0.12
Nodes (57): getPaymentSchedulesForDocument(), getInvoiceForPaidReceipt(), getInvoiceTaxAmountForBooking(), getQuoteTaxAmountForBooking(), resolveBanner(), renderPremiumEmail(), sendEmail(), sendAbandonedBookingReminderEmail() (+49 more)

### Community 31 - "invoices-quotations.repository.js"
Cohesion: 0.07
Nodes (40): flagOverduePaymentSchedules(), promised(), promisedGet(), voidSupersededInvoiceForRegen(), markInvoiceSent(), flagOverdueInvoices(), voidInvoicesForCancelledBookingAsync(), getInvoiceForTracking() (+32 more)

### Community 164 - "payfast-pending-timeout-job.js"
Cohesion: 0.60
Nodes (4): getStuckPaymentIntents(), runPayFastPendingTimeoutJob(), monitoredRun, registerPayFastPendingTimeoutJob()

### Community 25 - "emailComponents.js"
Cohesion: 0.09
Nodes (42): getExpensesForBookingEmail(), getNotificationEmail(), TOKENS, esc(), renderSocial(), preheader(), baseLayout(), header() (+34 more)

### Community 35 - "advancing.js"
Cohesion: 0.06
Nodes (38): insertExpense(), getActiveExpenseById(), softDeleteExpense(), updateExpense(), fs, path, LEGACY_DOCS_DIR, ensureDir() (+30 more)

### Community 152 - "data-retention-caretaker.js"
Cohesion: 0.53
Nodes (5): anonymizeOldInquiries(), deleteOldUnsubscribedSubscribers(), pruneNotificationData(), monitoredPrune, startDataRetentionCaretaker()

### Community 0 - "newsletter.repository.js"
Cohesion: 0.04
Nodes (89): promised(), insertPendingSubscriber(), getSubscriberDuplicateCheck(), touchSubscriberCooldown(), reactivateSubscriber(), getSubscriberForConfirm(), confirmSubscriber(), getSubscriberForUnsubscribe() (+81 more)

### Community 11 - "emailService.js"
Cohesion: 0.06
Nodes (53): getAllSettings(), getMinBookingGapSetting(), getTypeBuffersSetting(), saveMinBookingGapMinutes(), saveTypeBuffers(), upsertSetting(), getSettingVal(), crypto (+45 more)

### Community 79 - "lib/team.js"
Cohesion: 0.16
Nodes (16): getSettingsByKeys(), isPublicSectionVisible(), TEAM_STATUSES, PUBLIC_FIELDS, LINK_FIELDS, isPubliclyVisible(), safeUrl(), toPublicMember() (+8 more)

### Community 39 - "accolades-view.js"
Cohesion: 0.12
Nodes (36): catOf(), setVar(), safeHref(), safeMedia(), isPdf(), formatDate(), hasDetails(), buildCta() (+28 more)

### Community 93 - "about.js"
Cohesion: 0.28
Nodes (15): updateAboutPreview(), loadAboutData(), siteEsc(), loadSiteContent(), svcCardEditorHtml(), buildSvcCardEditors(), refreshSvcCardControls(), buildFeaturedChooser() (+7 more)

### Community 13 - "js/admin/accolades.js"
Cohesion: 0.09
Nodes (51): esc(), notify(), el(), val(), switchOn(), setSwitch(), limit(), byId() (+43 more)

### Community 144 - "bookings-contracts.js"
Cohesion: 0.48
Nodes (5): ctDec(), ctDate(), ctRow(), ctText(), renderContractStatus()

### Community 101 - "bookings-dealview.js"
Cohesion: 0.22
Nodes (12): renderInlineContractPanel(), ctbField(), buildContractEditorPanel(), renderInlineCancellationPanel(), dealViewLoadedIds, dealViewTimelineLoaded, dealViewAdvancingLoaded, loadDealViewTimelineData() (+4 more)

### Community 30 - "bookings-pipeline.js"
Cohesion: 0.09
Nodes (38): allBookingsCache, bkHasQuote(), bkAmountAgreed(), bkMoney(), loadBookings(), bkStoredVat(), bkVatPct(), bkAttrEsc() (+30 more)

### Community 128 - "bookings-quote.js"
Cohesion: 0.31
Nodes (8): _qbEsc(), formatDuration(), qbSyncVatBox(), qbSyncTaxInvoiceAdvice(), fetchServicesForQuote(), _qbDepositSummary(), calcQuoteTotal(), performQuoteSubmit()

### Community 145 - "branding.js"
Cohesion: 0.38
Nodes (5): BRANDING_UPLOAD_RULES, canDecodeImage(), validateBrandingFile(), updateBrandPreview(), _loadBrandingSettings()

### Community 14 - "js/admin/business-profile.js"
Cohesion: 0.09
Nodes (52): esc(), toast(), call(), group(), input(), textarea(), select(), check() (+44 more)

### Community 55 - "admin/calendar-m365.js"
Cohesion: 0.18
Nodes (25): esc(), role(), canManage(), isAdmin(), toast(), call(), ago(), reason() (+17 more)

### Community 66 - "js/admin/calendar.js"
Cohesion: 0.16
Nodes (21): _esc(), _calMoney(), _calDay(), _calClock(), _calSpan(), _calWhen(), _calOpenBooking(), _calOpenEvent() (+13 more)

### Community 166 - "career.js"
Cohesion: 0.60
Nodes (3): initCareerYears(), resetCareerForm(), applyCareerToEditor()

### Community 102 - "DataTable"
Cohesion: 0.26
Nodes (3): resolveEl(), escHtml(), DataTable()

### Community 134 - "drawer.js"
Cohesion: 0.33
Nodes (6): atlStack(), atlDrawerStack, atlDrawerPush(), atlDrawerPop(), atlModalEnter(), atlFadeMs()

### Community 44 - "dashboard-insights.js"
Cohesion: 0.19
Nodes (33): $id(), esc(), zar(), count(), apexBase(), accents(), queryString(), getJson() (+25 more)

### Community 50 - "js/admin/dashboard.js"
Cohesion: 0.17
Nodes (27): dbApexBase(), dbAccentColor(), dbColorMix(), dbAccentShades(), dbFmtDuration(), dbFmtNum(), dbPeriodQs(), dbSetPeriod() (+19 more)

### Community 56 - "js/admin/eft.js"
Cohesion: 0.20
Nodes (26): esc(), money(), day(), toast(), call(), setPendingBadge(), refreshEftBadge(), loadEftQueue() (+18 more)

### Community 167 - "email-logs.js"
Cohesion: 0.60
Nodes (4): logState, emailLogsTable, renderLogPagination(), updateSortIcons()

### Community 105 - "js/admin/events.js"
Cohesion: 0.23
Nodes (12): getEventsData(), renderEventsList(), eventsApplySearch(), evtGetSelectedIds(), evtUpdateBulkBar(), evtGcalStatus(), evtGcalViewUrl(), evtApplyGcalState() (+4 more)

### Community 86 - "js/admin/faq.js"
Cohesion: 0.24
Nodes (17): toast(), call(), role(), ago(), apply(), load(), fillCategorySelects(), renderNotice() (+9 more)

### Community 83 - "finance-tickets.js"
Cohesion: 0.25
Nodes (18): esc(), zar(), sast(), day(), cssVar(), monthLabel(), period(), pct() (+10 more)

### Community 120 - "js/admin/financials.js"
Cohesion: 0.24
Nodes (7): _allTransactionsCache, allInvoicesCache, fmtCurr(), renderTransactions(), remindersTable, finApexBase(), renderFinExtraCharts()

### Community 168 - "footprint.js"
Cohesion: 0.50
Nodes (3): footprintCountriesList, resetFootprintForm(), openFootprintEditor()

### Community 63 - "js/admin/google-calendar.js"
Cohesion: 0.19
Nodes (23): isAdmin(), notify(), call(), when(), ago(), canSync(), syncSentence(), statusText() (+15 more)

### Community 146 - "home-slider.js"
Cohesion: 0.38
Nodes (3): fetchHomeSlider(), renderHomeList(), initDraggableSlider()

### Community 21 - "js/admin/inquiries.js"
Cohesion: 0.09
Nodes (45): allInquiriesCache, inqCounts, loadInqAssignableAdmins(), loadInqCategories(), inqIsToday(), inqFormatDate(), inqStatusBadgeClass(), inqStatusLabel() (+37 more)

### Community 159 - "legal-compliance.js"
Cohesion: 0.53
Nodes (4): esc(), lcIsAdmin(), lcApplyEditorGating(), lcRenderMiniVersions()

### Community 106 - "nav-config.js"
Cohesion: 0.27
Nodes (13): has(), resolve(), canAccess(), inSidebar(), canAccessByPerm(), permOf(), titleOf(), runtime() (+5 more)

### Community 48 - "admin/newsletter.js"
Cohesion: 0.08
Nodes (16): subscribersData, subscribersEmptyState(), subscribersTable, renderSubscribersList(), renderSubscribersPaginationNumbered(), updateSortIconsSubscribers(), injectSubscribers(), getSelectedAudience() (+8 more)

### Community 22 - "js/admin/notifications.js"
Cohesion: 0.14
Nodes (48): esc(), toast(), call(), role(), ago(), stamp(), qs(), pill() (+40 more)

### Community 111 - "js/admin/payfast-reconcile.js"
Cohesion: 0.38
Nodes (11): esc(), money(), when(), toast(), call(), renderStatus(), renderFindings(), load() (+3 more)

### Community 176 - "preloader-settings.js"
Cohesion: 0.83
Nodes (3): plCache(), plRender(), loadPreloaderSettings()

### Community 112 - "roles-permissions.js"
Cohesion: 0.35
Nodes (12): api(), loadRoles(), renderRoleCards(), loadMatrix(), renderMatrix(), loadAuditLog(), nameToKey(), openRoleDrawer() (+4 more)

### Community 65 - "security-audit.js"
Cohesion: 0.15
Nodes (23): auditState, AUDIT_TABLE_LABELS, auditSectionLabel(), prettyFieldKey(), formatAuditFieldValue(), buildAuditDiffHtml(), auditLogsTable, renderAuditPagination() (+15 more)

### Community 113 - "js/admin/services.js"
Cohesion: 0.23
Nodes (7): _svcEsc(), _svcGroups(), _svcGroupRank(), _renderSvcGroupPills(), _populateSvcSelects(), fill(), _updateSvcStats()

### Community 107 - "sidebar-nav.js"
Cohesion: 0.30
Nodes (12): saveExpanded(), expandedIds(), isRailed(), setGroupOpen(), syncCurrentGroup(), revealActive(), clearHideTimer(), positionPortal() (+4 more)

### Community 89 - "social.js"
Cohesion: 0.19
Nodes (12): globalSocialData, renderSocialList(), platformIconMap, globalEmbedData, renderEmbedList(), readEmbedShowOptions(), finishSave(), generateMockMetadata() (+4 more)

### Community 74 - "system-settings.js"
Cohesion: 0.12
Nodes (9): secEsc(), renderSectionsUI(), secSetToggle(), loadSectionVisibility(), stSmtpStatusText(), stToggleAuth(), stApplySmtp(), stInboxStatusText() (+1 more)

### Community 138 - "js/admin/team.js"
Cohesion: 0.43
Nodes (7): renderTeamSectionNotice(), loadTeam(), initDraggableTeam(), teamFormPublicMember(), refreshTeamPreview(), resetTeamForm(), applyTeamToEditor()

### Community 37 - "js/admin/ticketing.js"
Cohesion: 0.15
Nodes (39): esc(), zar(), sast(), toast(), canManage(), call(), loadEventTickets(), renderEventTab() (+31 more)

### Community 27 - "user-management.js"
Cohesion: 0.12
Nodes (38): qs(), qsa(), esc(), initial(), fmtDate(), showFeedback(), initTabs(), initProfile() (+30 more)

### Community 121 - "g"
Cohesion: 0.29
Nodes (10): b(), c(), d(), f(), x(), G(), sc(), g() (+2 more)

### Community 59 - "checkin.js"
Cohesion: 0.17
Nodes (24): esc(), call(), buzz(), tokenFrom(), ticketCard(), checkInButton(), forgetAttempt(), wasMine() (+16 more)

### Community 46 - "ref_path"
Cohesion: 0.07
Nodes (20): path, fs, BASE_DIR, ASSETS, CIDS, getBrandAttachments(), fs, path (+12 more)

### Community 114 - "event-share.js"
Cohesion: 0.29
Nodes (11): esc(), decode(), payloadOf(), isUpcoming(), whenOf(), shareInfo(), share(), openMenu() (+3 more)

### Community 135 - "faq-view.js"
Cohesion: 0.44
Nodes (7): el(), answerNodes(), matches(), groupsOf(), renderList(), mount(), update()

### Community 47 - "jquery-2.1.1.min.js"
Cohesion: 0.10
Nodes (19): s(), fb(), gb(), b(), hb(), ib(), jb(), nb() (+11 more)

### Community 38 - "myscript.js"
Cohesion: 0.07
Nodes (22): applySectionVisibility(), renderSiteContent(), getBkDurationMins(), bkSyncServiceQuantities(), setDateStatus(), bkUpdateSlot(), addFiles(), renderAttachList() (+14 more)

### Community 94 - "tmSectionOff"
Cohesion: 0.20
Nodes (15): tmPaginateGrid(), tmSectionOff(), renderGallery(), renderEvents(), populateGrid(), decodeHtmlEntities(), tmEscHtml(), tmEventWhen() (+7 more)

### Community 160 - "renderCareer"
Cohesion: 0.33
Nodes (6): msYouTubeVideoId(), msYouTubeEmbedUrl(), msYouTubeThumb(), msEmbedVideo(), msWireInteractions(), renderCareer()

### Community 170 - "renderAccolades"
Cohesion: 0.80
Nodes (5): renderAccolades(), openDetail(), renderMobile(), renderDesktop(), syncMode()

### Community 139 - "ctGoTo"
Cohesion: 0.39
Nodes (8): ctSlotHtml(), ctRenderSlots(), ctRenderContent(), ctGoTo(), ctResetAutoplay(), ctNext(), ctPrev(), renderTestimonials()

### Community 147 - "bkSyncDurationSelect"
Cohesion: 0.33
Nodes (7): formatDuration(), getSelectedServicesDuration(), bkSyncDurationSelect(), bkAddServiceRow(), bkHeardAboutValue(), buildReview(), bkPreselectServiceFromSource()

### Community 148 - "renderTimeSlots"
Cohesion: 0.33
Nodes (7): getBkConfig(), bkSlotMsg(), bkPad2(), bkClockStr(), bkSlotEndFor(), bkSlotHint(), renderTimeSlots()

### Community 130 - "initAutocomplete"
Cohesion: 0.29
Nodes (10): venueStatus(), venueClose(), venueSetAuto(), venueClearAuto(), bkRenderVenueSelected(), venueSetActive(), venueRenderPredictions(), venueChoose() (+2 more)

### Community 122 - "tm-preloader.js"
Cohesion: 0.25
Nodes (7): initBkResume(), build(), setCap(), hide(), maybeHide(), release(), onLoaded()

### Community 90 - "renderGrid"
Cohesion: 0.22
Nodes (17): pad(), toDateStr(), fromDateStr(), longDate(), fetchWorkingDays(), fetchWorkingDaysPerDay(), setCalStatus(), updateCalNav() (+9 more)

### Community 131 - "overlay-stack.js"
Cohesion: 0.27
Nodes (6): lockScroll(), unlockScroll(), push(), pop(), isTop(), trapFocus()

### Community 84 - "payment-plan-builder.js"
Cohesion: 0.18
Nodes (9): rules(), icon(), pad2(), plural(), money(), plainText(), centsToInput(), sortedOrder() (+1 more)

### Community 51 - "PlanBuilder"
Cohesion: 0.17
Nodes (4): parseAmountText(), amountCents(), closestCard(), PlanBuilder()

### Community 33 - "payment-plan-rules.js"
Cohesion: 0.11
Nodes (38): pad2(), ymdToMs(), msToYmd(), isValidDate(), toYmd(), addDays(), diffDays(), maxYmd() (+30 more)

### Community 118 - "team-view.js"
Cohesion: 0.29
Nodes (11): safeHref(), initialOf(), linksOf(), buildPhotoCard(), buildRow(), render(), bindInteractions(), setActive() (+3 more)

### Community 34 - "tickets-drawer.js"
Cohesion: 0.17
Nodes (39): esc(), zar(), sast(), store(), stored(), call(), body(), title() (+31 more)

### Community 10 - "jsQR-1.4.0.js"
Cohesion: 0.05
Nodes (38): BitMatrix(), GenericGF(), GenericGFPoly(), scan(), jsQR(), numBetween(), Matrix(), binarize() (+30 more)

### Community 41 - "lib/accolades.js"
Cohesion: 0.08
Nodes (31): fs, path, CATEGORIES, CATEGORY_LABELS, STATUSES, PUBLIC_FIELDS, WRITABLE_COLUMNS, TEXT_LIMITS (+23 more)

### Community 115 - "admin-page-render.js"
Cohesion: 0.21
Nodes (10): fs, path, ADMIN_FILE, cache, last, template(), renderAdminPage(), fillPreloaderToken() (+2 more)

### Community 75 - "public/ticketing.js"
Cohesion: 0.13
Nodes (14): publicEvent(), orderItems(), orderDetail(), VERIFY_URL(), config(), verify(), requireTurnstile(), express (+6 more)

### Community 9 - "lib/eft.js"
Cohesion: 0.06
Nodes (57): bankingSummary(), ACCOUNT_TYPES, ACCOUNT_TYPE_ALIASES, tidy(), validateBankDetails(), maskAccountNumber(), DETAIL_FIELDS, sameBankDetails() (+49 more)

### Community 2 - "lib/calendar-m365.js"
Cohesion: 0.06
Nodes (88): crypto, moment, BOOKING_SHOW_AS, BOOKING_KEEP, EVENT_PUBLISHED, EVENT_KEEP, bookingRule(), eventRule() (+80 more)

### Community 95 - "admin/insights.js"
Cohesion: 0.18
Nodes (13): cache, config(), AUTOMATED, IP_CLASS_LABEL, resourceCategory(), buildQuery(), callCloudflare(), summarise() (+5 more)

### Community 19 - "dbGet"
Cohesion: 0.10
Nodes (44): STAGES, todaySast(), daysBetween(), stageFor(), checkItem(), runComplianceCheck(), KINDS, validateItem() (+36 more)

### Community 4 - "lib/inbox-sync.js"
Cohesion: 0.06
Nodes (62): idFromReference(), dbGet(), dbAll(), dbRun(), getState(), saveState(), getStatus(), setEnabled() (+54 more)

### Community 6 - "dbRun"
Cohesion: 0.11
Nodes (59): dbRun(), randomToken(), isTokenShape(), validateComp(), issueComplimentary(), reissueTicket(), nowIso(), inTransaction() (+51 more)

### Community 132 - "eft-notifications.js"
Cohesion: 0.51
Nodes (9): rand(), trackUrl(), eventLine(), clientEmail(), sendProofReceivedEmail(), sendProofRejectedEmail(), sendProofApprovedEmail(), sendAdminProofNotification() (+1 more)

### Community 76 - "routes/admin/faq.js"
Cohesion: 0.13
Nodes (16): CATEGORIES, CATEGORY_LABELS, STATUSES, LIMITS, PUBLIC_FIELDS, toPublic(), listPublicFaqs(), getAdminFaqView() (+8 more)

### Community 60 - "google-config.js"
Cohesion: 0.22
Nodes (26): crypto, gc(), K, KEYS, has(), sameId(), sha256(), coded() (+18 more)

### Community 61 - "homepage-render.js"
Cohesion: 0.14
Nodes (22): fs, path, INDEX_FILE, SECTION_SELECTORS, esc(), reEsc(), filled(), inert() (+14 more)

### Community 81 - "optimize-images.js"
Cohesion: 0.16
Nodes (18): sharp, FORMATS, formatForName(), optimizeImageBuffer(), @aws-sdk/client-s3@^3.1146.0, @aws-sdk/client-s3, fs, path (+10 more)

### Community 123 - "inquiry-messages.js"
Cohesion: 0.35
Nodes (10): crypto, dbGet(), dbAll(), dbRun(), createOutbound(), requeue(), listForInquiry(), lastKnownMessageId() (+2 more)

### Community 96 - "lib/insights.js"
Cohesion: 0.37
Nodes (15): pctChange(), money(), cents(), num(), withChange(), bookingMoney(), ticketMoney(), website() (+7 more)

### Community 103 - "job-monitor.js"
Cohesion: 0.35
Nodes (14): nowIso(), JOBS, safe(), ready(), dbRunReady(), register(), started(), succeeded() (+6 more)

### Community 171 - "ledger-reconciliation-job.js"
Cohesion: 0.60
Nodes (4): findLedgerDiscrepancies(), runLedgerReconciliationJob(), monitoredRun, registerLedgerReconciliationJob()

### Community 91 - "lib/legal-pages.js"
Cohesion: 0.16
Nodes (15): fs, path, INDEX_FILE, DOCS, MODAL_TO_PATH, esc(), innerOfDiv(), extract() (+7 more)

### Community 24 - "routes/admin/notifications.js"
Cohesion: 0.09
Nodes (36): ALL, OPS, ADMIN, CATEGORIES, PRIORITIES, PRIORITY_RANK, FIN_EFT, EVENTS (+28 more)

### Community 70 - "notify.js"
Cohesion: 0.15
Nodes (21): get(), crypto, nowIso(), DROP_FROM_DETAILS, scrubString(), sanitize(), settingsCache, rulesCache (+13 more)

### Community 57 - "lib/payfast-reconcile.js"
Cohesion: 0.15
Nodes (25): emit(), lastForBooking, config(), getState(), saveState(), sqliteTime(), getStatus(), listFindings() (+17 more)

### Community 87 - "payfast-api.js"
Cohesion: 0.19
Nodes (15): crypto, PayFastApiError, resolveConfig(), apiTimestamp(), apiSignature(), parseCsv(), toCents(), REQUIRED (+7 more)

### Community 92 - "payfast-signature.js"
Cohesion: 0.25
Nodes (16): crypto, md5(), phpUrlencode(), withPassphrase(), generatePayFastSignature(), generatePayFastItnSignature(), legacyItnSignature(), sameHex() (+8 more)

### Community 58 - "middleware_rbac_requirepermission"
Cohesion: 0.16
Nodes (24): ERROR_CODES, FALLBACK_CODES, PlacesError, parseAddressComponents(), toLocation(), toLegacyResult(), classifyNewError(), classifyLegacyError() (+16 more)

### Community 108 - "queued-attachments.js"
Cohesion: 0.25
Nodes (12): crypto, path, run(), get(), toBuffer(), extras(), store(), resolvePath() (+4 more)

### Community 97 - "rate-card-2026.js"
Cohesion: 0.18
Nodes (13): RATE_CARD, RATE_CARD_SETTINGS, NEW_COLUMNS, get(), exec(), lit(), rowValues(), planRateCard() (+5 more)

### Community 82 - "roles.js"
Cohesion: 0.14
Nodes (16): SYSTEM_ROLES, _cache, invalidatePermissionsCache(), resolveBaseRole(), getEffectivePermissions(), requirePermission(), MODULES, SENSITIVE_PERMISSIONS (+8 more)

### Community 77 - "home-social.js"
Cohesion: 0.17
Nodes (19): PROJECT_ROOT, disabled(), inFlight, parseMeta(), jsonUnescape(), getText(), fetchYouTubeStats(), fetchVimeoStats() (+11 more)

### Community 71 - "service-pricing.js"
Cohesion: 0.19
Nodes (21): PRICE_TYPES, PRICE_UNITS, PRICING_MODELS, PRICE_UNIT_LABELS, toNum(), isPositive(), priceTypeOf(), isFixedPrice() (+13 more)

### Community 42 - "ticketing-core.js"
Cohesion: 0.10
Nodes (36): crypto, moment, ORDER_STATUSES, NON_SELLING_EVENT_STATUSES, SALES_CONTROLS, TICKET_TERMS, parseSearch(), NATIONAL_PHONE_SQL() (+28 more)

### Community 98 - "lib/ticketing-door.js"
Cohesion: 0.17
Nodes (12): eventStart(), crypto, doorView(), defaultExpiry(), createPass(), listPasses(), revokePass(), resolvePass() (+4 more)

### Community 161 - "ticketing-schema.js"
Cohesion: 0.33
Nodes (4): STATEMENTS, ALTERS, ALTERS_113, AFTER_113

### Community 36 - "package.json"
Cohesion: 0.07
Nodes (41): name, version, description, main, keywords, author, license, type (+33 more)

### Community 149 - "scripts"
Cohesion: 0.29
Nodes (7): scripts, start, stop, backup, test, smoke, test:browser

### Community 18 - "cleanup-test-data.js"
Cohesion: 0.09
Nodes (49): fs, os, path, crypto, sqlite3, PROJECT_ROOT, LOG_SCOPES, ACK_TOKENS (+41 more)

### Community 78 - "css-parity.js"
Cohesion: 0.13
Nodes (19): fs, os, path, crypto, puppeteer, CHROME, ALL_VIEWPORTS, THEMES (+11 more)

### Community 119 - "dev-itn-forwarder.js"
Cohesion: 0.26
Nodes (11): http, fs, path, { spawn }, createForwarder(), arg(), has(), findNgrok() (+3 more)

### Community 116 - "gen-admin-nav-map.js"
Cohesion: 0.15
Nodes (10): fs, path, root, html, NAV, starts, tabsOf, sb (+2 more)

### Community 99 - "tracker.js"
Cohesion: 0.28
Nodes (14): getCookie(), setCookie(), uuid(), getOrCreateSession(), touchSession(), send(), interaction(), utm() (+6 more)

### Community 64 - "admin.html (Admin Portal root)"
Cohesion: 0.09
Nodes (24): admin.html (Admin Portal root), #dashboardSection wrapper (post-auth shell), #adminControlBar (top bar: search, bell, profile), #atlAppearancePop (Appearance panel: theme/accent/presence), #emailLogsAdmin section (SMTP delivery log), #securityAdmin section (security/audit), <script src=jquery-1.11.1 (CDN)>, <script src=js/myscript.js> (+16 more)

### Community 181 - "#loginSection (admin sign-in shell)"
Cohesion: 0.67
Nodes (3): #loginSection (admin sign-in shell), #adminLoginForm (email/password/remember), #adminForgotForm

### Community 53 - "#tmAdminSidebar (atl-nav section registry)"
Cohesion: 0.07
Nodes (28): #tmAdminSidebar (atl-nav section registry), #dashboardAdmin section (Command Center KPIs), #paymentSetupAdmin section (PayFast/EFT setup), #businessAdmin section (business profile, VAT, letterhead), #homeAdmin section (Home Slider), #aboutAdmin section (About Me content), #careerAdmin section (career highlights), #accoladesAdmin section (awards) (+20 more)

### Community 174 - "#usersAdmin section (profile / users / roles)"
Cohesion: 0.50
Nodes (4): #usersAdmin section (profile / users / roles), #umAddUserDrawer (add/edit admin user), usersAdmin tabs: umPanelProfile/umPanelPassword/umPanelUsers/umPanelLogs/umPanelAbout, <script src=js/admin/team.js>

### Community 185 - "#inquiriesAdmin section (Mailbox / CRM inbox)"
Cohesion: 1.00
Nodes (3): #inquiriesAdmin section (Mailbox / CRM inbox), #inqDetailDrawer (inquiry detail + compose), <script src=js/admin/inquiries.js>

### Community 136 - "#bookingsAdmin section (pipeline / archive / recovery)"
Cohesion: 0.25
Nodes (8): #bookingsAdmin section (pipeline / archive / recovery), #bookingInfoDrawer (booking About/info drawer), #bookingFinancialsDrawer, #bookingEmailDrawer (compose booking email), abandoned-booking atl-drawer (dynamically injected), bookingsAdmin tabs: bkPanelPipeline/bkPanelArchive/bkPanelAbout/bkPanelRecovery, <script src=js/admin/bookings-pipeline.js>, <script src=js/admin/bookings-finance.js>

### Community 182 - "#calendarAdmin section (unified FullCalendar)"
Cohesion: 0.67
Nodes (3): #calendarAdmin section (unified FullCalendar), #blockOutDrawer (calendar block-out dates), <script src=js/admin/calendar.js>

### Community 137 - "#financeAdmin section (Finance: quotes/invoices/payments)"
Cohesion: 0.25
Nodes (8): #financeAdmin section (Finance: quotes/invoices/payments), #contractDrawer (contract builder), #recordPaymentDrawer, #expenseDrawer, #manualTxDrawer (manual ledger transaction), #eftReviewDrawer (EFT reconciliation), <script src=js/admin/bookings-contracts.js>, <script src=js/admin/financials.js>

### Community 186 - "#servicesAdmin section (services catalogue)"
Cohesion: 0.67
Nodes (3): #servicesAdmin section (services catalogue), #servicesDrawer (services catalogue CRUD), <script src=js/admin/services.js>

### Community 172 - "#policiesAdmin section (Legal & Compliance)"
Cohesion: 0.50
Nodes (4): #policiesAdmin section (Legal & Compliance), #popiaRequestDrawer, #popiaAnonymizeNowDrawer, <script src=js/admin/policies.js>

### Community 187 - "#socialAdmin section (social links/embeds)"
Cohesion: 0.67
Nodes (3): #socialAdmin section (social links/embeds), #socialLinkDrawer, #socialEmbedDrawer

### Community 163 - "#eventsAdmin section (upcoming events)"
Cohesion: 0.40
Nodes (5): #eventsAdmin section (upcoming events), #evtDrawer (event edit + tickets + history), #tktOrderDrawer (ticket order detail), #tktManageDrawer (ticket management), <script src=js/admin/events.js>

### Community 184 - "#newsletterAdmin section (campaigns)"
Cohesion: 0.67
Nodes (3): #newsletterAdmin section (campaigns), #editSubscriberDrawer (newsletter subscribers), <script src=js/admin/newsletter.js>

### Community 162 - "#brandingAdmin section (Site Appearance)"
Cohesion: 0.40
Nodes (5): #brandingAdmin section (Site Appearance), #heroDrawer (public homepage hero), #announceDrawer (public announcements), #featuresDrawer, <script src=js/admin/branding.js>

### Community 183 - "#emailBannersAdmin section"
Cohesion: 0.67
Nodes (3): #emailBannersAdmin section, #bnrDrawer (email banner edit), #bnrAssignDrawer (banner assignment)

### Community 173 - "#rolesAdmin section (RBAC)"
Cohesion: 0.50
Nodes (4): #rolesAdmin section (RBAC), #rbacRoleDrawer (role create/edit), #rbacPermDrawer (role permissions), <script src=js/admin/roles-permissions.js>

### Community 124 - "#dealViewDrawer (Deal View, 6-tab atl-drawer)"
Cohesion: 0.20
Nodes (10): #dealViewDrawer (Deal View, 6-tab atl-drawer), #dv-tab-overview / #dv-panel-overview, #dv-tab-progress / #dv-panel-progress, #dv-tab-offer / Quote & Contract panel, #dv-tab-invoices / Invoices & Payments panel, #dv-tab-advancing / Advancing Pack panel, #dv-tab-timeline / Timeline & Notes panel, #dv-tab-files / Files panel (+2 more)

### Community 141 - "#manualBookingDrawer (admin-created booking form)"
Cohesion: 0.33
Nodes (7): #manualBookingDrawer (admin-created booking form), Manual Booking Client fields: #mbName #mbEmail #mbPhone #mbCompany, Manual Booking Event fields: #mbEventName #mbEventType #mbDate #mbTime #mbLocation, Manual Booking Services: #mbServicesContainer #mbTotalsDisplay #mbBudget #mbStatus, Manual Booking Notes: #mbMessage textarea, Manual Booking hidden place fields: #mbPlaceId #mbCity #mbAddress #mbCountry #mbState #mbPostalCode #mbLatitude #mbLongitude, <script src=js/admin/bookings-quote.js>

### Community 69 - "index.html (Public Website)"
Cohesion: 0.11
Nodes (22): index.html (Public Website), Announcement Bar (.tm-announcement), Mobile Menu (#tmMobileMenu), Features Strip (.tm-features), About Section (#about), Career / Milestones (#career), Accolades Section (#accolades), Footprint Section (#footprint) (+14 more)

### Community 100 - "Tracking Drawer (#trackingDrawer)"
Cohesion: 0.15
Nodes (15): Header / Primary Nav (tm-header), Hero Section (#hero), Services Section (.tm-services), Footer (.tm-footer), Booking Drawer (#bookingDrawer), Tracking Drawer (#trackingDrawer), Tracking Field: #trackId (Booking ID), Tracking Field: #trackEmail (Email) (+7 more)

### Community 157 - "Newsletter Form (#newsletterSubscribeForm)"
Cohesion: 0.33
Nodes (6): Newsletter Section (#newsletter), Newsletter Form (#newsletterSubscribeForm), Newsletter Field: #newsletterFirstName, Newsletter Field: #newsletterSubscribeEmail, Newsletter Field: #newsletterBirthdayDay, Newsletter Field: #newsletterPopia (consent)

### Community 126 - "Contact Form (#contactForm)"
Cohesion: 0.20
Nodes (10): Contact Section (#contact), Contact Form (#contactForm), Contact Field: #contactName (Full Name), Contact Field: #contactEmail, Contact Field: #contactCell (Cellphone), Contact Field: #contactCategory (Inquiry Type), Contact Field: #contactSubject, Contact Field: #contactMessage (+2 more)

### Community 143 - "Booking Form (#dedicatedBookingForm)"
Cohesion: 0.29
Nodes (7): Booking Form (#dedicatedBookingForm), Booking Step 1: Event Info (#bookStep1), Booking Step 4: Review & Submit (#bookStep4), Booking Field: #bookDate (Event Date), Booking Field: #bookEventName (Event Name), Booking Field: #bookType (Event Type), Booking Field: #bookPopia (POPIA consent)

### Community 110 - "Booking Step 2: Client Info (#bookStep2)"
Cohesion: 0.17
Nodes (13): Booking Step 2: Client Info (#bookStep2), Booking Field: #bookCustomerType (hidden, individual|company), Customer Type Toggle (Individual vs Company), Company Entity Details Card (#bkCompanySection), Contact Person / Individual Details Card, Booking Field: #bookCompany (Registered Company Name), Booking Field: #bookTradingName (Trading / DBA), Booking Field: #bookCompanyReg (Company Reg Number) (+5 more)

### Community 104 - "Booking Step 3: Venue & Requirements (#bookStep3)"
Cohesion: 0.14
Nodes (14): Booking Step 3: Venue & Requirements (#bookStep3), Booking Field: #bookLocation (Venue Name), Booking Field: #bookVenueType, Booking Field: #bookAddress (Venue Street), Booking Field: #bookCity (Venue City), Booking Field: #bookCountry (Venue Country), Booking Field: #bookNotes (Notes), Booking Field: #bookAudience (Audience Size) (+6 more)

### Community 156 - "Billing Address Card (#bkBillingSection)"
Cohesion: 0.33
Nodes (6): Billing Address Card (#bkBillingSection), Booking Field: #bookBillingStreet, Booking Field: #bookBillingSuburb, Booking Field: #bookBillingCity, Booking Field: #bookBillingProvince, Booking Field: #bookBillingPostal

### Community 117 - "22 Admin Sections"
Cohesion: 0.17
Nodes (10): Data Access Map, 72 Canonical Database Tables, 329 Route Registrations, 150 Top-Level Helper Functions, 1078 SQL Statements in server.js, admin.html Structural Map, 22 Admin Sections, switchTab Navigation Function (+2 more)

### Community 133 - "bookings Table (113 reads, 43 writes)"
Cohesion: 0.22
Nodes (9): High Write Fan-Out Tables, bookings Table (113 reads, 43 writes), audit_log Table (44 writers), anonymizeClientData Helper (27 SQL, 4 call-sites), logAudit Helper (23 call-sites), generateInvoice Helper (16 SQL, 11 call-sites), syncBookingToCalendar Helper (20 call-sites), Bookings Admin Section (+1 more)

### Community 165 - "Step 1 - Admin Token Layer Extension"
Cohesion: 0.40
Nodes (3): Z-Index Stacking Conflicts, CSS Parity Harness (css-parity.js), 47 Hardcoded #D4AF37 Brand Colour Instances

### Community 154 - "RBAC Route Inventory"
Cohesion: 0.40
Nodes (6): RBAC Route Inventory, requirePermission guard, requireAdmin guard, requireRole guard, RBAC module: bookings (view/edit/create/delete/manage/approve/export), RBAC module: finance/invoices/payments

### Community 88 - "Rate card 2026"
Cohesion: 0.13
Nodes (17): Rate card 2026, lib/rate-card-2026.js (migration 106), price_type enum: fixed/range/from/enquire/enquire_min, service_group: club_theatre/corporate_events/private_functions/writing_creative/acting_voice_brand, VAT 15% (fees exclude VAT), booking -> quotation -> invoice -> payment lifecycle, lib/approved-quote.js (frozen tax class, VAT rate, snapshot), lib/booking-amounts.js (receivedAmountSql, agreed amount gating) (+9 more)

### Community 150 - "CSS Architecture README"
Cohesion: 0.33
Nodes (6): CSS Architecture Audit Phase 0, --atl-* design tokens (85), css/redesign.css, CSS Architecture README, css/core/tokens.css + themes.css, vendor/core/overrides/components/public/admin layout

### Community 125 - "Client-designed payment plans"
Cohesion: 0.20
Nodes (10): server.js Route Inventory (329 routes), requireBookingAccessToken (OTP-issued), POST /api/payment/webhook/payfast, GET /api/bookings/:id/payment-logs (broken session.admin check), POST /api/public/bookings/:id/accept-quote, POST /api/public/bookings/:id/payment-plan, Client-designed payment plans, js/shared/payment-plan-rules.js (MAX_PAYMENTS=4) (+2 more)

### Community 73 - "Admin Calendar <-> M365 integration"
Cohesion: 0.10
Nodes (21): Contact form + Inquiries <-> M365 integration, inquiry_messages table (conversation thread + delivery), lib/inbox-sync.js (M365 Graph delta read, OFF by default), lib/contact-intake.js + lib/contact-validation.js, bookings@thabisomhlongo.com (shared M365 mailbox), Admin Calendar <-> M365 integration, lib/calendar-m365.js + lib/calendar-m365-model.js, calendar_links (link + queue) (+13 more)

### Community 155 - "Event ticketing"
Cohesion: 0.33
Nodes (6): Event ticketing, lib/ticketing.js + ticketing-payments.js + ticketing-delivery.js, ticket_types, ticket_orders, tickets, ticket_webhook_events (migration 112), checkin.html + door links (migration 115), PayFast ITN reused for ticket orders, jsQR 1.4.0 Apache-2.0 LICENSE

### Community 20 - "docs-internal/admin-nav-map.md"
Cohesion: 0.04
Nodes (41): Manual EFT Payments (migration 108), approveSubmission() in lib/eft-approval.js, bank_details (versioned banking details), eft_payment_submissions table (proof of payment), eft_settings table (enabled, max_upload_mb), EFT proof statuses (pending/approved/rejected/replacement_requested), Admin EFT Payments queue (Finance > EFT Payments), README.md (project overview) (+33 more)

### Community 153 - "Image Asset Reference Audit (79 files, Phase 1)"
Cohesion: 0.33
Nodes (3): Image Asset Reference Audit (79 files, Phase 1), image-optimize.js (sharp-based optimiser), images/icon/favicon.ico (site favicon, 16x16)

## Knowledge Gaps
- **218 isolated node(s):** `RFC-5322`, `RFC-4180`, `#paymentSetupAdmin section (PayFast/EFT setup)`, `#businessAdmin section (business profile, VAT, letterhead)`, `#contactAdmin section (public contact details)` (+213 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1113 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **36 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `db` connect `database.js` to `newsletter.repository.js`, `calendar.repository.js`, `lib/calendar-m365.js`, `business-profile-core.js`, `lib/inbox-sync.js`, `admin/bookings.js`, `booking-notifications.js`, `emailService.js`, `app.js`, `auth-users.repository.js`, `public/misc.js`, `finance.repository.js`, `dbGet`, `public/bookings.js`, `data-retention-caretaker.js`, `emailComponents.js`, `decodeStoredText`, `lib/popia.js`, `invoices-quotations.repository.js`, `invoicing.js`, `advancing.js`, `object-storage.js`, `background-clerk.js`, `ledger-reconciliation-job.js`, `routes/admin/inquiries.js`, `payment-processing.js`, `express`, `google-config.js`, `routes/admin/financials.js`, `booking-status.js`, `quote-follow-up-job.js`, `moment-timezone`, `home-social.js`, `lib/team.js`, `roles.js`, `middleware/auth.js`, `queued-attachments.js`, `routes/admin/services.js`, `inquiry-messages.js`?**
  _High betweenness centrality (0.044) - this node is a cross-community bridge._
- **What connects `RFC-5322`, `RFC-4180`, `#paymentSetupAdmin section (PayFast/EFT setup)` to the rest of the system?**
  _218 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `app.js` be split into smaller, more focused modules?**
  _Cohesion score 0.04949874686716792 - nodes in this community are weakly interconnected._
- **Why does `express` connect `express` to `newsletter.repository.js`, `calendar.repository.js`, `lib/calendar-m365.js`, `business-profile-core.js`, `lib/inbox-sync.js`, `admin/bookings.js`, `dbRun`, `database.js`, `lib/eft.js`, `emailService.js`, `app.js`, `auth-users.repository.js`, `public/misc.js`, `finance.repository.js`, `public/bookings.js`, `routes/admin/notifications.js`, `decodeStoredText`, `lib/popia.js`, `payment.js`, `invoices-quotations.repository.js`, `advancing.js`, `package.json`, `object-storage.js`, `lib/accolades.js`, `routes/admin/inquiries.js`, `payment-processing.js`, `lib/payfast-reconcile.js`, `middleware_rbac_requirepermission`, `routes/admin/financials.js`, `moment-timezone`, `public/ticketing.js`, `routes/admin/faq.js`, `home-social.js`, `lib/team.js`, `roles.js`, `middleware/auth.js`, `lib/legal-pages.js`, `admin/insights.js`, `lib/ticketing-door.js`, `routes/admin/services.js`, `admin-page-render.js`?**
  _High betweenness centrality (0.034) - this node is a cross-community bridge._
- **Should `object-storage.js` be split into smaller, more focused modules?**
  _Cohesion score 0.06477732793522267 - nodes in this community are weakly interconnected._
- **Why does `mins()` connect `dashboard-insights.js` to `admin/bookings.js`?**
  _High betweenness centrality (0.024) - this node is a cross-community bridge._
- **Should `database.js` be split into smaller, more focused modules?**
  _Cohesion score 0.055288461538461536 - nodes in this community are weakly interconnected._