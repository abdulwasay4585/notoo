import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Search, ChevronLeft, HelpCircle } from 'lucide-react';

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  exit:    { opacity: 0, y: -20, transition: { duration: 0.4 } },
};

const faqs = [
  {
    q: 'How do I access study materials?',
    a: 'Browse all resources via the Library link in the navigation. Filter by category, subject, or type to find what you need.',
  },
  {
    q: 'Are the resources free to use?',
    a: 'Yes. All resources listed on NOTOO are free to access. We curate high-quality educational content for your convenience.',
  },
  {
    q: 'How does AI summarisation work?',
    a: 'On any resource detail page, click "Generate AI Synopsis". Our system uses Gemini AI to produce a structured academic summary of the material.',
  },
  {
    q: 'Can I contribute my own notes?',
    a: 'A community contribution system is coming - use the submit workflow when it launches. Admin-approved submissions will appear in the library.',
  },
  {
    q: 'What is the AI Study Chat?',
    a: 'The RAG Chat feature lets you ask questions and receive answers grounded in your library. Each answer cites specific resources as sources.',
  },
  {
    q: 'How does the Readiness Dashboard work?',
    a: 'Complete mock exams and flashcard reviews. Your per-topic readiness score is automatically computed and displayed on your dashboard.',
  },
];

export default function HelpCenter() {
  const [query, setQuery] = useState('');
  const matches = faqs.filter(({ q, a }) => `${q} ${a}`.toLowerCase().includes(query.trim().toLowerCase()));

  return (
    <motion.div
      variants={pageVariants as any}
      initial="initial"
      animate="animate"
      exit="exit"
      className="max-w-5xl mx-auto px-6 lg:px-8 py-12 pb-24"
    >
      {/* Back */}
      <Link
        to="/"
        className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider mb-8"
        style={{ color: 'var(--notoo-text-secondary)' }}
        onMouseEnter={e => (e.currentTarget as HTMLElement).style.color = 'var(--notoo-primary)'}
        onMouseLeave={e => (e.currentTarget as HTMLElement).style.color = 'var(--notoo-text-secondary)'}
      >
        <ChevronLeft size={14} /> Home
      </Link>

      {/* Header */}
      <div className="text-center mb-14">
        <div className="flex items-center justify-center gap-2 mb-2">
          <HelpCircle size={15} style={{ color: 'var(--notoo-primary)' }} />
          
        </div>
        <h1 className="text-4xl font-bold mb-3"
          style={{ fontFamily: 'Space Grotesk, sans-serif', color: 'var(--notoo-text-primary)' }}>
          Help Center
        </h1>
        <p className="text-sm max-w-xl mx-auto" style={{ color: 'var(--notoo-text-secondary)' }}>
          Find answers to common questions about using NOTOO.
        </p>
      </div>

      {/* Search */}
      <div className="relative max-w-xl mx-auto mb-14">
        <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2"
          style={{ color: 'var(--notoo-text-secondary)' }} />
        <input
          type="text"
          placeholder="Search for help…"
          aria-label="Search for help"
          value={query}
          onChange={e => setQuery(e.target.value)}
          className="w-full pl-10 pr-4 py-3 rounded-[var(--notoo-radius-lg)] border text-sm outline-none"
          style={{
            backgroundColor: 'var(--notoo-surface)',
            borderColor: 'var(--notoo-border)',
            color: 'var(--notoo-text-primary)',
          }}
        />
      </div>

      {/* FAQs */}
      <h2 className="text-xl font-semibold mb-5"
        style={{ fontFamily: 'Space Grotesk, sans-serif', color: 'var(--notoo-text-primary)' }}>
        Frequently Asked Questions
      </h2>
      <div className="space-y-3">
        {matches.length === 0 && (
          <p className="text-sm" style={{ color: 'var(--notoo-text-secondary)' }}>No questions match your search.</p>
        )}
        {matches.map(({ q, a }) => (
          <div key={q} className="p-5 rounded-[var(--notoo-radius-lg)] border"
            style={{ backgroundColor: 'var(--notoo-surface)', borderColor: 'var(--notoo-border)' }}>
            <p className="font-semibold text-sm mb-2"
              style={{ fontFamily: 'Space Grotesk, sans-serif', color: 'var(--notoo-text-primary)' }}>
              {q}
            </p>
            <p className="text-sm leading-relaxed" style={{ color: 'var(--notoo-text-secondary)' }}>{a}</p>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
