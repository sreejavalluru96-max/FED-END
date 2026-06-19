import React from 'react';

// Dumb/Presenter component — pure display, no state
export default function ScoreBar({ label, value, max = 10, color = '#6C63FF' }) {
  const pct = Math.round((value / max) * 100);

  return (
    <div style={{ marginBottom: 12 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5 }}>
        <span style={{ fontSize: 13, color: '#6B7280', fontWeight: 500 }}>{label}</span>
        <span style={{ fontSize: 13, fontWeight: 700, color }}>{value}/{max}</span>
      </div>
      <div style={{
        background: '#F0F1F8', borderRadius: 10, height: 8, overflow: 'hidden'
      }}>
        <div style={{
          width: `${pct}%`, height: '100%', borderRadius: 10,
          background: `linear-gradient(90deg, ${color}, ${color}99)`,
          transition: 'width 0.6s cubic-bezier(0.4,0,0.2,1)'
        }} />
      </div>
    </div>
  );
}