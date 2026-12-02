// src/components/AuthTopBar.tsx — Top bar for the sign-in and sign-up pages: a clear way back to the home page.
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function AuthTopBar() {
  return (
    <div className="absolute top-0 inset-x-0 px-4 sm:px-8 pt-5 sm:pt-8 flex items-center justify-between gap-4 z-10">
      <Link to="/" className="notoo-btn notoo-btn-secondary px-3 py-2" aria-label="Back to home page">
        <ArrowLeft size={16} />
        <span>Back to home</span>
      </Link>
      <Link
        to="/"
        className="flex items-center gap-2 text-xl sm:text-2xl font-bold tracking-tighter"
        style={{ fontFamily: 'Space Grotesk, sans-serif', color: 'var(--notoo-primary)' }}
      >
        <img src="/logo.png" alt="NOTOO Logo" className="w-7 h-7 sm:w-8 sm:h-8 object-contain" />
        NOTOO
      </Link>
    </div>
  );
}
