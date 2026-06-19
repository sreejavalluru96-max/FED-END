import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { AI_TOOLS, PRICING_TIERS } from '../utils/aiTools';
import { useFavourites } from '../context/FavouritesContext';
import ScoreBar from '../components/ScoreBar';

const SCORE_LABELS = {
  accuracy: 'Accuracy & Reliability',
  creativity: 'Creativity & Output Quality',
  speed: 'Speed & Responsiveness',
  codeHelp: 'Code Assistance',
  value: 'Value for Money',
};

const SCORE_COLORS = {
  accuracy: '#6C63FF',
  creativity: '#EC4899',
  speed: '#00D4AA',
  codeHelp: '#F59E0B',
  value: '#3B82F6',
};

export default function ToolDetailPage() {
  const { id } = useParams(); // Dynamic route param
  const navigate = useNavigate();
  const { isFav, toggle } = useFavourites();
  const [activeTab, setActiveTab] = useState('overview');

  const tool = AI_TOOLS.find(t => t.id === id);

  if (!tool) {
    return (
      <div style={{ paddingTop: 100, textAlign: 'center', padding: '100px 24px' }}>
        <div style={{ fontSize: 64 }}>🤔</div>
        <h2 style={{ marginTop: 20, marginBottom: 12 }}>Tool not found</h2>
        <p style={{ color: '#6B7280', marginBottom: 24 }}>The tool "{id}" doesn't exist in our directory.</p>
        <button className="btn btn-primary" onClick={() => navigate('/tools')}>Browse All Tools</button>
      </div>
    );
  }

  const tier = PRICING_TIERS[tool.pricingTier];
  const fav = isFav(tool.id);
  const related = AI_TOOLS.filter(t => t.id !== tool.id && t.categories.some(c => tool.categories.includes(c))).slice(0, 3);

  const tabs = ['overview', 'how-to-use', 'use-cases', 'scores'];

  return (
    <div style={{ paddingTop: 80 }}>
      {/* Hero banner */}
      <div style={{
        background: `linear-gradient(135deg, ${tool.color}18 0%, ${tool.color}08 100%)`,
        borderBottom: `1px solid ${tool.color}20`,
        padding: '40px 0'
      }}>
        <div className="container">
          <button onClick={() => navigate(-1)} style={{
            background: 'none', border: 'none', color: '#6B7280',
            fontSize: 13, cursor: 'pointer', marginBottom: 20, display: 'flex', alignItems: 'center', gap: 4
          }}>← Back</button>

          <div style={{ display: 'flex', gap: 24, alignItems: 'flex-start', flexWrap: 'wrap' }}>
            <div style={{
              width: 80, height: 80, borderRadius: 22,
              background: tool.color + '22', border: `2px solid ${tool.color}40`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 40, flexShrink: 0
            }}>{tool.logo}</div>

            <div style={{ flex: 1, minWidth: 220 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap', marginBottom: 6 }}>
                <h1 style={{ fontSize: 28, fontWeight: 800 }}>{tool.name}</h1>
                <span style={{
                  padding: '3px 10px', borderRadius: 20, fontSize: 11, fontWeight: 600,
                  background: tier.bg, color: tier.color
                }}>{tier.label}</span>
              </div>
              <p style={{ color: '#6B7280', fontSize: 14, marginBottom: 4 }}>by {tool.company}</p>
              <p style={{ color: '#374151', fontSize: 15, lineHeight: 1.6, maxWidth: 600 }}>{tool.description}</p>

              <div style={{ display: 'flex', gap: 8, marginTop: 16, flexWrap: 'wrap' }}>
                <a href={tool.url} target="_blank" rel="noopener noreferrer"
                  className="btn btn-primary" style={{ fontSize: 14 }}>
                  Open {tool.name} ↗
                </a>
                <button
                  className={`btn ${fav ? 'btn-outline' : 'btn-ghost'}`}
                  onClick={() => toggle(tool.id)}
                  style={{ fontSize: 14, color: fav ? '#FF4D6D' : undefined, borderColor: fav ? '#FF4D6D' : undefined }}
                >
                  {fav ? '♥ Saved' : '♡ Save'}
                </button>
                <Link to={`/compare?a=${tool.id}`} className="btn btn-ghost" style={{ fontSize: 14 }}>
                  ⚖️ Compare
                </Link>
              </div>
            </div>

            <div style={{
              background: '#fff', border: '1px solid #E2E4F0', borderRadius: 14,
              padding: '16px 24px', minWidth: 160, textAlign: 'center'
            }}>
              <div style={{ fontSize: 32, fontWeight: 800, color: tool.color }}>{tool.rating}</div>
              <div style={{ color: '#FFB020', fontSize: 18, marginBottom: 4 }}>★★★★★</div>
              <div style={{ fontSize: 12, color: '#9CA3AF' }}>{(tool.reviews / 1000).toFixed(0)}k reviews</div>
              <hr style={{ border: 'none', borderTop: '1px solid #F0F1F8', margin: '12px 0' }} />
              <div style={{ fontSize: 12, color: '#6B7280' }}>Starting at</div>
              <div style={{ fontSize: 13, fontWeight: 700, color: '#1A1B2E' }}>{tool.pricing}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ borderBottom: '1px solid #E2E4F0', background: '#fff', position: 'sticky', top: 64, zIndex: 100 }}>
        <div className="container">
          <div style={{ display: 'flex', gap: 0, overflowX: 'auto' }}>
            {tabs.map(tab => (
              <button key={tab} onClick={() => setActiveTab(tab)} style={{
                padding: '16px 20px', border: 'none', background: 'none', cursor: 'pointer',
                fontSize: 14, fontWeight: 600, whiteSpace: 'nowrap',
                color: activeTab === tab ? '#6C63FF' : '#6B7280',
                borderBottom: activeTab === tab ? '2px solid #6C63FF' : '2px solid transparent',
                transition: 'all 0.15s', textTransform: 'capitalize',
              }}>
                {tab.replace('-', ' ')}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Tab content */}
      <div className="container" style={{ padding: '40px 24px 80px' }}>
        {/* OVERVIEW */}
        {activeTab === 'overview' && (
          <div className="fade-in" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 32 }}>
            <div>
              <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 16 }}>✅ Strengths</h2>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10 }}>
                {tool.strengths.map((s, i) => (
                  <li key={i} style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                    <span style={{
                      width: 22, height: 22, background: '#DCFCE7', borderRadius: '50%',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: 12, flexShrink: 0, marginTop: 1
                    }}>✓</span>
                    <span style={{ fontSize: 14, color: '#374151', lineHeight: 1.5 }}>{s}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 16 }}>⚠️ Limitations</h2>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10 }}>
                {tool.weaknesses.map((w, i) => (
                  <li key={i} style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                    <span style={{
                      width: 22, height: 22, background: '#FEE2E2', borderRadius: '50%',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: 12, flexShrink: 0, marginTop: 1, color: '#EF4444'
                    }}>✕</span>
                    <span style={{ fontSize: 14, color: '#374151', lineHeight: 1.5 }}>{w}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div style={{ gridColumn: '1 / -1' }}>
              <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 16 }}>📊 Performance Scores</h2>
              <div style={{ maxWidth: 500 }}>
                {Object.entries(tool.scores).map(([key, val]) => (
                  <ScoreBar key={key} label={SCORE_LABELS[key]} value={val} color={SCORE_COLORS[key]} />
                ))}
              </div>
            </div>
          </div>
        )}

        {/* HOW TO USE */}
        {activeTab === 'how-to-use' && (
          <div className="fade-in" style={{ maxWidth: 680 }}>
            <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 24 }}>How to Use {tool.name}</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {tool.howToUse.map((step, i) => (
                <div key={i} style={{ display: 'flex', gap: 16, padding: '20px', background: '#fff', borderRadius: 12, border: '1px solid #E2E4F0' }}>
                  <div style={{
                    width: 36, height: 36, borderRadius: '50%',
                    background: 'linear-gradient(135deg, #6C63FF, #00D4AA)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: '#fff', fontWeight: 700, fontSize: 15, flexShrink: 0
                  }}>{i + 1}</div>
                  <p style={{ fontSize: 15, color: '#374151', lineHeight: 1.6, margin: 0 }}>{step}</p>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 32 }}>
              <a href={tool.url} target="_blank" rel="noopener noreferrer" className="btn btn-primary" style={{ fontSize: 15 }}>
                Try {tool.name} Now ↗
              </a>
            </div>
          </div>
        )}

        {/* USE CASES */}
        {activeTab === 'use-cases' && (
          <div className="fade-in">
            <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8 }}>Where to Use {tool.name}</h2>
            <p style={{ color: '#6B7280', fontSize: 14, marginBottom: 28 }}>Real-world scenarios where {tool.name} shines</p>
            <div className="grid-2">
              {tool.useCases.map((uc, i) => (
                <div key={i} style={{
                  padding: '20px', background: '#fff', borderRadius: 12,
                  border: '1px solid #E2E4F0', display: 'flex', gap: 14
                }}>
                  <div style={{
                    width: 44, height: 44, borderRadius: 12,
                    background: tool.color + '18', fontSize: 22,
                    display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0
                  }}>{uc.icon}</div>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 4 }}>{uc.label}</div>
                    <div style={{ fontSize: 13, color: '#6B7280', lineHeight: 1.55 }}>{uc.detail}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* SCORES */}
        {activeTab === 'scores' && (
          <div className="fade-in" style={{ maxWidth: 600 }}>
            <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8 }}>Performance Scores</h2>
            <p style={{ color: '#6B7280', fontSize: 14, marginBottom: 28 }}>
              Scored 1–10 across key dimensions based on community ratings and expert review.
            </p>
            <div style={{ background: '#fff', borderRadius: 16, border: '1px solid #E2E4F0', padding: '28px 32px' }}>
              {Object.entries(tool.scores).map(([key, val]) => (
                <ScoreBar key={key} label={SCORE_LABELS[key]} value={val} color={SCORE_COLORS[key]} />
              ))}
              <hr style={{ border: 'none', borderTop: '1px solid #F0F1F8', margin: '16px 0' }} />
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontWeight: 700, color: '#1A1B2E' }}>Overall Rating</span>
                <span style={{ fontSize: 22, fontWeight: 800, color: tool.color }}>{tool.rating} / 10</span>
              </div>
            </div>
          </div>
        )}

        {/* Related tools */}
        {related.length > 0 && (
          <div style={{ marginTop: 56 }}>
            <h2 style={{ fontSize: 18, fontWeight: 700, marginBottom: 20 }}>Related Tools</h2>
            <div className="grid-3">
              {related.map(t => (
                <div key={t.id} className="card" style={{ padding: 16, display: 'flex', gap: 12, alignItems: 'center', cursor: 'pointer' }}
                  onClick={() => navigate(`/tools/${t.id}`)}>
                  <span style={{ fontSize: 28 }}>{t.logo}</span>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 14 }}>{t.name}</div>
                    <div style={{ fontSize: 12, color: '#9CA3AF' }}>{t.category}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}