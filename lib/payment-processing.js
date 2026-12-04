// Phase 5 (HOUSEKEEPING-NOTES.md): logPaymentEvent/alignMilestonePayments/updateBookingMilestones/
// deriveBookingStatusAfterPayment/processManualPayment relocated here verbatim from app.js as a
// prerequisite for moving the remaining /api/admin/bookings/* payment routes. Byte-identical bodies
// — only the imports below are new (they replace app.js's own top-of-file destructures).
const db = require('../database');
const { dbRun, dbGet } = require('./db-helpers');
const notify = require('./notify');   // Notification Centre (docs-internal/notifications.md)
const { syncBookingToCalendar } = require('./calendar-sync');
const { generateInvoice } = require('./invoicing');
const {
    sendPaymentReceivedEmail, sendAdminPaymentNotification, sendDepositBalanceDueEmail,
    sendBookingConfirmedEmail, sendPaidReceiptEmail
} = require('./booking-notifications');
const {
    getBookingAmountPaid, applyManualPaymentToBooking, getBookingForAutoEventOnPayment,
    getBookingById, setBookingEventId
} = require('../database/repositories/bookings.repository');
const { insertAutoCreatedEvent } = require('../database/repositories/calendar.repository');
const {
    insertPaymentLogEntry, insertLoggedPaymentTransaction,
    getActiveScheduleRowsForAlignment, markScheduleRowsPaid, markScheduleRowsPending,
    getActivePaymentSchedules, setPaymentScheduleAmount
} = require('../database/repositories/finance.repository');
const { planScheduleRebalance } = require('./schedule-rebalance');
const { withDbTransaction } = require('./db-transaction');
const {
    markInvoicePaidIfOpen, getOpenInvoiceIdForReceiptCheck
} = require('../database/repositories/invoices-quotations.repository');

// Why an incoming PayFast notification was refused -> the Notification Centre (one grouped incident per reason, so a flood of identical
// rejects is a count, not a hundred alerts). FAILED_AMOUNT_MISMATCH, FAILED_NO_TOTAL and the credit failures are announced where the
// figures are known (routes/public/payment.js).
const ITN_REJECT_REASONS = {
    FAILED_STALE_TIMESTAMP: 'stale_timestamp', FAILED_SIGNATURE: 'signature_mismatch', FAILED_IP: 'source_not_payfast',
    FAILED_MERCHANT_ID: 'merchant_id_mismatch', FAILED_API_VALIDATION: 'payfast_confirmation_failed', FAILED_NO_PAYMENT_ID: 'missing_payment_id'
};

function logPaymentEvent(bookingId, eventType, pfData, sigValid = true, referenceOverride = null, opts = {}) {
    const amount = parseFloat(pfData.amount_gross) || 0;
    const rejectReason = ITN_REJECT_REASONS[eventType];
    // (a signature mismatch in the PayFast SANDBOX is expected while configuring - the handler carries on - so it is not an alert there)
    if (rejectReason && !(eventType === 'FAILED_SIGNATURE' && (process.env.PAYFAST_URL || '').includes('sandbox'))) {
        notify.emit('finance.itn_rejected', { reason: rejectReason, bookingId, amount: amount || null }, { actorType: 'gateway', actorLabel: 'PayFast' });
    }

    // 1. Log to generic payment_logs for ITN history
    insertPaymentLogEntry(
        bookingId, eventType, JSON.stringify(pfData), sigValid, amount,
        (err) => {
            if (err) {
                console.error(`[Audit Log] Failed to insert log for booking #${bookingId}:`, err.message);
                // payment_logs.booking_id is NOT NULL + FK-constrained to bookings(id), so an ITN
                // referencing a booking id that doesn't exist (garbled, spoofed, or replayed) can
                // never get a row there -- silently leaving zero audit trail for exactly the kind of
                // event most worth reviewing. Fall back to audit_log (no FK on record_id) so at least
                // one record survives. Deferred fix #2 (HOUSEKEEPING-NOTES.md).
                dbRun(
                    `INSERT INTO audit_log (table_name, record_id, action, new_values, reason) VALUES (?, ?, ?, ?, ?)`,
                    ['payment_logs', bookingId, eventType, JSON.stringify(pfData), `payment_logs insert failed: ${err.message}`]
                ).catch((fallbackErr) => console.error(`[Audit Log] Fallback insert also failed for booking #${bookingId}:`, fallbackErr.message));
            }
        }
    );

    // 2. If it's a successful verified payment, also log to the official transactions table
    if (!opts.auditOnly && (eventType === 'VERIFIED_OK' || eventType === 'MANUAL_PAYMENT_RECORDED')) {
        const pfMethodMap = {
            cc: 'credit_card', dc: 'credit_card',          // Visa/MC credit & debit
            ef: 'bank_transfer',                            // Instant EFT
            mp: 'payfast', bc: 'payfast', payfast: 'payfast', // Masterpass / Bitcoin (legacy)
            mc: 'payfast',   // MoreTyme credit
            sc: 'payfast',   // Scan to Pay
            cd: 'payfast',   // Capitec Pay
            mt: 'payfast',   // MobiCred
            cf: 'payfast',   // Payflex / PayJustNow
            zp: 'payfast',   // Zero Pay
            rp: 'payfast',   // RCS Pay
            cash: 'cash', check: 'check', bank_transfer: 'bank_transfer', manual: 'cash'
        };
        const rawMethod = (pfData.payment_method || '').toLowerCase();
        const mappedMethod = pfMethodMap[rawMethod] || 'payfast'; // default to gateway name, not 'other'
        const txSource = eventType === 'VERIFIED_OK' ? 'payfast' : 'manual';
        const txReference = referenceOverride || pfData.pf_payment_id || pfData.m_payment_id || 'manual';
        insertLoggedPaymentTransaction(
            bookingId, amount, mappedMethod, txReference, txSource, opts.proofOfPaymentPath || null,
            (err) => { if (err) console.error(`[Transactions] Insert failed for booking #${bookingId}:`, err.message); });
    }
}

