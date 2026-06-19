import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { AI_TOOLS, PRICING_TIERS } from '../utils/aiTools';
import ScoreBar from '../components/ScoreBar';

const SCORE_LABELS = {
  accuracy: 'Accuracy',
  creativity: 'Creativity',
  speed: 'Speed',
  codeHelp: 'Code Help',
  value: 'Value for Money',
};

function ToolPicker({ label, value, onChange, excludeId }) {
  return (
    <div>
      <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: '#6B7280', marginBottom: 6 }}>{label}</label>
      <select
        className="form-control"
        value={value}
        onChange={e => onChange(e.target.value)}
        style={{ fontWeight: 600 }}
      >
        <option value="">-- Select a tool --</option>
        {AI_TOOLS.filter(t => t.id !== excludeId).map(t => (
          <option key={t.id} value={t.id}>{t.logo} {t.name}</option>
        ))}
      </select>
    </div>
  );
}

function WinnerBadge() {
  return (
    <span style={{
      display: 'inline-block', background: '#FFB020', color: '#fff',
      borderRadius: 20, fontSize: 10, fontWeight: 700, padding: '2px 8px', marginLeft: 6
    }}>BETTER</span>
  );
}

export default function ComparePage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [toolAId, setToolAId] = useState(searchParams.get('a') || 'chatgpt');
  const [toolBId, setToolBId] = useState(searchParams.get('b') || 'claude');

  // Nested route: update URL when selections change
  useEffect(() => {
    if (toolAId && toolBId) {
      navigate(`/compare?a=${toolAId}&b=${toolBId}`, { replace: true });
    }
  }, [toolAId, toolBId, navigate]);

  const toolA = AI_TOOLS.find(t => t.id === toolAId);
  const toolB = AI_TOOLS.find(t => t.id === toolBId);

  const swap = () => { setToolAId(toolBId); setToolBId(toolAId); };

  const scoreDiff = (key) => {
    if (!toolA || !toolB) return null;
    const diff = toolA.scores[key] - toolB.scores[key];
    return diff;
  };

  const overallA = toolA ? (Object.values(toolA.scores).reduce((a, b) => a + b, 0) / 5).toFixed(1) : null;
  const overallB = toolB ? (Object.values(toolB.scores).reduce((a, b) => a + b, 0) / 5).toFixed(1) : null;

  return (
    <div className="page" style={{ paddingTop: 100 }}>
      <div className="container">
        <h1 className="section-title">Compare AI Tools</h1>
        <p className="section-sub">Select two tools to see a detailed side-by-side comparison</p>

        {/* Pickers */}
        <div style={{
          display: 'grid', gridTemplateColumns: '1fr auto 1fr', gap: 16,
          alignItems: 'end', marginBottom: 40, maxWidth: 700
        }}>
          <ToolPicker label="Tool A" value={toolAId} onChange={setToolAId} excludeId={toolBId} />
          <button onClick={swap} className="btn btn-ghost" style={{ marginBottom: 1, padding: '10px 16px', fontSize: 18 }}>⇄</button>
          <ToolPicker label="Tool B" value={toolBId} onChange={setToolBId} excludeId={toolAId} />
        </div>

        {toolA && toolB ? (
          <div className="fade-in">
            {/* Hero comparison */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr auto 1fr', gap: 0, marginBottom: 32 }}>
              {/* Tool A */}
              <div style={{
                background: '#fff', border: '1px solid #E2E4F0', borderRadius: '16px 0 0 16px',
                padding: '28px', textAlign: 'center'
              }}>
                <div style={{ fontSize: 52 }}>{toolA.logo}</div>
                <h2 style={{ fontSize: 22, fontWeight: 800, marginBottom: 4 }}>{toolA.name}</h2>
                <p style={{ fontSize: 13, color: '#6B7280', marginBottom: 12 }}>by {toolA.company}</p>
                <span style={{
                  display: 'inline-block', padding: '4px 12px', borderRadius: 20,
                  fontSize: 12, fontWeight: 600,
                  background: PRICING_TIERS[toolA.pricingTier].bg,
                  color: PRICING_TIERS[toolA.pricingTier].color
                }}>{toolA.pricing}</span>
                <div style={{ marginTop: 16, fontSize: 36, fontWeight: 800, color: parseFloat(overallA) >= parseFloat(overallB) ? '#6C63FF' : '#9CA3AF' }}>
                  {overallA}
                </div>
                <div style={{ fontSize: 12, color: '#9CA3AF' }}>avg score</div>
                {parseFloat(overallA) >= parseFloat(overallB) && (
                  <div style={{ marginTop: 8, background: '#E8E6FF', color: '#6C63FF', borderRadius: 20, fontSize: 12, fontWeight: 700, padding: '4px 14px', display: 'inline-block' }}>
                    🏆 Overall Winner
                  </div>
                )}
              </div>

              {/* VS */}
              <div style={{
                background: 'linear-gradient(180deg, #6C63FF, #00D4AA)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                width: 56, color: '#fff', fontFamily: 'Space Grotesk', fontWeight: 800, fontSize: 18,
                writingMode: 'vertical-rl'
              }}>VS</div>

              {/* Tool B */}
              <div style={{
                background: '#fff', border: '1px solid #E2E4F0', borderRadius: '0 16px 16px 0',
                padding: '28px', textAlign: 'center'
              }}>
                <div style={{ fontSize: 52 }}>{toolB.logo}</div>
                <h2 style={{ fontSize: 22, fontWeight: 800, marginBottom: 4 }}>{toolB.name}</h2>
                <p style={{ fontSize: 13, color: '#6B7280', marginBottom: 12 }}>by {toolB.company}</p>
                <span style={{
                  display: 'inline-block', padding: '4px 12px', borderRadius: 20,
                  fontSize: 12, fontWeight: 600,
                  background: PRICING_TIERS[toolB.pricingTier].bg,
                  color: PRICING_TIERS[toolB.pricingTier].color
                }}>{toolB.pricing}</span>
                <div style={{ marginTop: 16, fontSize: 36, fontWeight: 800, color: parseFloat(overallB) > parseFloat(overallA) ? '#6C63FF' : '#9CA3AF' }}>
                  {overallB}
                </div>
                <div style={{ fontSize: 12, color: '#9CA3AF' }}>avg score</div>
                {parseFloat(overallB) > parseFloat(overallA) && (
                  <div style={{ marginTop: 8, background: '#E8E6FF', color: '#6C63FF', borderRadius: 20, fontSize: 12, fontWeight: 700, padding: '4px 14px', display: 'inline-block' }}>
                    🏆 Overall Winner
                  </div>
                )}
              </div>
            </div>

            {/* Score comparison */}
            <div style={{ background: '#fff', borderRadius: 16, border: '1px solid #E2E4F0', padding: '28px', marginBottom: 24 }}>
              <h3 style={{ fontWeight: 700, fontSize: 18, marginBottom: 24 }}>Score Breakdown</h3>
              {Object.keys(SCORE_LABELS).map(key => {
                const diff = scoreDiff(key);
                const aWins = diff > 0;
                const bWins = diff < 0;
                return (
                  <div key={key} style={{ marginBottom: 20 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                      <span style={{ fontWeight: 600, fontSize: 14, display: 'flex', alignItems: 'center' }}>
                        {toolA.name} {aWins && <WinnerBadge />}
                      </span>
                      <span style={{ fontSize: 13, color: '#6B7280', fontWeight: 600 }}>{SCORE_LABELS[key]}</span>
                      <span style={{ fontWeight: 600, fontSize: 14, display: 'flex', alignItems: 'center' }}>
                        {bWins && <WinnerBadge />} {toolB.name}
                      </span>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 40px 1fr', gap: 8, alignItems: 'center' }}>
                      <div style={{ background: '#F0F1F8', borderRadius: 10, height: 10, overflow: 'hidden', direction: 'rtl' }}>
                        <div style={{
                          width: `${(toolA.scores[key] / 10) * 100}%`, height: '100%',
                          background: aWins ? '#6C63FF' : '#C4C6D0', borderRadius: 10, transition: 'width 0.5s'
                        }} />
                      </div>
                      <div style={{ textAlign: 'center', fontSize: 11, color: '#9CA3AF', fontWeight: 600 }}>
                        {toolA.scores[key]}–{toolB.scores[key]}
                      </div>
                      <div style={{ background: '#F0F1F8', borderRadius: 10, height: 10, overflow: 'hidden' }}>
                        <div style={{
                          width: `${(toolB.scores[key] / 10) * 100}%`, height: '100%',
                          background: bWins ? '#00D4AA' : '#C4C6D0', borderRadius: 10, transition: 'width 0.5s'
                        }} />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Strengths comparison */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 24 }}>
              {[toolA, toolB].map((tool, idx) => (
                <div key={tool.id} style={{ background: '#fff', borderRadius: 16, border: '1px solid #E2E4F0', padding: '24px' }}>
                  <h3 style={{ fontWeight: 700, fontSize: 16, marginBottom: 16 }}>
                    {tool.logo} {tool.name} — Strengths
                  </h3>
                  <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 8 }}>
                    {tool.strengths.map((s, i) => (
                      <li key={i} style={{ display: 'flex', gap: 8, fontSize: 13, color: '#374151' }}>
                        <span style={{ color: '#22C55E', fontWeight: 700, flexShrink: 0 }}>✓</span> {s}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Verdict */}
            <div style={{
              background: 'linear-gradient(135deg, #E8E6FF, #E0F9F3)',
              borderRadius: 16, padding: '28px', border: '1px solid #D4D0FF'
            }}>
              <h3 style={{ fontWeight: 700, fontSize: 18, marginBottom: 12 }}>🎯 Verdict</h3>
              <p style={{ fontSize: 14, color: '#374151', lineHeight: 1.7 }}>
                <strong>{parseFloat(overallA) >= parseFloat(overallB) ? toolA.name : toolB.name}</strong> edges ahead overall
                with a score of <strong>{Math.max(parseFloat(overallA), parseFloat(overallB))}</strong>/10.{' '}
                <strong>{toolA.name}</strong> is best for{' '}
                {toolA.categories.slice(0, 2).join(' and ')}, while{' '}
                <strong>{toolB.name}</strong> excels at {toolB.categories.slice(0, 2).join(' and ')}.
                Your best choice depends on your specific workflow — consider trying both free tiers first.
              </p>
              <div style={{ display: 'flex', gap: 12, marginTop: 16, flexWrap: 'wrap' }}>
                <a href={toolA.url} target="_blank" rel="noopener noreferrer" className="btn btn-primary" style={{ fontSize: 13 }}>
                  Try {toolA.name} ↗
                </a>
                <a href={toolB.url} target="_blank" rel="noopener noreferrer" className="btn btn-outline" style={{ fontSize: 13 }}>
                  Try {toolB.name} ↗
                </a>
              </div>
            </div>
          </div>
        ) : (
          <div style={{ textAlign: 'center', padding: '60px 0', color: '#9CA3AF' }}>
            <div style={{ fontSize: 52, marginBottom: 16 }}>⚖️</div>
            <p>Select two tools above to start comparing</p>
          </div>
        )}
      </div>
    </div>
  );
}