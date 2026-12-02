import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Layers, RotateCcw, ThumbsUp, ThumbsDown, AlertCircle, Loader2 } from 'lucide-react';
import { fetchDueFlashcards, reviewFlashcard } from '../api';
import { tint } from '../lib/colors';

const SESSION_KEY = 'notoo-session-id';

function getSessionId(): string {
  let id = localStorage.getItem(SESSION_KEY);
  if (!id) {
    id = crypto.randomUUID();
    localStorage.setItem(SESSION_KEY, id);
  }
  return id;
}

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  exit:    { opacity: 0, y: -20, transition: { duration: 0.3 } },
};

export default function Flashcards() {
  const [cards, setCards] = useState<any[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [finished, setFinished] = useState(false);

  const sessionId = getSessionId();

  useEffect(() => {
    setLoading(true);
    fetchDueFlashcards(sessionId)
      .then(data => { setCards(data); setFinished(data.length === 0); })
      .catch(() => { setError(true); setCards([]); })
      .finally(() => setLoading(false));
  }, []);

  const current = cards[currentIdx];

  const handleReview = async (quality: number) => {
    if (!current) return;
    try { await reviewFlashcard(current.id, quality); } catch {}
    setFlipped(false);
    setTimeout(() => {
      if (currentIdx + 1 >= cards.length) {
        setFinished(true);
      } else {
        setCurrentIdx(i => i + 1);
      }
    }, 200);
  };

  const progress = cards.length > 0 ? ((currentIdx) / cards.length) * 100 : 0;

  return (
    <motion.div
      variants={pageVariants as any}
      initial="initial"
      animate="animate"
      exit="exit"
      className="max-w-2xl mx-auto px-6 lg:px-8 py-12 pb-24"
    >
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight"
          style={{ fontFamily: 'Space Grotesk, sans-serif', color: 'var(--notoo-text-primary)' }}>
          Flashcards
        </h1>
        <p className="mt-2 text-sm" style={{ color: 'var(--notoo-text-secondary)' }}>
          Review cards due today using the SM-2 spaced repetition algorithm.
        </p>
      </div>

      {loading && (
        <div className="flex justify-center py-20">
          <Loader2 size={28} className="animate-spin" style={{ color: 'var(--notoo-primary)', opacity: 0.4 }} />
        </div>
      )}
      {error && !loading && (
        <div className="text-center py-20 rounded-[var(--notoo-radius-xl)] border"
          style={{ backgroundColor: 'var(--notoo-surface)', borderColor: 'var(--notoo-border)' }}>
          <h3 className="font-semibold mb-2"
            style={{ fontFamily: 'Space Grotesk, sans-serif', color: 'var(--notoo-text-primary)' }}>
            Connection Error
          </h3>
          <p className="text-sm" style={{ color: 'var(--notoo-text-secondary)' }}>
            Unable to connect to the backend. Please ensure the server is running.
          </p>
        </div>
      )}

      {!loading && !error && finished && (
        <div className="text-center py-20 rounded-[var(--notoo-radius-xl)] border"
          style={{ backgroundColor: 'var(--notoo-surface)', borderColor: 'var(--notoo-border)' }}>
          <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4"
            style={{ backgroundColor: tint('var(--notoo-success)', 13), color: 'var(--notoo-success)' }}>
            <ThumbsUp size={24} />
          </div>
          <h2 className="text-xl font-semibold mb-2"
            style={{ fontFamily: 'Space Grotesk, sans-serif', color: 'var(--notoo-text-primary)' }}>
            All caught up!
          </h2>
          <p className="text-sm" style={{ color: 'var(--notoo-text-secondary)' }}>
            No cards due for review today. Come back tomorrow.
          </p>
        </div>
      )}

      {!loading && !error && !finished && current && (
        <>
          {/* Progress bar */}
          <div className="mb-6">
            <div className="flex justify-between text-xs mb-2" style={{ color: 'var(--notoo-text-secondary)' }}>
              <span>Card {currentIdx + 1} of {cards.length}</span>
              <span style={{ fontFamily: 'JetBrains Mono, monospace' }}>{Math.round(progress)}%</span>
            </div>
            <div className="h-1.5 rounded-full" style={{ backgroundColor: 'var(--notoo-border)' }}>
              <div className="h-full rounded-full transition-all duration-500"
                style={{ width: `${progress}%`, backgroundColor: 'var(--notoo-primary)' }} />
            </div>
          </div>

          {/* Flashcard - click to flip */}
          <div
            className="relative cursor-pointer select-none"
            style={{ perspective: 1000 }}
            onClick={() => setFlipped(f => !f)}
          >
            <AnimatePresence mode="wait">
              {!flipped ? (
                // Front - surface color per design.md §7
                <motion.div
                  key="front"
                  initial={{ rotateY: -90, opacity: 0 }}
                  animate={{ rotateY: 0, opacity: 1 }}
                  exit={{ rotateY: 90, opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="rounded-[var(--notoo-radius-xl)] border p-10 min-h-52 flex flex-col items-center justify-center text-center"
                  style={{
                    backgroundColor: 'var(--notoo-surface)',
                    borderColor: 'var(--notoo-border)',
                  }}
                >

                  <p className="text-lg font-semibold leading-snug"
                    style={{ fontFamily: 'Space Grotesk, sans-serif', color: 'var(--notoo-text-primary)' }}>
                    {current.front}
                  </p>
                  <p className="text-xs mt-6" style={{ color: 'var(--notoo-text-secondary)' }}>
                    Tap to reveal answer
                  </p>
                </motion.div>
              ) : (
                // Back - primary-light tint per design.md §7
                <motion.div
                  key="back"
                  initial={{ rotateY: -90, opacity: 0 }}
                  animate={{ rotateY: 0, opacity: 1 }}
                  exit={{ rotateY: 90, opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="rounded-[var(--notoo-radius-xl)] border p-10 min-h-52 flex flex-col items-center justify-center text-center"
                  style={{
                    backgroundColor: tint('var(--notoo-primary)', 7),
                    borderColor: 'var(--notoo-primary-light)',
                    borderWidth: 1,
                  }}
                >
                  <p className="text-base leading-relaxed"
                    style={{ color: 'var(--notoo-text-primary)' }}>
                    {current.back}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Review buttons - only show when flipped */}
          <AnimatePresence>
            {flipped && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="mt-6"
              >
                <p className="text-center text-xs font-semibold uppercase tracking-wider mb-4"
                  style={{ color: 'var(--notoo-text-secondary)' }}>
                  How well did you recall this?
                </p>
                <div className="flex gap-3 justify-center flex-wrap">
                  {[
                    { label: 'Forgot', q: 0, color: 'var(--notoo-danger)' },
                    { label: 'Hard', q: 2, color: 'var(--notoo-warning)' },
                    { label: 'Good', q: 4, color: 'var(--notoo-primary)' },
                    { label: 'Easy', q: 5, color: 'var(--notoo-success)' },
                  ].map(({ label, q, color }) => (
                    <button
                      key={q}
                      onClick={() => handleReview(q)}
                      className="px-5 py-2.5 rounded-[var(--notoo-radius-md)] text-sm font-semibold border-2 transition-all duration-150 hover:scale-105"
                      style={{
                        borderColor: color,
                        color: color,
                        backgroundColor: tint(color, 6),
                      }}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </>
      )}
    </motion.div>
  );
}
