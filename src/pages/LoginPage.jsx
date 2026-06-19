import React, { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

// Controlled component with form validation + Context API login
export default function LoginPage() {
  const { login, isLoading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/dashboard';

  const [mode, setMode] = useState('login'); // 'login' | 'signup'
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState('');

  const validate = () => {
    const errs = {};
    if (mode === 'signup' && !name.trim()) errs.name = 'Name is required';
    if (!email.trim()) errs.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errs.email = 'Enter a valid email';
    if (!password) errs.password = 'Password is required';
    else if (password.length < 6) errs.password = 'Minimum 6 characters';
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setApiError('');
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setErrors({});
    try {
      await login(email, password);
      navigate(from, { replace: true });
    } catch {
      setApiError('Invalid credentials. Please try again.');
    }
  };

  return (
    <div style={{
      minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
      background: 'linear-gradient(135deg, #F7F8FC 0%, #EAE8FF 50%, #E0F9F3 100%)',
      padding: '24px'
    }}>
      <div style={{ width: '100%', maxWidth: 420 }}>
        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, textDecoration: 'none' }}>
            <span style={{
              width: 40, height: 40, background: 'linear-gradient(135deg, #6C63FF, #00D4AA)',
              borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 20, color: '#fff', fontWeight: 700
            }}>✦</span>
            <span style={{ fontFamily: 'Space Grotesk', fontWeight: 800, fontSize: 22, color: '#1A1B2E' }}>
              AI<span style={{ color: '#6C63FF' }}>Hub</span>
            </span>
          </Link>
        </div>

        <div style={{ background: '#fff', borderRadius: 20, padding: '36px', border: '1px solid #E2E4F0', boxShadow: '0 8px 32px rgba(108,99,255,0.10)' }}>
          {/* Tabs */}
          <div style={{ display: 'flex', background: '#F7F8FC', borderRadius: 10, padding: 4, marginBottom: 28 }}>
            {['login', 'signup'].map(m => (
              <button key={m} onClick={() => { setMode(m); setErrors({}); setApiError(''); }}
                style={{
                  flex: 1, padding: '9px', border: 'none', borderRadius: 8, cursor: 'pointer',
                  fontSize: 14, fontWeight: 600, textTransform: 'capitalize', transition: 'all 0.2s',
                  background: mode === m ? '#fff' : 'transparent',
                  color: mode === m ? '#6C63FF' : '#6B7280',
                  boxShadow: mode === m ? '0 1px 6px rgba(108,99,255,0.12)' : 'none'
                }}>{m === 'login' ? 'Sign In' : 'Sign Up'}</button>
            ))}
          </div>

          <h2 style={{ fontSize: 22, fontWeight: 700, marginBottom: 6, textAlign: 'center' }}>
            {mode === 'login' ? 'Welcome back' : 'Create your account'}
          </h2>
          <p style={{ fontSize: 13, color: '#9CA3AF', textAlign: 'center', marginBottom: 24 }}>
            {mode === 'login' ? 'Sign in to access your dashboard' : 'Join AIHub for free today'}
          </p>

          {apiError && (
            <div style={{ background: '#FEF2F2', border: '1px solid #FCA5A5', borderRadius: 8, padding: '10px 14px', marginBottom: 16, color: '#DC2626', fontSize: 13 }}>
              {apiError}
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate>
            {mode === 'signup' && (
              <div className="form-group">
                <label>Full Name</label>
                <input className={`form-control${errors.name ? ' error' : ''}`}
                  value={name} onChange={e => setName(e.target.value)} placeholder="Your name" />
                {errors.name && <p className="error-msg">{errors.name}</p>}
              </div>
            )}

            <div className="form-group">
              <label>Email Address</label>
              <input type="email" className={`form-control${errors.email ? ' error' : ''}`}
                value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" />
              {errors.email && <p className="error-msg">{errors.email}</p>}
            </div>

            <div className="form-group">
              <label>Password</label>
              <input type="password" className={`form-control${errors.password ? ' error' : ''}`}
                value={password} onChange={e => setPassword(e.target.value)} placeholder="••••••••" />
              {errors.password && <p className="error-msg">{errors.password}</p>}
            </div>

            <button type="submit" className="btn btn-primary" disabled={isLoading}
              style={{ width: '100%', justifyContent: 'center', height: 46, fontSize: 15, marginTop: 8 }}>
              {isLoading ? 'Please wait...' : mode === 'login' ? 'Sign In →' : 'Create Account →'}
            </button>
          </form>

          <p style={{ textAlign: 'center', fontSize: 12, color: '#9CA3AF', marginTop: 20 }}>
            {mode === 'login' ? "Don't have an account? " : 'Already have an account? '}
            <button onClick={() => setMode(mode === 'login' ? 'signup' : 'login')}
              style={{ background: 'none', border: 'none', color: '#6C63FF', fontWeight: 600, cursor: 'pointer', fontSize: 12 }}>
              {mode === 'login' ? 'Sign up free' : 'Sign in'}
            </button>
          </p>
        </div>

        <p style={{ textAlign: 'center', fontSize: 11, color: '#9CA3AF', marginTop: 16 }}>
          Demo app — no real auth. Any email + password (6+ chars) works.
        </p>
      </div>
    </div>
  );
}