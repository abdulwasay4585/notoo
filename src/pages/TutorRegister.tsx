// src/pages/TutorRegister.tsx
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { GraduationCap, Mail, Lock, User, BookOpen, Loader2, AlertCircle, Eye, EyeOff } from 'lucide-react';
import { registerTutor } from '../api';
import { useAuth } from '../context/AuthContext';

export default function TutorRegister() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: '', email: '', password: '', bio: '', subjects: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.username || !form.email || !form.password) { setError('Name, email, and password are required'); return; }
    setLoading(true); setError('');
    try {
      const data = await registerTutor(form);
      localStorage.setItem('notoo_token', data.token);
      localStorage.setItem('notoo_user', JSON.stringify(data.user));
      window.dispatchEvent(new Event('notoo_auth_change'));
      navigate('/tutor', { replace: true });
    } catch (err: any) {
      setError(err.message || 'Registration failed');
    } finally { setLoading(false); }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center px-4 py-24"
      style={{
        background: 'radial-gradient(circle at top right, color-mix(in srgb, var(--notoo-primary) 8%, transparent), transparent 400px), var(--notoo-background)',
      }}
    >
      <div className="absolute top-8 left-8">
        <Link to="/" className="flex items-center gap-2 text-2xl font-bold tracking-tighter" style={{ fontFamily: 'Space Grotesk, sans-serif', color: 'var(--notoo-primary)' }}>
          <img src="/logo.png" alt="NOTOO Logo" className="w-8 h-8 object-contain" />
          NOTOO
        </Link>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md p-8 rounded-3xl border shadow-xl relative overflow-hidden"
        style={{ backgroundColor: 'var(--notoo-surface)', borderColor: 'var(--notoo-border)' }}
      >
        <div className="absolute top-0 left-0 w-full h-1" style={{ background: 'var(--notoo-primary)' }} />
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold mb-2" style={{ fontFamily: 'Space Grotesk, sans-serif', color: 'var(--notoo-text-primary)' }}>
            Become a Tutor
          </h1>
          <p className="text-sm" style={{ color: 'var(--notoo-text-secondary)' }}>Create your tutor account on NOTOO</p>
        </div>

        <div>
          {error && (
            <div className="notoo-alert-error mb-5">
              <AlertCircle size={14} /> {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {[
              { key: 'username', label: 'Full Name', icon: User, type: 'text', placeholder: 'Your full name' },
              { key: 'email', label: 'Email', icon: Mail, type: 'email', placeholder: 'you@example.com' },
              { key: 'password', label: 'Password', icon: Lock, type: 'password', placeholder: '••••••••' },
              { key: 'subjects', label: 'Subjects You Teach', icon: BookOpen, type: 'text', placeholder: 'e.g. Physics, Math, Chemistry' },
            ].map(f => (
              <div key={f.key}>
                <label className="notoo-label">{f.label}</label>
                <div className="relative">
                  <f.icon size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2" style={{ color: 'var(--notoo-text-secondary)' }} />
                  <input aria-label={f.label} 
                    type={f.key === 'password' && showPassword ? 'text' : f.type} 
                    value={(form as any)[f.key]} 
                    onChange={e => setForm(d => ({ ...d, [f.key]: e.target.value }))}
                    placeholder={f.placeholder}
                    className={`notoo-input pl-10 ${f.key === 'password' ? 'pr-10' : ''}`}
                  />
                  {f.key === 'password' && (
                    <button 
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 focus:outline-none"
                      style={{ color: 'var(--notoo-text-secondary)' }}
                    >
                      {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                    </button>
                  )}
                </div>
              </div>
            ))}
            <div>
              <label className="notoo-label">Short Bio (optional)</label>
              <textarea aria-label="Short Bio (optional)" rows={2} value={form.bio} onChange={e => setForm(d => ({ ...d, bio: e.target.value }))}
                placeholder="Tell students about yourself..."
                className="notoo-input resize-none" />
            </div>

            <button type="submit" disabled={loading}
              className="notoo-btn notoo-btn-primary w-full mt-2">
              {loading ? <Loader2 size={16} className="animate-spin" /> : <GraduationCap size={16} />}
              Create Tutor Account
            </button>
          </form>

          <p className="mt-6 text-center text-sm" style={{ color: 'var(--notoo-text-secondary)' }}>
            Already have an account?{' '}
            <Link to="/signin" className="font-semibold" style={{ color: 'var(--notoo-primary)' }}>Sign in</Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
