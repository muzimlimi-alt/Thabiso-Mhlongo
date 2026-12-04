const express = require('express');
const db = require('../../database');
const { requireAdmin } = require('../../middleware/auth');
const { requirePermission } = require('../../middleware/rbac');
const { syncBookingToCalendar } = require('../../lib/calendar-sync');
const { generateInvoice } = require('../../lib/invoicing');
const {
    logPaymentEvent, alignMilestonePayments, deriveBookingStatusAfterPayment, deriveManualPaymentStatus, updateBookingMilestones,
    rebalanceScheduleAfterAdjustment
} = require('../../lib/payment-processing');
const {
    sendPaymentReceivedEmail, sendAdminPaymentNotification, sendDepositBalanceDueEmail,
    sendBookingConfirmedEmail, sendPaidReceiptEmail
} = require('../../lib/booking-notifications');
const {
    getBookingById, getBookingByIdAsync, applyManualTransactionPaymentToBooking, updateBookingLedgerAfterManualRefund,
    updateBookingLedgerAfterAdjustment
} = require('../../database/repositories/bookings.repository');
const { withDbTransaction } = require('../../lib/db-transaction');
const { dbRun } = require('../../lib/db-helpers');
const { insertManualTransaction } = require('../../database/repositories/finance.repository');
const {
    markInvoicePaidIfOpen, getOpenInvoiceIdForAdjustmentRegen
} = require('../../database/repositories/invoices-quotations.repository');
const router = express.Router();

// Phase 5 (HOUSEKEEPING-NOTES.md): expense-tracking admin routes (and VALID_EXPENSE_CATEGORIES,
// receiptStorage/uploadReceipt above) moved to routes/admin/expenses.js.







