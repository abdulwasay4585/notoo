import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { FileStack, ExternalLink, Filter, Loader2, AlertCircle } from 'lucide-react';
import { fetchPastPapers, fetchSubjects } from '../api';

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  exit:    { opacity: 0, y: -20, transition: { duration: 0.3 } },
};

export default function PastPapers() {
  const [papers, setPapers] = useState<any[]>([]);
  const [subjects, setSubjects] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [subjectId, setSubjectId] = useState<number | undefined>();
  const [yearFrom, setYearFrom] = useState('');
  const [yearTo, setYearTo] = useState('');

  useEffect(() => {
    fetchSubjects().then(setSubjects).catch(() => {});
  }, []);

  useEffect(() => {
    setLoading(true);
    setError(false);
    fetchPastPapers({
      subjectId,
      yearFrom: yearFrom ? Number(yearFrom) : undefined,
      yearTo: yearTo ? Number(yearTo) : undefined,
    })
      .then(res => setPapers(res.data || []))
      .catch(() => { setError(true); setPapers([]); })
      .finally(() => setLoading(false));
  }, [subjectId, yearFrom, yearTo]);

  const currentYear = new Date().getFullYear();

  return (
    <motion.div
      variants={pageVariants as any}
      initial="initial"
      animate="animate"
      exit="exit"
      className="max-w-7xl mx-auto px-6 lg:px-8 py-12 pb-24"
    >
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight"
          style={{ fontFamily: 'Space Grotesk, sans-serif', color: 'var(--notoo-text-primary)' }}>
          Past Papers
        </h1>
        <p className="mt-2 text-sm" style={{ color: 'var(--notoo-text-secondary)' }}>
          Browse, filter, and download past examination papers with mark schemes.
        </p>
      </div>

      {/* Filters */}
      <div
        className="px-6 py-5 rounded-[var(--notoo-radius-lg)] border mb-8 flex flex-col md:flex-row gap-6 md:items-center"
        style={{ backgroundColor: 'var(--notoo-surface)', borderColor: 'var(--notoo-border)' }}
      >
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest md:border-r pr-6"
          style={{ color: 'var(--notoo-text-secondary)', borderColor: 'var(--notoo-border)' }}>
          <Filter size={14} /> Filters
        </div>

        <div className="flex flex-wrap items-center gap-6">
          {/* Subject */}
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium" style={{ color: 'var(--notoo-text-secondary)' }}>Subject</label>
            <select aria-label="Subject"
              value={subjectId ?? ''}
              onChange={e => setSubjectId(e.target.value ? Number(e.target.value) : undefined)}
              className="px-3 py-2 rounded-[var(--notoo-radius-md)] border text-sm outline-none"
              style={{
                backgroundColor: 'var(--notoo-surface-alt)',
                borderColor: 'var(--notoo-border)',
                color: 'var(--notoo-text-primary)',
              }}
            >
              <option value="">All subjects</option>
              {subjects.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
            </select>
          </div>

          {/* Year range */}
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium" style={{ color: 'var(--notoo-text-secondary)' }}>Year from</label>
            <input aria-label="Year from" type="number" placeholder="2015" min="2000" max={currentYear}
              value={yearFrom} onChange={e => setYearFrom(e.target.value)}
              className="w-24 px-3 py-2 rounded-[var(--notoo-radius-md)] border text-sm outline-none"
              style={{ backgroundColor: 'var(--notoo-surface-alt)', borderColor: 'var(--notoo-border)', color: 'var(--notoo-text-primary)' }}
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium" style={{ color: 'var(--notoo-text-secondary)' }}>Year to</label>
            <input aria-label="Year to" type="number" placeholder={String(currentYear)} min="2000" max={currentYear}
              value={yearTo} onChange={e => setYearTo(e.target.value)}
              className="w-24 px-3 py-2 rounded-[var(--notoo-radius-md)] border text-sm outline-none"
              style={{ backgroundColor: 'var(--notoo-surface-alt)', borderColor: 'var(--notoo-border)', color: 'var(--notoo-text-primary)' }}
            />
          </div>
        </div>
      </div>



      {/* Table */}
      {loading ? (
        <div className="flex items-center justify-center py-20">
          <Loader2 size={28} className="animate-spin" style={{ color: 'var(--notoo-primary)', opacity: 0.4 }} />
        </div>
      ) : papers.length === 0 ? (
        <div className="text-center py-20 rounded-[var(--notoo-radius-xl)] border"
          style={{ backgroundColor: 'var(--notoo-surface)', borderColor: 'var(--notoo-border)' }}>
          <FileStack size={32} className="mx-auto mb-4" style={{ color: 'var(--notoo-text-secondary)', opacity: 0.4 }} />
          <p className="font-semibold mb-1" style={{ fontFamily: 'Space Grotesk, sans-serif', color: 'var(--notoo-text-primary)' }}>
            No papers found
          </p>
          <p className="text-sm" style={{ color: 'var(--notoo-text-secondary)' }}>
            Papers will appear here once they are added via the Admin panel.
          </p>
        </div>
      ) : (
        <div className="rounded-[var(--notoo-radius-lg)] border overflow-hidden"
          style={{ borderColor: 'var(--notoo-border)' }}>
          {/* Header row */}
          <div
            className="grid grid-cols-12 gap-4 px-5 py-3 text-xs font-semibold uppercase tracking-wider"
            style={{ backgroundColor: 'var(--notoo-primary-dark)', color: '#ffffff' }}
          >
            <div className="col-span-4">Subject</div>
            <div className="col-span-2">Year</div>
            <div className="col-span-2">Session</div>
            <div className="col-span-2">Paper</div>
            <div className="col-span-2 text-right">Downloads</div>
          </div>
          {papers.map((p, i) => (
            <div
              key={p.id}
              className="grid grid-cols-12 gap-4 px-5 py-4 items-center text-sm border-t"
              style={{
                backgroundColor: i % 2 === 0 ? 'var(--notoo-surface)' : 'var(--notoo-surface-alt)',
                borderColor: 'var(--notoo-border)',
                color: 'var(--notoo-text-primary)',
              }}
            >
              <div className="col-span-4 font-medium">{p.subject_name || `Subject #${p.subject_id}`}</div>
              <div className="col-span-2" style={{ fontFamily: 'JetBrains Mono, monospace', color: 'var(--notoo-text-secondary)' }}>
                {p.year}
              </div>
              <div className="col-span-2 capitalize" style={{ color: 'var(--notoo-text-secondary)' }}>{p.session ?? '—'}</div>
              <div className="col-span-2" style={{ color: 'var(--notoo-text-secondary)' }}>Paper {p.paper_number}</div>
              <div className="col-span-2 flex justify-end gap-3">
                {p.question_paper_url && (
                  <a href={p.question_paper_url} target="_blank" rel="noopener noreferrer"
                    className="flex items-center gap-1 text-xs font-semibold"
                    style={{ color: 'var(--notoo-primary)' }}>
                    QP <ExternalLink size={11} />
                  </a>
                )}
                {p.mark_scheme_url && (
                  <a href={p.mark_scheme_url} target="_blank" rel="noopener noreferrer"
                    className="flex items-center gap-1 text-xs font-semibold"
                    style={{ color: 'var(--notoo-text-secondary)' }}>
                    MS <ExternalLink size={11} />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </motion.div>
  );
}
