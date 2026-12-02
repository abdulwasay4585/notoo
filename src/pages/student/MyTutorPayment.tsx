// src/pages/student/MyTutorPayment.tsx
import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { CreditCard, CheckCircle, Clock, Loader2, AlertCircle, Send, X } from 'lucide-react';
import { fetchMyCourses, submitPaymentRef } from '../../api';
import { tint } from '../../lib/colors';

const METHODS = [
  { id: 'jazzcash', label: 'JazzCash', color: '#EF4444', emoji: '🟠', number: 'ask your tutor for the number' },
  { id: 'easypaisa', label: 'EasyPaisa', color: 'var(--notoo-success)', emoji: '🟢', number: 'ask your tutor for the number' },
  { id: 'bank', label: 'Bank Transfer', color: 'var(--notoo-primary)', emoji: '🏦', number: 'ask your tutor for account details' },
];

const STATUS_UI: Record<string, { label: string; color: string; bg: string; icon: any }> = {
  pending: { label: 'Pending', color: 'var(--notoo-warning)', bg: 'color-mix(in srgb, var(--notoo-warning) 8%, transparent)', icon: Clock },
  submitted: { label: 'Under Review', color: 'var(--notoo-primary)', bg: 'color-mix(in srgb, var(--notoo-primary) 8%, transparent)', icon: Clock },
  confirmed: { label: 'Confirmed', color: 'var(--notoo-success)', bg: 'color-mix(in srgb, var(--notoo-success) 8%, transparent)', icon: CheckCircle },
};

