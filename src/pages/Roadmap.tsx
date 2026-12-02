import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Map, CalendarDays, BookOpen, Clock, CheckCircle, SkipForward, Loader2, AlertCircle } from 'lucide-react';
import { fetchSubjects, createStudyPlan, fetchStudyPlan, updateStudyTask } from '../api';

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  exit:    { opacity: 0, y: -20, transition: { duration: 0.3 } },
};

// Task status colors per design.md §7
const taskStatusStyle = (status: string) => {
  switch (status) {
    case 'done':    return { borderColor: 'var(--notoo-success)', backgroundColor: 'var(--notoo-success)' + '12' };
    case 'skipped': return { borderColor: 'var(--notoo-text-secondary)', backgroundColor: 'var(--notoo-surface-alt)' };
    default:        return { borderColor: 'var(--notoo-accent-dark)', backgroundColor: 'var(--notoo-accent)' + '15' }; // pending
  }
};

export default function Roadmap() {
  const [step, setStep] = useState<'form' | 'loading' | 'plan'>('form');
  const [subjects, setSubjects] = useState<any[]>([]);
  const [selectedSubjects, setSelectedSubjects] = useState<number[]>([]);
  const [examDate, setExamDate] = useState('');
  const [hoursPerWeek, setHoursPerWeek] = useState(10);
  const [plan, setPlan] = useState<any>(null);
  const [planId, setPlanId] = useState<number | null>(null);
  const [editToken, setEditToken] = useState('');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchSubjects().then(setSubjects).catch(() => {});
  }, []);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!examDate || selectedSubjects.length === 0) return;
    setStep('loading');
    setError(null);
    try {
      const res = await createStudyPlan({
        exam_date: examDate,
        subjects: selectedSubjects,
        hours_per_week: hoursPerWeek,
      });
      const id = res.id || res.plan_id;
      setPlanId(id);
      setEditToken(res.edit_token);
      const fullPlan = await fetchStudyPlan(id);
      setPlan(fullPlan);
      setStep('plan');
    } catch {
      setError('Could not generate a roadmap. Ensure the backend is running and the database has topic data.');
      setStep('form');
    }
  };

  const handleTaskAction = async (taskId: number, status: 'done' | 'skipped') => {
    if (!planId) return;
    try {
      await updateStudyTask(planId, taskId, status, editToken);
      const updated = await fetchStudyPlan(planId);
      setPlan(updated);
    } catch {}
  };

  const toggleSubject = (id: number) => {
    setSelectedSubjects(prev =>
      prev.includes(id) ? prev.filter(s => s !== id) : [...prev, id]
    );
  };

  return (
    <motion.div
      variants={pageVariants as any}
      initial="initial"
      animate="animate"
      exit="exit"
      className="max-w-4xl mx-auto px-6 lg:px-8 py-12 pb-24"
    >
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight"
          style={{ fontFamily: 'Space Grotesk, sans-serif', color: 'var(--notoo-text-primary)' }}>
          Smart Roadmap
        </h1>
        <p className="mt-2 text-sm" style={{ color: 'var(--notoo-text-secondary)' }}>
          Generate a personalised study plan calibrated to your exam date and available hours.
        </p>
      </div>

      <AnimatePresence mode="wait">
        {/* ── Form step ────────────────────────────────────────────────── */}
        {step === 'form' && (
          <motion.form
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onSubmit={handleGenerate}
            className="p-8 rounded-[var(--notoo-radius-xl)] border space-y-8"
            style={{ backgroundColor: 'var(--notoo-surface)', borderColor: 'var(--notoo-border)' }}
          >
            {error && (
              <div className="flex items-start gap-3 p-3 rounded-[var(--notoo-radius-md)] border text-sm"
                style={{ backgroundColor: 'var(--notoo-danger)' + '12', borderColor: 'var(--notoo-danger)', color: 'var(--notoo-danger)' }}>
                <AlertCircle size={15} className="mt-0.5" /> {error}
              </div>
            )}

            {/* Exam date */}
            <div>
              <label className="flex items-center gap-2 text-sm font-semibold mb-2"
                style={{ color: 'var(--notoo-text-primary)' }}>
                <CalendarDays size={15} style={{ color: 'var(--notoo-primary)' }} />
                Exam Date
              </label>
              <input aria-label="Exam Date"
                type="date"
                required
                min={new Date(Date.now() + 86400000).toISOString().split('T')[0]}
                value={examDate}
                onChange={e => setExamDate(e.target.value)}
                className="px-4 py-2.5 rounded-[var(--notoo-radius-md)] border text-sm outline-none w-full max-w-xs"
                style={{
                  backgroundColor: 'var(--notoo-surface-alt)',
                  borderColor: 'var(--notoo-border)',
                  color: 'var(--notoo-text-primary)',
                }}
              />
            </div>

            {/* Hours per week */}
            <div>
              <label className="flex items-center gap-2 text-sm font-semibold mb-2"
                style={{ color: 'var(--notoo-text-primary)' }}>
                <Clock size={15} style={{ color: 'var(--notoo-primary)' }} />
                Study Hours per Week: <span style={{ color: 'var(--notoo-primary)', fontFamily: 'JetBrains Mono, monospace' }}>{hoursPerWeek}h</span>
              </label>
              <input
                type="range" aria-label="Hours per week" min={2} max={40} step={1}
                value={hoursPerWeek}
                onChange={e => setHoursPerWeek(Number(e.target.value))}
                className="w-full max-w-sm"
                style={{ accentColor: 'var(--notoo-primary)' }}
              />
              <div className="flex justify-between text-xs mt-1 max-w-sm" style={{ color: 'var(--notoo-text-secondary)' }}>
                <span>2h</span><span>40h</span>
              </div>
            </div>

            {/* Subject selection */}
            <div>
              <label className="flex items-center gap-2 text-sm font-semibold mb-3"
                style={{ color: 'var(--notoo-text-primary)' }}>
                <BookOpen size={15} style={{ color: 'var(--notoo-primary)' }} />
                Subjects to Cover
              </label>
              <div className="flex flex-wrap gap-2">
                {subjects.map(sub => {
                  const active = selectedSubjects.includes(sub.id);
                  return (
                    <button
                      key={sub.id}
                      type="button"
                      onClick={() => toggleSubject(sub.id)}
                      className="px-3.5 py-1.5 rounded-[var(--notoo-radius-sm)] text-sm font-medium border transition-all duration-150"
                      style={{
                        backgroundColor: active ? 'var(--notoo-primary)' : 'var(--notoo-surface-alt)',
                        borderColor:     active ? 'var(--notoo-primary)' : 'var(--notoo-border)',
                        color:           active ? '#ffffff' : 'var(--notoo-text-secondary)',
                      }}
                    >
                      {sub.name}
                    </button>
                  );
                })}
              </div>
              {subjects.length === 0 && (
                <p className="text-xs mt-2" style={{ color: 'var(--notoo-text-secondary)' }}>
                  Subjects load from the backend - ensure Docker is running.
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={!examDate || selectedSubjects.length === 0}
              className="btn-primary px-8 py-3 rounded-[var(--notoo-radius-md)] font-semibold text-sm disabled:opacity-40 flex items-center gap-2"
            >
              <Map size={15} /> Generate Roadmap
            </button>
          </motion.form>
        )}

        {/* ── Loading ────────────────────────────────────────────────────── */}
        {step === 'loading' && (
          <motion.div
            key="loading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center justify-center py-24 gap-4"
          >
            <Loader2 size={32} className="animate-spin" style={{ color: 'var(--notoo-primary)' }} />
            <p style={{ color: 'var(--notoo-text-secondary)' }}>Generating your personalised study plan…</p>
          </motion.div>
        )}

        {/* ── Plan display ────────────────────────────────────────────────── */}
        {step === 'plan' && plan && (
          <motion.div key="plan" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold" style={{ fontFamily: 'Space Grotesk, sans-serif', color: 'var(--notoo-text-primary)' }}>
                Your Study Plan
              </h2>
              <button onClick={() => { setStep('form'); setPlan(null); }}
                className="text-xs font-semibold" style={{ color: 'var(--notoo-primary)' }}>
                ← Regenerate
              </button>
            </div>

            <div className="space-y-3">
              {(plan.tasks || []).map((task: any, i: number) => (
                <div
                  key={task.id}
                  className="p-4 rounded-[var(--notoo-radius-lg)] border-l-4 border flex items-center justify-between"
                  style={{
                    ...taskStatusStyle(task.status),
                    borderRightColor: 'var(--notoo-border)',
                    borderTopColor: 'var(--notoo-border)',
                    borderBottomColor: 'var(--notoo-border)',
                    backgroundColor: 'var(--notoo-surface)',
                  }}
                >
                  <div className="flex items-center gap-4">
                    <div className="text-center min-w-12">
                      <span className="block text-xs font-mono" style={{ color: 'var(--notoo-text-secondary)', fontFamily: 'JetBrains Mono, monospace' }}>
                        {new Date(task.scheduled_date).toLocaleDateString('en', { month: 'short', day: 'numeric' })}
                      </span>
                    </div>
                    <div>
                      <p className="font-semibold text-sm" style={{ color: 'var(--notoo-text-primary)' }}>
                        {task.topic}
                        {task.is_weak_topic && (
                          <span className="ml-2 text-[10px] font-bold px-1.5 py-0.5 rounded-full uppercase"
                            style={{ backgroundColor: 'var(--notoo-warning)' + '20', color: 'var(--notoo-warning)' }}>
                            Weak
                          </span>
                        )}
                      </p>
                      <p className="text-xs" style={{ color: 'var(--notoo-text-secondary)' }}>
                        {task.estimated_minutes} min
                      </p>
                    </div>
                  </div>
                  {task.status === 'pending' && (
                    <div className="flex gap-2">
                      <button onClick={() => handleTaskAction(task.id, 'done')}
                        className="p-1.5 rounded transition-colors"
                        title="Mark done"
                        style={{ color: 'var(--notoo-success)' }}>
                        <CheckCircle size={18} />
                      </button>
                      <button onClick={() => handleTaskAction(task.id, 'skipped')}
                        className="p-1.5 rounded transition-colors"
                        title="Skip"
                        style={{ color: 'var(--notoo-text-secondary)' }}>
                        <SkipForward size={18} />
                      </button>
                    </div>
                  )}
                  {task.status === 'done' && <CheckCircle size={18} style={{ color: 'var(--notoo-success)' }} />}
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
