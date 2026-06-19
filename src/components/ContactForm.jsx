import React, { useState, useRef } from 'react';

// Demonstrates: controlled (useState) + uncontrolled (useRef) + form validation
export default function ContactForm() {
  // Controlled inputs
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [category, setCategory] = useState('');
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  // Uncontrolled input via useRef (file upload — we don't need to re-render on every change)
  const fileRef = useRef(null);
  const messageRef = useRef(null);

  const validate = () => {
    const errs = {};
    if (!name.trim()) errs.name = 'Name is required';
    if (!email.trim()) errs.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errs.email = 'Enter a valid email';
    if (!category) errs.category = 'Please select a category';
    if (!messageRef.current?.value?.trim()) errs.message = 'Message is required';
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setErrors({});
    setLoading(true);
    await new Promise(r => setTimeout(r, 1000));
    setLoading(false);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div style={{ textAlign: 'center', padding: '40px 24px' }}>
        <div style={{ fontSize: 52, marginBottom: 16 }}>✅</div>
        <h3 style={{ fontWeight: 700, marginBottom: 8 }}>Message sent!</h3>
        <p style={{ color: '#6B7280', marginBottom: 20 }}>We'll get back to you within 24 hours.</p>
        <button className="btn btn-outline" onClick={() => { setSubmitted(false); setName(''); setEmail(''); setCategory(''); }}>
          Send another
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      {/* Controlled input */}
      <div className="form-group">
        <label>Full Name</label>
        <input
          className={`form-control${errors.name ? ' error' : ''}`}
          value={name}
          onChange={e => setName(e.target.value)}
          placeholder="Your name"
        />
        {errors.name && <p className="error-msg">{errors.name}</p>}
      </div>

      {/* Controlled input */}
      <div className="form-group">
        <label>Email Address</label>
        <input
          type="email"
          className={`form-control${errors.email ? ' error' : ''}`}
          value={email}
          onChange={e => setEmail(e.target.value)}
          placeholder="you@example.com"
        />
        {errors.email && <p className="error-msg">{errors.email}</p>}
      </div>

      {/* Controlled select */}
      <div className="form-group">
        <label>Category</label>
        <select
          className={`form-control${errors.category ? ' error' : ''}`}
          value={category}
          onChange={e => setCategory(e.target.value)}
        >
          <option value="">Select a topic</option>
          <option value="suggest">Suggest a tool</option>
          <option value="bug">Report an issue</option>
          <option value="collab">Collaboration</option>
          <option value="other">Other</option>
        </select>
        {errors.category && <p className="error-msg">{errors.category}</p>}
      </div>

      {/* Uncontrolled textarea via ref */}
      <div className="form-group">
        <label>Message <span style={{ fontSize: 11, color: '#9CA3AF', fontWeight: 400 }}>(uncontrolled via useRef)</span></label>
        <textarea
          ref={messageRef}
          className={`form-control${errors.message ? ' error' : ''}`}
          rows={4}
          placeholder="Tell us more..."
          style={{ resize: 'vertical' }}
        />
        {errors.message && <p className="error-msg">{errors.message}</p>}
      </div>

      {/* Uncontrolled file input via ref */}
      <div className="form-group">
        <label>Attachment <span style={{ fontSize: 11, color: '#9CA3AF', fontWeight: 400 }}>(optional · uncontrolled useRef)</span></label>
        <input
          type="file"
          ref={fileRef}
          className="form-control"
          accept=".pdf,.png,.jpg"
          style={{ padding: '7px 14px' }}
        />
      </div>

      <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }} disabled={loading}>
        {loading ? 'Sending...' : 'Send Message →'}
      </button>
    </form>
  );
}