// Helpers for payment schedules & milestones alignment
// Greedy waterfall: walk the booking's LIVE milestones in due order and mark each one the running
// payment total fully covers as 'paid'.
//
// Only live rows participate. This used to `SELECT *` — superseded and cancelled rows included — and
// rewrite every row's status, so any payment after an admin re-quote resurrected the superseded
// milestones and let them consume the paid budget. It also demoted 'overdue' rows to 'pending' on
// every call, silently undoing the overdue cron.
//
// Deliberately NOT wrapped in withDbTransaction: every caller runs this inside a post-commit
// side-effect block that issues further independent statements on the shared sqlite connection, and a
// BEGIN here would sweep those into this transaction. The two set-based UPDATEs below are each atomic
// on their own, and a partial failure is re-derived by the next align or cron run.
//
// Because the read and the writes are separate statements, a payment-plan change (client re-plan or
// admin Setup Milestones, each in its own BEGIN IMMEDIATE) can supersede rows in between. The
// UPDATEs (markScheduleRowsPaid/markScheduleRowsPending) therefore re-check that each row is still
// live and leave superseded/cancelled rows alone; the post-commit align that every plan change runs
// then re-derives coverage over the new rows.
function alignMilestonePayments(bookingId, amountPaid, callback) {
    getActiveScheduleRowsForAlignment(
        bookingId,
        (err, schedules) => {
            if (err || !schedules || schedules.length === 0) {
                if (callback) callback(err);
                return;
            }

            let remainingPaid = parseFloat(amountPaid) || 0;
            const toPaid = [];    // covered, not yet marked paid
            const toPending = []; // previously paid, no longer covered (a refund) — the cron re-flags overdue

            for (const s of schedules) {
                const expected = parseFloat(s.expected_amount) || 0;
                const current = String(s.status || 'pending').toLowerCase();
                if (remainingPaid + 0.009 >= expected) {
                    remainingPaid -= expected;
                    if (current !== 'paid') toPaid.push(s.id);
                } else {
                    remainingPaid = 0; // the first milestone we cannot fully cover stops the waterfall
                    // Leave pending/due_soon/overdue alone — only a previously-paid row is demoted.
                    if (current === 'paid') toPending.push(s.id);
                }
            }

            if (toPaid.length === 0 && toPending.length === 0) {
                if (callback) callback(null);
                return;
            }

            // ids come from the SELECT above, never from user input.
            const runPaid = (next) => {
                if (toPaid.length === 0) return next(null);
                markScheduleRowsPaid(toPaid.map(() => '?').join(','), toPaid, next);
            };
            const runPending = (next) => {
                if (toPending.length === 0) return next(null);
                markScheduleRowsPending(toPending.map(() => '?').join(','), toPending, next);
            };
            runPaid((e1) => runPending((e2) => { if (callback) callback(e1 || e2); }));
        }
    );
}

function updateBookingMilestones(bookingId, callback) {
    getBookingAmountPaid(bookingId, (err, row) => {
        if (err || !row) {
            if (callback) callback(err);
            return;
        }
        const paid = parseFloat(row.amount_paid) || 0;
        alignMilestonePayments(bookingId, paid, callback);
    });
}

