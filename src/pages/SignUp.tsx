import React, { useState } from 'react';
import { useNavigate, Navigate, Link, useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Eye, EyeOff, Lock, User, AlertCircle, Mail, Phone } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { getPostAuthRedirect } from '../lib/roles';

export default function SignUp() {
  const { user, register } = useAuth();
  const navigate = useNavigate();
  const next = useSearchParams()[0].get('next');
  
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    phoneNumber: '',
    email: '',
    password: '',
    confirmPassword: '',
    termsAccepted: false
  });
  
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  if (user) return <Navigate to={getPostAuthRedirect(user.role, next)} replace />;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match");
      return;
    }
    
    if (!formData.termsAccepted) {
      setError("You must accept the terms and conditions");
      return;
    }

    setLoading(true);
    try {
      const loggedUser = await register({
        first_name: formData.firstName,
        last_name: formData.lastName,
        phone_number: formData.phoneNumber,
        email: formData.email,
        password: formData.password,
        terms_accepted: formData.termsAccepted
      });
      navigate(getPostAuthRedirect(loggedUser.role, next), { replace: true });
    } catch (err: any) {
      setError(err.message ?? `Sign up failed. Please try again.`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center px-4 py-12"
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
        className="w-full max-w-xl p-8 rounded-3xl border shadow-xl relative overflow-hidden my-8"
        style={{ backgroundColor: 'var(--notoo-surface)', borderColor: 'var(--notoo-border)' }}
      >
        <div className="absolute top-0 left-0 w-full h-1" style={{ background: 'var(--notoo-primary)' }} />
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold mb-2" style={{ fontFamily: 'Space Grotesk, sans-serif', color: 'var(--notoo-text-primary)' }}>
            Create an account
          </h2>
          <p className="text-sm" style={{ color: 'var(--notoo-text-secondary)' }}>
            Join NOTOO and start learning today
          </p>
        </div>

        <AnimatePresence>
          {error && (
            <motion.div
              initial={{ opacity: 0, height: 0, marginBottom: 0 }}
              animate={{ opacity: 1, height: 'auto', marginBottom: 20 }}
              exit={{ opacity: 0, height: 0, marginBottom: 0 }}
              className="notoo-alert-error"
            >
              <AlertCircle size={16} />
              {error}
            </motion.div>
          )}
        </AnimatePresence>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="notoo-label">
                First Name
              </label>
              <div className="relative">
                <User size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2" style={{ color: 'var(--notoo-text-secondary)' }} />
                <input aria-label="First Name"
                  type="text"
                  name="firstName"
                  required
                  value={formData.firstName}
                  onChange={handleChange}
                  placeholder="First name"
                  className="notoo-input pl-10 pr-4"
                />
              </div>
            </div>
            <div>
              <label className="notoo-label">
                Last Name
              </label>
              <div className="relative">
                <User size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2" style={{ color: 'var(--notoo-text-secondary)' }} />
                <input aria-label="Last Name"
                  type="text"
                  name="lastName"
                  required
                  value={formData.lastName}
                  onChange={handleChange}
                  placeholder="Last name"
                  className="notoo-input pl-10 pr-4"
                />
              </div>
            </div>
          </div>

          <div>
            <label className="notoo-label">
              Email Address
            </label>
            <div className="relative">
              <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2" style={{ color: 'var(--notoo-text-secondary)' }} />
              <input aria-label="Email Address"
                type="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                className="notoo-input pl-10 pr-4"
              />
            </div>
          </div>

          <div>
            <label className="notoo-label">
              Phone Number
            </label>
            <div className="relative">
              <Phone size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2" style={{ color: 'var(--notoo-text-secondary)' }} />
              <input aria-label="Phone Number"
                type="tel"
                name="phoneNumber"
                required
                value={formData.phoneNumber}
                onChange={handleChange}
                placeholder="Enter your phone number"
                className="notoo-input pl-10 pr-4"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="notoo-label">
                Password
              </label>
              <div className="relative">
                <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2" style={{ color: 'var(--notoo-text-secondary)' }} />
                <input aria-label="Password"
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  required
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Password"
                  className="notoo-input pl-10 pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 transition-colors hover:text-[var(--notoo-text-primary)]"
                  style={{ color: 'var(--notoo-text-secondary)' }}
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <div>
              <label className="notoo-label">
                Confirm Password
              </label>
              <div className="relative">
                <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2" style={{ color: 'var(--notoo-text-secondary)' }} />
                <input aria-label="Confirm Password"
                  type={showConfirmPassword ? 'text' : 'password'}
                  name="confirmPassword"
                  required
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="Confirm Password"
                  className="notoo-input pl-10 pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 transition-colors hover:text-[var(--notoo-text-primary)]"
                  style={{ color: 'var(--notoo-text-secondary)' }}
                >
                  {showConfirmPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>
          </div>

          <div className="pt-2">
            <label className="flex items-start gap-3 cursor-pointer">
              <div className="relative flex items-center justify-center mt-0.5">
                <input
                  type="checkbox"
                  name="termsAccepted"
                  checked={formData.termsAccepted}
                  onChange={handleChange}
                  className="peer appearance-none w-5 h-5 border-2 rounded-md transition-all cursor-pointer"
                  style={{ borderColor: 'var(--notoo-primary)' }}
                />
                <div className="absolute inset-0 rounded-md scale-0 peer-checked:scale-100 transition-transform pointer-events-none flex items-center justify-center" style={{ backgroundColor: 'var(--notoo-primary)' }}>
                  <svg className="w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
              </div>
              <span className="text-sm select-none" style={{ color: 'var(--notoo-text-secondary)' }}>
                I accept the <a href="/terms" className="font-semibold hover:underline" style={{ color: 'var(--notoo-primary)' }} target="_blank">terms and conditions</a> and <a href="/privacy" className="font-semibold hover:underline" style={{ color: 'var(--notoo-primary)' }} target="_blank">privacy policy</a>.
              </span>
            </label>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="notoo-btn notoo-btn-primary w-full mt-6 hover:scale-[1.02] disabled:hover:scale-100 relative overflow-hidden"
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Creating account...
              </span>
            ) : (
              'Sign Up'
            )}
          </button>
        </form>

        <p className="mt-6 text-center text-sm" style={{ color: 'var(--notoo-text-secondary)' }}>
          Already have an account?{' '}
          <Link to={next ? `/signin?next=${encodeURIComponent(next)}` : '/signin'} className="font-semibold transition-colors hover:underline" style={{ color: 'var(--notoo-primary)' }}>
            Sign in
          </Link>
        </p>
      </motion.div>
    </div>
  );
}
