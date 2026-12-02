import React from 'react';
import { useAuth } from '../context/AuthContext';
import { User, Mail, Phone, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';

export default function Profile() {
  const { user } = useAuth();

  if (!user) return null;

  const getRoleBadge = (role: string) => {
    switch(role) {
      case 'admin': return { label: 'Administrator', color: 'var(--notoo-danger)' };
      case 'tutor': return { label: 'Tutor / Instructor', color: 'var(--notoo-primary-light)' };
      case 'intern': return { label: 'Intern', color: 'var(--notoo-warning)' };
      default: return { label: 'Student', color: 'var(--notoo-success)' };
    }
  };

  const badge = getRoleBadge(user.role);

  return (
    <div className="max-w-2xl mx-auto py-12 px-4">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-3xl border overflow-hidden shadow-sm"
        style={{ backgroundColor: 'var(--notoo-surface)', borderColor: 'var(--notoo-border)' }}
      >
        <div className="h-32 w-full relative" style={{ background: 'var(--notoo-primary)' }}>
          {/* Header background */}
        </div>
        
        <div className="px-8 pb-8">
          <div className="flex justify-between items-end -mt-12 mb-6 relative z-10">
            <div 
              className="w-24 h-24 rounded-full border-4 flex items-center justify-center text-4xl font-bold uppercase shadow-lg"
              style={{ 
                backgroundColor: 'var(--notoo-surface-alt)', 
                borderColor: 'var(--notoo-surface)',
                color: 'var(--notoo-primary)'
              }}
            >
              {(user.first_name?.[0] || user.email?.[0] || '?').toUpperCase()}
            </div>
            <span 
              className="px-3 py-1 rounded-full text-xs font-bold text-white shadow-sm"
              style={{ backgroundColor: badge.color }}
            >
              {badge.label}
            </span>
          </div>

          <div className="space-y-6">
            <div>
              <h1 className="text-2xl font-bold mb-1" style={{ fontFamily: 'Space Grotesk, sans-serif', color: 'var(--notoo-text-primary)' }}>
                {user.first_name && user.last_name ? `${user.first_name} ${user.last_name}` : (user.username || user.email)}
              </h1>
              <p className="text-sm font-medium" style={{ color: 'var(--notoo-text-secondary)' }}>
                Manage your personal information and account details.
              </p>
            </div>

            <div className="grid gap-4">
              <div className="flex items-center gap-4 p-4 rounded-2xl border" style={{ borderColor: 'var(--notoo-border)', backgroundColor: 'var(--notoo-surface-alt)' }}>
                <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: 'color-mix(in srgb, var(--notoo-primary) 8%, transparent)', color: 'var(--notoo-primary)' }}>
                  <User size={20} />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider mb-0.5" style={{ color: 'var(--notoo-text-secondary)' }}>Full Name</p>
                  <p className="font-semibold text-sm" style={{ color: 'var(--notoo-text-primary)' }}>
                    {user.first_name ? `${user.first_name} ${user.last_name}` : 'Not provided'}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 rounded-2xl border" style={{ borderColor: 'var(--notoo-border)', backgroundColor: 'var(--notoo-surface-alt)' }}>
                <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: 'color-mix(in srgb, var(--notoo-primary-light) 8%, transparent)', color: 'var(--notoo-primary-light)' }}>
                  <Mail size={20} />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider mb-0.5" style={{ color: 'var(--notoo-text-secondary)' }}>Email Address</p>
                  <p className="font-semibold text-sm" style={{ color: 'var(--notoo-text-primary)' }}>{user.email}</p>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 rounded-2xl border" style={{ borderColor: 'var(--notoo-border)', backgroundColor: 'var(--notoo-surface-alt)' }}>
                <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: 'color-mix(in srgb, var(--notoo-success) 8%, transparent)', color: 'var(--notoo-success)' }}>
                  <Phone size={20} />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider mb-0.5" style={{ color: 'var(--notoo-text-secondary)' }}>Phone Number</p>
                  <p className="font-semibold text-sm" style={{ color: 'var(--notoo-text-primary)' }}>{user.phone_number || 'Not provided'}</p>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 rounded-2xl border" style={{ borderColor: 'var(--notoo-border)', backgroundColor: 'var(--notoo-surface-alt)' }}>
                <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: 'color-mix(in srgb, var(--notoo-warning) 8%, transparent)', color: 'var(--notoo-warning)' }}>
                  <ShieldCheck size={20} />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider mb-0.5" style={{ color: 'var(--notoo-text-secondary)' }}>Account Role</p>
                  <p className="font-semibold text-sm" style={{ color: 'var(--notoo-text-primary)' }}>{badge.label}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