// The single rule for how a recorded payment moves bookings.status. Owner decision (2026-07-10):
// a deposit confirms. Any real payment on a booking the client has committed to (ACCEPTED or
// CONFIRMED) moves it to CONFIRMED; a full payment on a booking that never got a formal acceptance
// advances it to ACCEPTED so the acceptance step isn't skipped; anything else leaves status alone.
//
// The PayFast ITN encodes the same rule as a race-free SQL CASE and is deliberately NOT routed
// through this helper — reading the status into JS first would reintroduce a read-then-write window.
// Keep the two in sync by meaning, not by shared code.
function deriveBookingStatusAfterPayment(currentStatus, paymentStatus) {
    const cur = String(currentStatus || '').toUpperCase();
    const pay = String(paymentStatus || '').toUpperCase();
    const isRealPayment = ['DEPOSIT_PAID', 'PARTIALLY_PAID', 'PAID'].includes(pay);
    if (isRealPayment && ['ACCEPTED', 'CONFIRMED'].includes(cur)) return 'CONFIRMED';
    if (pay === 'PAID') return 'ACCEPTED';
    return currentStatus;
}

// Shared payment_status derivation for every manually-recorded payment path (admin manual
// payment, manual transaction logging, its refund branch, the ledger reconciliation endpoint,
// and the booking-level refund endpoint — previously five independent copies of a flat
// `paid >= total*0.5 -> DEPOSIT_PAID` threshold, two of which even said "same derivation as..."
// in their own comments). Generalizes that threshold to "covers the first live schedule row",
// so it stays correct for a client-selected 3-way (30/30/40) plan and not just the default 50/50
// — for a 2-way plan the deposit row IS 50% of total by construction, so this is a pure
// generalization with no behavior change for existing/in-flight bookings. For a 3-way plan,
// coverage from installment 1 through the second-to-last stays DEPOSIT_PAID throughout (no new
// third label); only full coverage of every installment reaches PAID.
async function deriveManualPaymentStatus(bookingId, total, paid) {
    if (total > 0 && paid >= total) return 'PAID';
    const liveRows = await new Promise((resolve) => {
        getActiveScheduleRowsForAlignment(bookingId, (err, rows) => resolve(err ? null : rows));
    });
    if (liveRows && liveRows.length > 0) {
        const firstAmt = parseFloat(liveRows[0].expected_amount) || 0;
        if (firstAmt > 0 && paid >= firstAmt - 0.009) return 'DEPOSIT_PAID';
    } else if (total > 0 && paid >= total * 0.5) {
        return 'DEPOSIT_PAID'; // no live schedule at all — preserve the original flat-50% fallback
    }
    return paid > 0 ? 'PARTIALLY_PAID' : 'UNPAID';
}