// POST /api/admin/transactions/manual — log a manual payment, refund, or adjustment
router.post('/api/admin/transactions/manual', requireAdmin, requirePermission('payments.create'), (req, res) => {
    const { booking_id, amount, transaction_type, payment_method, reference, notes, transaction_date, direction } = req.body;
    if (!amount || isNaN(parseFloat(amount)) || parseFloat(amount) <= 0)
        return res.status(400).json({ success: false, message: 'A valid positive amount is required.' });
    const validTypes = ['payment', 'refund', 'adjustment'];
    if (!transaction_type || !validTypes.includes(transaction_type))
        return res.status(400).json({ success: false, message: 'Transaction type must be payment, refund, or adjustment.' });
    if (transaction_type === 'adjustment' && (!direction || !['credit', 'debit'].includes(direction)))
        return res.status(400).json({ success: false, message: 'Adjustment direction must be credit or debit.' });
    // Deferred fix #5 (HOUSEKEEPING-NOTES.md): transactions.booking_id is NOT NULL in the schema, so
    // a missing booking_id always threw a raw SQLite constraint error from insertManualTransaction
    // below rather than the clean validation error this route otherwise gives. Reject it here instead.
    if (!booking_id)
        return res.status(400).json({ success: false, message: 'A booking is required to log a manual transaction.' });

    const amt = parseFloat(amount).toFixed(2);
    const txDate = transaction_date || new Date().toISOString().split('T')[0];
    const finalNotes = transaction_type === 'adjustment'
        ? (notes ? `[Adjustment: ${direction}] ${notes.trim()}` : `[Adjustment: ${direction}]`)
        : (notes ? notes.trim() : null);

    // D-2: normalize to a value the transactions.payment_method CHECK permits
    // ('cash','check','bank_transfer','credit_card','payfast','other'). The UI sends 'eft'/'card',
    // which the CHECK rejects — the INSERT then 500'd and the manual payment went unrecorded.
    const PM_MAP = { eft: 'bank_transfer', bank_transfer: 'bank_transfer', card: 'credit_card',
        credit_card: 'credit_card', cash: 'cash', check: 'check', cheque: 'check', payfast: 'payfast', ozow: 'ozow' };
    const normalizedMethod = (transaction_type === 'adjustment' || !payment_method)
        ? null
        : (PM_MAP[String(payment_method).toLowerCase().trim()] || 'other');

    insertManualTransaction(
        booking_id || null, amt, transaction_type, normalizedMethod, reference || null, finalNotes, txDate,
        function(err) {
            if (err) return res.status(500).json({ success: false, message: err.message });
            const txId = this.lastID;
            
            // Log to financial_audit_log
            const adminUser = req.session.username || 'system';
            db.run(
                `INSERT INTO financial_audit_log (event_type, entity_type, entity_id, amount, changed_by, notes)
                 VALUES ('MANUAL_PAYMENT', 'transaction', ?, ?, ?, ?)`,
                [txId, parseFloat(amt), adminUser, `Type: ${transaction_type}, Method: ${payment_method || 'N/A'}, Ref: ${reference || 'N/A'}, Notes: ${finalNotes || ''}`],
                () => {}
            );

            // Update booking financials if linked
            if (booking_id) {
                if (transaction_type === 'payment') {
                    (async () => {
                        try {
                            const outcome = await withDbTransaction(async () => {
                                try { await dbRun('BEGIN IMMEDIATE'); } catch (e) { return { busy: true }; }
                                try {
                                    const row = await getBookingByIdAsync(booking_id);
                                    if (!row) { await dbRun('ROLLBACK').catch(() => {}); return { notFound: true }; }

                                    const total = parseFloat(row.total_amount) ||
                                                  parseFloat((row.quote_amount || '0').replace(/[^0-9.]/g, '')) || 0;
                                    const existingPaid = parseFloat(row.amount_paid) || 0;
                                    const paid = existingPaid + parseFloat(amt);
                                    const outstanding = Math.max(0, total - paid);
                                    const payment_status = await deriveManualPaymentStatus(booking_id, total, paid);
                                    const newStatus = deriveBookingStatusAfterPayment(row.status, payment_status);

                                    await dbRun(
                                        `UPDATE bookings SET
                                            payment_status = ?, amount_paid = ?, amount_outstanding = ?,
                                            total_amount = CASE WHEN COALESCE(total_amount, 0) = 0 THEN ? ELSE total_amount END,
                                            status = ?,
                                            last_payment_date = CURRENT_TIMESTAMP, payment_date = CURRENT_TIMESTAMP,
                                            confirmed_at = CASE WHEN ? = 'PAID' AND confirmed_at IS NULL THEN CURRENT_TIMESTAMP ELSE confirmed_at END
                                         WHERE id = ?`,
                                        [payment_status, paid, outstanding, total, newStatus, payment_status, booking_id]);

                                    await dbRun('COMMIT');
                                    return { ok: true, row, paid, outstanding, payment_status, newStatus };
                                } catch (e) {
                                    await dbRun('ROLLBACK').catch(() => {});
                                    return { error: e };
                                }
                            });

                            if (outcome.busy) return res.json({ success: true, transaction_id: txId, message: 'Transaction logged but database was busy — booking not updated.' });
                            if (outcome.notFound) return res.json({ success: true, transaction_id: txId, message: 'Transaction logged but booking not found.' });
                            if (outcome.error) {
                                console.error('[Manual Transaction] Booking update failed:', outcome.error.message);
                                return res.json({ success: true, transaction_id: txId, message: 'Transaction logged but booking update failed.' });
                            }

                            const { row, paid, outstanding, payment_status } = outcome;

                            logPaymentEvent(booking_id, 'MANUAL_PAYMENT_RECORDED', {
                                amount_gross: parseFloat(amt),
                                payment_method: payment_method || 'manual',
                                pf_payment_id: null,
                                m_payment_id: `MANUAL-${booking_id}-${Date.now()}`
                            }, true, null, { auditOnly: true });

                            db.run(`INSERT INTO audit_log (table_name, record_id, action, new_values, changed_by, change_timestamp)
                                    VALUES ('bookings', ?, 'PAYMENT', ?, ?, CURRENT_TIMESTAMP)`,
                                [booking_id, JSON.stringify({ amount_paid: paid, payment_status, amount_outstanding: outstanding }), adminUser],
                                (aErr) => { if (aErr) console.error('[Audit] Manual payment transaction log failed:', aErr.message); });

                            (async () => {
                                await syncBookingToCalendar(booking_id);
                                sendPaymentReceivedEmail(row, paid, outstanding, payment_status).catch(e => console.error('Manual transaction payment email failed:', e));
                                sendAdminPaymentNotification(row, parseFloat(amt), payment_status).catch(e => console.error('Admin payment notification failed:', e.message));

                                alignMilestonePayments(booking_id, paid, (psErr) => {
                                    if (psErr) console.error('[Manual Transaction] payment_schedules update failed:', psErr.message);
                                });

                                if (payment_status === 'DEPOSIT_PAID' && outstanding > 0) {
                                    sendDepositBalanceDueEmail(row, outstanding).catch(e => console.error('Deposit balance-due email failed:', e.message));
                                }

                                if (payment_status === 'PAID') {
                                    markInvoicePaidIfOpen(booking_id);
                                    getBookingById(booking_id, (e, updated) => {
                                        if (!e && updated) {
                                            sendBookingConfirmedEmail(updated).catch(e => console.error('Confirmed email failed:', e.message));
                                            setTimeout(() => sendPaidReceiptEmail(updated).catch(e => console.error('Paid receipt email failed:', e.message)), 600);
                                        }
                                    });
                                }
                            })();

                            res.json({ success: true, transaction_id: txId, message: 'Transaction logged and booking updated.' });
                        } catch (e) {
                            console.error('[Manual Transaction] Unexpected error:', e.message);
                            res.json({ success: true, transaction_id: txId, message: 'Transaction logged but booking update failed.' });
                        }
                    })();
                } else if (transaction_type === 'refund') {
                    getBookingById(booking_id, async (bookErr, row) => {
                        if (bookErr || !row) {
                            return res.json({ success: true, transaction_id: txId, message: 'Transaction logged but booking not found.' });
                        }
                        // FIN-4: recompute outstanding as (total - new paid), NOT additively — the old
                        // `amount_outstanding + amt` could push outstanding above total_amount (e.g. a
                        // refund larger than amount_paid) and never re-derived payment_status, leaving a
                        // refunded booking still marked PAID.
                        const total = parseFloat(row.total_amount) || parseFloat((row.quote_amount || '0').replace(/[^0-9.]/g, '')) || 0;
                        const newPaid = Math.max(0, (parseFloat(row.amount_paid) || 0) - parseFloat(amt));
                        const outstanding = Math.max(0, total - newPaid);
                        // Covers the first live schedule row, not a flat 50% of total — correct
                        // for a client-selected 3-way plan too.
                        const payment_status = await deriveManualPaymentStatus(booking_id, total, newPaid);
                        updateBookingLedgerAfterManualRefund(
                            newPaid, outstanding, payment_status, booking_id, (upErr) => {
                                if (upErr) {
                                    console.error('[Manual Transaction] Refund booking update failed:', upErr.message);
                                    return res.json({ success: true, transaction_id: txId, message: 'Transaction logged but booking update failed.' });
                                }
                                updateBookingMilestones(booking_id, (psErr) => {
                                    if (psErr) console.error('[Manual Transaction] Milestone update failed:', psErr.message);
                                });
                                db.run(`INSERT INTO audit_log (table_name, record_id, action, new_values, changed_by, change_timestamp)
                                        VALUES ('bookings', ?, 'REFUND', ?, ?, CURRENT_TIMESTAMP)`,
                                    [booking_id, JSON.stringify({ amount_paid: newPaid, amount_outstanding: outstanding, payment_status }), adminUser],
                                    (aErr) => { if (aErr) console.error('[Audit] Manual refund log failed:', aErr.message); });
                                res.json({ success: true, transaction_id: txId, message: 'Refund recorded and booking updated.' });
                            });
                    });
                } else if (transaction_type === 'adjustment') {
                    getBookingById(booking_id, async (bookErr, row) => {
                        if (bookErr || !row) {
                            console.error(`[Manual Transaction] Booking #${booking_id} not found:`, bookErr?.message);
                            return res.json({ success: true, transaction_id: txId, message: 'Transaction logged but booking not found.' });
                        }
                        const total = parseFloat(row.total_amount) || 0;
                        const newTotal = direction === 'credit' ? Math.max(0, total - parseFloat(amt)) : total + parseFloat(amt);
                        const paid = parseFloat(row.amount_paid) || 0;
                        const outstanding = Math.max(0, newTotal - paid);

                        const payment_status = await deriveManualPaymentStatus(booking_id, newTotal, paid);

                        const newStatus = deriveBookingStatusAfterPayment(row.status, payment_status);

                        updateBookingLedgerAfterAdjustment(
                            payment_status, newTotal, outstanding, newStatus, booking_id,
                            (upErr) => {
                                if (upErr) {
                                    console.error('[Manual Transaction] Booking update failed:', upErr.message);
                                    return res.json({ success: true, transaction_id: txId, message: 'Transaction logged but booking update failed.' });
                                }

                                // Log audit trails
                                db.run(`INSERT INTO audit_log (table_name, record_id, action, new_values, changed_by, change_timestamp)
                                        VALUES ('bookings', ?, 'ADJUSTMENT', ?, ?, CURRENT_TIMESTAMP)`,
                                    [booking_id, JSON.stringify({ total_amount: newTotal, payment_status, amount_outstanding: outstanding }), adminUser],
                                    (aErr) => { if (aErr) console.error('[Audit] Manual adjustment log failed:', aErr.message); });

                                (async () => {
                                    await syncBookingToCalendar(booking_id);
                                    // The payment schedule follows the new total (only if it added up to the old one), BEFORE the milestones are
                                    // re-aligned with what has been paid and before the invoice is rebuilt, so the invoice's schedule agrees with its total.
                                    await rebalanceScheduleAfterAdjustment(booking_id, total, newTotal, adminUser);
                                    updateBookingMilestones(booking_id, (psErr) => {
                                        if (psErr) console.error('[Manual Transaction] Milestone update failed:', psErr.message);
                                    });

                                    // Void and regenerate invoice if one exists that is not paid/void. The rebuilt invoice carries this
                                    // adjustment (and any logged since the quotation was issued) - lib/booking-adjustments.js.
                                    getOpenInvoiceIdForAdjustmentRegen(booking_id, async (invErr, invRow) => {
                                        if (!invErr && invRow) {
                                            try {
                                                await generateInvoice(booking_id);
                                            } catch (e) {
                                                console.error('[Manual Transaction] Auto-regeneration of invoice failed:', e.message);
                                            }
                                        }
                                    });
                                })();

                                res.json({ success: true, transaction_id: txId, message: 'Transaction logged and booking total adjusted.' });
                            }
                        );
                    });
                } else {
                    res.json({ success: true, transaction_id: txId, message: 'Transaction logged.' });
                }
            } else {
                res.json({ success: true, transaction_id: txId, message: 'Transaction logged.' });
            }
        }
    );
});

module.exports = router;