export default function MyTutorPayment() {
  const [courses, setCourses] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalCourse, setModalCourse] = useState<any>(null);
  const [method, setMethod] = useState('jazzcash');
  const [ref, setRef] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loadError, setLoadError] = useState(false);

  useEffect(() => { fetchMyCourses().then(setCourses).catch(() => setLoadError(true)).finally(() => setLoading(false)); }, []);

  const handleSubmit = async () => {
    if (!ref.trim()) { setError('Enter your transaction ID'); return; }
    setSubmitting(true); setError('');
    try {
      await submitPaymentRef({ enrollment_id: modalCourse.enrollment_id, payment_ref: ref.trim(), payment_method: method });
      setSuccess('Payment submitted! Your tutor will confirm it shortly.');
      setModalCourse(null);
      const updated = await fetchMyCourses();
      setCourses(updated);
    } catch { setError('Failed to submit. Try again.'); }
    finally { setSubmitting(false); }
  };

  const unpaid = courses.filter(c => !c.fee_paid);
  const paid = courses.filter(c => c.fee_paid);

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold" style={{ fontFamily: 'Space Grotesk, sans-serif', color: 'var(--notoo-text-primary)' }}>Payments</h1>
        <p className="text-sm mt-0.5" style={{ color: 'var(--notoo-text-secondary)' }}>Manage your course fee payments via JazzCash or EasyPaisa.</p>
      </div>

      {success && (
        <div className="flex items-center gap-2 p-4 rounded-2xl mb-5 text-sm" style={{ backgroundColor: 'color-mix(in srgb, var(--notoo-success) 8%, transparent)', color: 'var(--notoo-success)' }}>
          <CheckCircle size={16} /> {success}
        </div>
      )}

      {loading ? <div className="flex justify-center py-20"><Loader2 className="animate-spin" style={{ color: 'var(--notoo-primary)' }} /></div> : (
        <>
          {unpaid.length > 0 && (
            <div className="mb-6">
              <h2 className="text-sm font-semibold uppercase tracking-widest mb-3" style={{ color: 'var(--notoo-danger)' }}>Outstanding Payments</h2>
              <div className="space-y-3">
                {unpaid.map((c, i) => {
                  const status = STATUS_UI[c.payment_status] || STATUS_UI.pending;
                  return (
                    <motion.div key={c.enrollment_id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
                      className="flex items-center gap-4 p-4 rounded-2xl border" style={{ backgroundColor: 'var(--notoo-surface)', borderColor: 'color-mix(in srgb, var(--notoo-danger) 19%, transparent)' }}>
                      <div className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0" style={{ background: 'var(--notoo-primary)' }}>
                        <CreditCard size={18} color="white" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-sm" style={{ color: 'var(--notoo-text-primary)' }}>{c.title}</p>
                        <p className="text-xs" style={{ color: 'var(--notoo-text-secondary)' }}>by {c.tutor_name} · PKR {c.price}</p>
                        <div className="flex items-center gap-1.5 mt-1">
                          <status.icon size={11} style={{ color: status.color }} />
                          <span className="text-xs font-semibold" style={{ color: status.color }}>{status.label}</span>
                        </div>
                      </div>
                      {c.payment_status !== 'submitted' && (
                        <button onClick={() => { setModalCourse(c); setRef(''); setError(''); setMethod('jazzcash'); }}
                          className="notoo-btn notoo-btn-primary shrink-0">
                          <Send size={12} /> Pay Now
                        </button>
                      )}
                    </motion.div>
                  );
                })}
              </div>
            </div>
          )}

          {paid.length > 0 && (
            <div>
              <h2 className="text-sm font-semibold uppercase tracking-widest mb-3" style={{ color: 'var(--notoo-success)' }}>Paid Courses</h2>
              <div className="space-y-2">
                {paid.map(c => (
                  <div key={c.enrollment_id} className="flex items-center gap-3 p-3 rounded-xl border opacity-75" style={{ backgroundColor: 'var(--notoo-surface)', borderColor: 'var(--notoo-border)' }}>
                    <CheckCircle size={16} style={{ color: 'var(--notoo-success)' }} />
                    <span className="text-sm flex-1" style={{ color: 'var(--notoo-text-primary)' }}>{c.title}</span>
                    <span className="text-xs font-semibold" style={{ color: 'var(--notoo-success)' }}>PKR {c.price}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {loadError && <p className="text-center py-6 text-sm" style={{ color: 'var(--notoo-danger)' }}>Could not load your payments. Please refresh the page.</p>}

          {!loadError && courses.length === 0 && (
            <div className="text-center py-20" style={{ color: 'var(--notoo-text-secondary)' }}>
              <CreditCard size={40} className="mx-auto mb-3 opacity-30" />
              <p className="text-sm">No enrolled courses found.</p>
            </div>
          )}
        </>
      )}

      {/* Payment Modal */}
      {modalCourse && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
            className="w-full max-w-sm p-6 rounded-2xl border" style={{ backgroundColor: 'var(--notoo-surface)', borderColor: 'var(--notoo-border)' }}>
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-bold text-lg" style={{ fontFamily: 'Space Grotesk, sans-serif', color: 'var(--notoo-text-primary)' }}>Submit Payment</h2>
              <button onClick={() => setModalCourse(null)} style={{ color: 'var(--notoo-text-secondary)' }}><X size={18} /></button>
            </div>
            <p className="text-sm mb-4" style={{ color: 'var(--notoo-text-secondary)' }}>
              Pay <strong style={{ color: 'var(--notoo-text-primary)' }}>PKR {modalCourse.price}</strong> for <strong style={{ color: 'var(--notoo-text-primary)' }}>{modalCourse.title}</strong> and enter your transaction ID below.
            </p>

            {error && <div className="notoo-alert-error mb-4"><AlertCircle size={14} /> {error}</div>}

            {/* Payment Method */}
            <div className="mb-4">
              <label className="notoo-label">Payment Method</label>
              <div className="space-y-2">
                {METHODS.map(m => (
                  <button key={m.id} onClick={() => setMethod(m.id)}
                    className="w-full flex items-center gap-3 px-4 py-3 rounded-xl border text-sm transition-all"
                    style={{
                      backgroundColor: method === m.id ? tint(m.color, 6) : 'var(--notoo-surface-alt)',
                      borderColor: method === m.id ? m.color : 'var(--notoo-border)',
                    }}>
                    <span className="text-xl">{m.emoji}</span>
                    <div className="text-left">
                      <p className="font-semibold text-sm" style={{ color: method === m.id ? m.color : 'var(--notoo-text-primary)' }}>{m.label}</p>
                      <p className="text-xs" style={{ color: 'var(--notoo-text-secondary)' }}>To pay, {m.number}</p>
                    </div>
                    {method === m.id && <CheckCircle size={16} className="ml-auto" style={{ color: m.color }} />}
                  </button>
                ))}
              </div>
            </div>

            <div className="mb-5">
              <label className="notoo-label">Transaction ID / Reference Number</label>
              <input value={ref} onChange={e => setRef(e.target.value)} placeholder="e.g. JC-1234567890"
                className="notoo-input font-mono" />
            </div>
            <div className="flex gap-3">
              <button onClick={() => setModalCourse(null)} className="notoo-btn notoo-btn-secondary flex-1">Cancel</button>
              <button onClick={handleSubmit} disabled={submitting}
                className="notoo-btn notoo-btn-primary flex-1">
                {submitting ? <Loader2 size={14} className="animate-spin" /> : <Send size={14} />} Submit
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
