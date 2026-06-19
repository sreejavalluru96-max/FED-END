import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function NotFoundPage() {
  const navigate = useNavigate();
  return (
    <div style={{
      minHeight: '80vh', display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '0 24px'
    }}>
      <div style={{ fontSize: 80, marginBottom: 20 }}>🤖</div>
      <h1 style={{ fontSize: 42, fontWeight: 800, marginBottom: 12 }}>404</h1>
      <h2 style={{ fontSize: 22, fontWeight: 700, marginBottom: 10 }}>Page not found</h2>
      <p style={{ color: '#6B7280', marginBottom: 32, maxWidth: 360 }}>
        The page you're looking for doesn't exist. Maybe it was removed, or you typed the wrong URL.
      </p>
      <div style={{ display: 'flex', gap: 12 }}>
        <button className="btn btn-primary" onClick={() => navigate('/')}>Go Home</button>
        <button className="btn btn-outline" onClick={() => navigate('/tools')}>Browse Tools</button>
      </div>
    </div>
  );
}