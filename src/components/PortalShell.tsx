// src/components/PortalShell.tsx — The one sidebar layout used by the admin, intern and tutor portals.
import React, { useState } from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, ChevronRight } from 'lucide-react';
import HeaderAvatar from './HeaderAvatar';

export interface PortalNavItem {
  label: string;
  icon: React.ElementType;
  path: string;
}

interface PortalShellProps {
  /** Shown under the NOTOO name in the sidebar and in the top bar, e.g. "Admin Panel". */
  title: string;
  navItems: PortalNavItem[];
  /** The portal's home path, matched exactly so it is not highlighted on every sub-page. */
  homePath: string;
}

export default function PortalShell({ title, navItems, homePath }: PortalShellProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const sidebar = (
    <div className="flex flex-col h-full">
      <div className="px-5 py-5 flex items-center gap-3 border-b" style={{ borderColor: 'rgba(255,255,255,0.1)' }}>
        <img src="/logo.png" alt="NOTOO Logo" className="w-8 h-8 object-contain shrink-0" />
        <div className="flex-1 min-w-0">
          <div className="text-sm font-bold text-white leading-tight" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>NOTOO</div>
          <div className="text-[10px] font-medium" style={{ color: 'rgba(255,255,255,0.6)' }}>{title}</div>
        </div>
        <button
          onClick={() => setMobileOpen(false)}
          className="lg:hidden p-1 rounded-[var(--notoo-radius-sm)] text-white/70 hover:text-white"
          aria-label="Close menu"
        >
          <X size={18} />
        </button>
      </div>

      <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
        {navItems.map(({ label, icon: Icon, path }) => (
          <NavLink
            key={path}
            to={path}
            end={path === homePath}
            onClick={() => setMobileOpen(false)}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-[var(--notoo-radius-md)] text-sm font-medium transition-colors duration-150 ${
                isActive ? 'text-white bg-white/15' : 'text-white/65 hover:text-white hover:bg-white/5'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <Icon size={16} className="shrink-0" />
                <span className="flex-1">{label}</span>
                {isActive && <ChevronRight size={14} className="shrink-0 opacity-60" />}
              </>
            )}
          </NavLink>
        ))}
      </nav>
    </div>
  );

  return (
    <div className="flex h-screen overflow-hidden" style={{ backgroundColor: 'var(--notoo-background)' }}>
      <aside className="hidden lg:flex flex-col w-60 shrink-0" style={{ background: 'var(--notoo-sidebar)' }}>
        {sidebar}
      </aside>

      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 bg-black/50 lg:hidden"
              onClick={() => setMobileOpen(false)}
            />
            <motion.aside
              initial={{ x: '-100%' }} animate={{ x: 0 }} exit={{ x: '-100%' }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              className="fixed inset-y-0 left-0 z-50 w-60 max-w-[80vw] flex flex-col lg:hidden shadow-2xl"
              style={{ background: 'var(--notoo-sidebar)' }}
            >
              {sidebar}
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <div
          className="flex items-center justify-between gap-3 px-4 sm:px-6 py-3 border-b shrink-0"
          style={{ backgroundColor: 'var(--notoo-surface)', borderColor: 'var(--notoo-border)' }}
        >
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileOpen(true)}
              className="lg:hidden p-1.5 rounded-[var(--notoo-radius-sm)]"
              style={{ color: 'var(--notoo-text-secondary)' }}
              aria-label="Open menu"
            >
              <Menu size={20} />
            </button>
            <span className="text-sm font-semibold" style={{ fontFamily: 'Space Grotesk, sans-serif', color: 'var(--notoo-text-primary)' }}>
              {title}
            </span>
          </div>
          <HeaderAvatar />
        </div>

        <main className="flex-1 overflow-y-auto p-4 sm:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