async function processManualPayment(req, res, row) {
    const { amount_paid } = req.body;
    const bookingId = req.params.id;

        const total = parseFloat(row.total_amount) ||
                      parseFloat((row.quote_amount || '0').replace(/[^0-9.]/g, '')) || 0;
        const paid  = Math.max(0, parseFloat(amount_paid) || 0);
        if (total > 0 && paid > total) {
            return res.status(400).json({ success: false, message: `Overpayment detected. Total is R${total.toFixed(2)} but you entered R${paid.toFixed(2)}.`, overpayment: true, max_amount: total });
        }

        // The booking was read by the caller BEFORE this function — a PayFast ITN that
        // lands between that read and our write would atomically increment amount_paid,
        // and our absolute write here would overwrite it, losing the ITN's credit from
        // the booking ledger (the transaction record survives, so reconcile/sync catches
        // it, but the drift is avoidable). Wrapping the read + write in the transaction
        // queue with BEGIN IMMEDIATE ensures we see the current amount_paid and compute
        // an accurate delta for the transaction log.
        const outcome = await withDbTransaction(async () => {
            try {
                await dbRun("BEGIN IMMEDIATE");
            } catch (beginErr) {
                console.error('[ManualPayment] BEGIN IMMEDIATE failed:', beginErr.message);
                return { status: 500, body: { success: false, message: 'Database busy. Please retry.' } };
            }
            try {
                const fresh = await dbGet('SELECT amount_paid, status FROM bookings WHERE id = ?', [bookingId]);
                if (!fresh) {
                    await dbRun("ROLLBACK").catch(() => {});
                    return { status: 404, body: { success: false, message: 'Booking not found.' } };
                }
                const existingPaid = parseFloat(fresh.amount_paid) || 0;
                if (paid < existingPaid) {
                    await dbRun("ROLLBACK").catch(() => {});
                    return { status: 400, body: {
                        success: false,
                        message: `Cannot reduce the recorded payment from R${existingPaid.toFixed(2)} to R${paid.toFixed(2)} via this form. Use the Refund endpoint to record a refund and update the ledger. This creates a proper audit trail and transaction record.`
                    } };
                }
                const delta = paid - existingPaid;
                const outstanding = Math.max(0, total - paid);
                const payment_status = await deriveManualPaymentStatus(bookingId, total, paid);
                const newStatus = deriveBookingStatusAfterPayment(fresh.status, payment_status);

                await dbRun(
                    `UPDATE bookings SET
                        payment_status = ?, amount_paid = ?, amount_outstanding = ?,
                        total_amount = CASE WHEN COALESCE(total_amount, 0) = 0 THEN ? ELSE total_amount END,
                        status = ?,
                        last_payment_date = CURRENT_TIMESTAMP, payment_date = CURRENT_TIMESTAMP,
                        confirmed_at = CASE WHEN ? = 'PAID' AND confirmed_at IS NULL THEN CURRENT_TIMESTAMP ELSE confirmed_at END
                     WHERE id = ?`,
                    [payment_status, paid, outstanding, total, newStatus, payment_status, bookingId]);

                await dbRun("COMMIT");
                return { ok: true, delta, outstanding, payment_status, newStatus, existingPaid };
            } catch (txErr) {
                await dbRun("ROLLBACK").catch(() => {});
                console.error('[ManualPayment] Failed — rolled back:', txErr.message);
                return { status: 500, body: { success: false, error: txErr.message } };
            }
        });

        if (!outcome.ok) return res.status(outcome.status).json(outcome.body);

        const { delta, outstanding, payment_status, newStatus } = outcome;

        // Record in transactions table + audit log
        if (delta > 0) {
            logPaymentEvent(bookingId, 'MANUAL_PAYMENT_RECORDED', {
                amount_gross: delta,
                payment_method: 'manual',
                pf_payment_id: null,
                m_payment_id: `MANUAL-${bookingId}-${Date.now()}`
            }, true, null, { proofOfPaymentPath: req.file.filename });
        } else if (delta < 0) {
            logPaymentEvent(bookingId, 'MANUAL_PAYMENT_REDUCED', {
                amount_gross: Math.abs(delta),
                old_amount: outcome.existingPaid,
                payment_method: 'manual',
                m_payment_id: `MANUAL-REDUCE-${bookingId}-${Date.now()}`
            }, true);
        }
        db.run(`INSERT INTO audit_log (table_name, record_id, action, new_values, changed_by, change_timestamp)
                VALUES ('bookings', ?, 'PAYMENT', ?, ?, CURRENT_TIMESTAMP)`,
            [bookingId, JSON.stringify({ amount_paid: paid, payment_status, amount_outstanding: outstanding }), req.session.adminId || 'admin'],
            (aErr) => { if (aErr) console.error('[Audit] Manual payment log failed:', aErr.message); });

        // Auto-create events row when manual payment results in CONFIRMED (mirrors PayFast ITN behaviour)
        if (newStatus === 'CONFIRMED') {
            getBookingForAutoEventOnPayment(bookingId, (evSelErr, bRow) => {
                if (evSelErr || !bRow || bRow.event_id) return;
                const evDatetime = bRow.date + (bRow.event_start_time ? ' ' + bRow.event_start_time : ' 00:00:00');
                insertAutoCreatedEvent(
                    bRow.event_name || bRow.event_type || 'Booking Event', evDatetime, bRow.event_location || null, bRow.venue_id || null, bookingId,
                    function(evErr) {
                        if (evErr) { console.error('[Auto-Event] ManualPayment: Insert failed for booking #' + bookingId + ':', evErr.message); return; }
                        setBookingEventId(this.lastID, bookingId);
                    }
                );
            });
        }

        (async () => {
            await syncBookingToCalendar(bookingId);
            notify.emit('finance.payment_received', { bookingId: row.id, amount: paid, method: 'recorded by an administrator - total paid to date', paymentStatus: payment_status }, { req });
            notify.resolve('finance.payment_failed', row.id, { req, note: 'A payment was recorded by hand.' });
            sendPaymentReceivedEmail(row, paid, outstanding, payment_status).catch(e => console.error('Manual payment email failed:', e));
            sendAdminPaymentNotification(row, paid, payment_status).catch(e => console.error('Admin payment notification failed:', e.message));
            alignMilestonePayments(bookingId, paid, (psErr) => {
                if (psErr) console.error('[Payment] payment_schedules update failed:', psErr.message);
            });
            if (payment_status === 'DEPOSIT_PAID' && outstanding > 0) {
                sendDepositBalanceDueEmail(row, outstanding).catch(e => console.error('Deposit balance-due email failed:', e.message));
            }
            if (payment_status === 'PAID') {
                const markPaidAndNotify = () => {
                    markInvoicePaidIfOpen(bookingId);
                    getBookingById(bookingId, (e, updated) => {
                        if (!e && updated) {
                            sendBookingConfirmedEmail(updated).catch(e => console.error('Confirmed email after manual payment failed:', e.message));
                            setTimeout(() => sendPaidReceiptEmail(updated).catch(e => console.error('Paid receipt email (manual) failed:', e.message)), 600);
                        }
                    });
                };
                getOpenInvoiceIdForReceiptCheck(
                    bookingId,
                    (invCheckErr, existingInv) => {
                        if (!existingInv) {
                            generateInvoice(bookingId)
                                .then(markPaidAndNotify)
                                .catch(genErr => {
                                    console.error('[ManualPayment] Invoice auto-generation failed:', genErr.message);
                                    markPaidAndNotify();
                                });
                        } else {
                            markPaidAndNotify();
                        }
                    }
                );
            }
        })();

        res.json({ success: true, message: `Payment recorded for booking #${bookingId}.` });
}

