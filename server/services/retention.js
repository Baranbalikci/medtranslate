// Deletion concept (Art. 5 (1) e, Art. 17 GDPR): personal data that is no longer needed is removed
// automatically. Runs at start-up and once a day. Periods are configured in config.retention.
//
// What is NOT deleted here, and why:
//   • user accounts, learning progress, plan entries — kept until the user deletes the account (self-service)
//   • invoices — statutory retention (§ 147 AO, § 257 HGB); the link to a deleted account is already removed
//   • open contact/legal requests — they still have to be processed
//   • partner enquiries in negotiation or with a signed contract — ongoing business relationship
import { run } from '../db.js';
import { config } from '../config.js';

const cutoff = (days) => new Date(Date.now() - days * 864e5).toISOString().slice(0, 19).replace('T', ' ');

export function applyRetention() {
  const r = config.retention;
  const n = (res) => Number(res.changes || 0);
  const result = {
    outbox: n(run('DELETE FROM outbox WHERE created_at < ?', cutoff(r.outboxDays))),
    audit: n(run('DELETE FROM audit_log WHERE created_at < ?', cutoff(r.auditDays))),
    consent: n(run('DELETE FROM consent_log WHERE created_at < ?', cutoff(r.consentDays))),
    requests: n(run(`DELETE FROM complaints WHERE (status IN ('resolved','rejected') AND updated_at < ?)
                     OR (type = 'contract_cancellation' AND created_at < ?)`, cutoff(r.closedRequestsDays), cutoff(r.closedRequestsDays))),
    partners: n(run("DELETE FROM partner_inquiries WHERE status IN ('new','contacted','declined') AND created_at < ?", cutoff(r.partnerInquiryDays))),
  };
  return result;
}