// A manual adjustment (credit / debit) moves the booking total. The payment schedule must then add up to the new total as well, or the
// rebuilt invoice would print a total its own milestones contradict. So the PENDING milestones are rescaled to the new total
// (lib/schedule-rebalance.js - the algorithm of the explicit "Rebalance" action) - but ONLY when the live schedule added up to the OLD
// total: a schedule an admin deliberately set to differ is never second-guessed. Paid milestones never change, and if they already exceed
// the new total nothing is rescaled (that is a refund decision, not a rescale). Never throws: the adjustment itself must not fail because
// of this. Resolves { changed, reason } so the caller and the tests can tell what happened.
async function rebalanceScheduleAfterAdjustment(bookingId, oldTotal, newTotal, changedBy = 'system') {
    try {
        const rows = await new Promise((resolve) => getActivePaymentSchedules(bookingId, (err, r) => resolve(err ? null : (r || []))));
        if (!rows || rows.length === 0) return { changed: false, reason: 'no-schedule' };
        const scheduled = rows.reduce((s, x) => s + (parseFloat(x.expected_amount) || 0), 0);
        if (Math.abs(scheduled - (parseFloat(oldTotal) || 0)) > 0.01) return { changed: false, reason: 'schedule-did-not-match-old-total' };
        const plan = planScheduleRebalance(rows, newTotal);
        if (!plan.ok) {
            console.warn(`[Adjustment] Booking #${bookingId}: the payment schedule was not rescaled to R${(parseFloat(newTotal) || 0).toFixed(2)} (${plan.reason}).`);
            return { changed: false, reason: plan.reason };
        }
        if (!plan.updates.length) return { changed: false, reason: plan.reason };
        await withDbTransaction(async () => {
            await dbRun('BEGIN IMMEDIATE');
            try {
                for (const u of plan.updates) await setPaymentScheduleAmount(u.id, u.amount);
                await dbRun('COMMIT');
            } catch (txErr) {
                await dbRun('ROLLBACK').catch(() => {});
                throw txErr;
            }
        });
        await dbRun(`INSERT INTO audit_log (table_name, record_id, action, changed_by, changes_json) VALUES ('payment_schedules', ?, 'REBALANCE_SCHEDULE', ?, ?)`,
            [bookingId, changedBy, JSON.stringify({ reason: 'manual adjustment', old_total: oldTotal, total: newTotal, paidSum: plan.paidSum, remaining: plan.remaining, milestones: plan.updates })])
            .catch(aErr => console.error('[Audit] Schedule rebalance log failed:', aErr.message));
        return { changed: true, reason: plan.reason, updates: plan.updates };
    } catch (e) {
        console.error(`[Adjustment] Booking #${bookingId}: rescaling the payment schedule failed:`, e.message);
        return { changed: false, reason: 'error' };
    }
}

module.exports = {
    logPaymentEvent, alignMilestonePayments, updateBookingMilestones, deriveBookingStatusAfterPayment,
    deriveManualPaymentStatus, processManualPayment, rebalanceScheduleAfterAdjustment
};
