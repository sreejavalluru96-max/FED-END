import React from 'react';
import { useNavigate } from 'react-router-dom';
import { AI_TOOLS } from '../utils/aiTools.js';
import ToolCard from '../components/ToolCard';

const STATS = [
  { value: '50+', label: 'AI Tools Listed' },
  { value: '10+', label: 'Categories' },
  { value: '500K+', label: 'Monthly Users' },
  { value: '4.8★', label: 'Avg Tool Rating' },
];

const FEATURES = [
  { icon: '🔍', title: 'Discover Tools', desc: 'Browse 50+ curated AI tools across text, image, video, code, voice and more.' },
  { icon: '⚖️', title: 'Side-by-Side Compare', desc: 'Compare any two AI tools by accuracy, speed, creativity, pricing and more.' },
  { icon: '📖', title: 'How-to Guides', desc: 'Step-by-step usage guides and real-world use cases for every tool.' },
  { icon: '❤️', title: 'Save Favourites', desc: 'Bookmark your go-to tools — saved in your browser, always accessible.' },
];

export default function HomePage() {
  const navigate = useNavigate();
  const featured = AI_TOOLS.slice(0, 6);

  return (
    <div style={{ paddingTop: 64 }}>
      {/* Hero */}
      <section style={{
        background: 'linear-gradient(135deg, #F7F8FC 0%, #EAE8FF 50%, #E0F9F3 100%)',
        padding: '80px 0 64px',
        textAlign: 'center',
      }}>
        <div className="container">
          <span style={{
            display: 'inline-block', background: '#E8E6FF', color: '#6C63FF',
            borderRadius: 20, fontSize: 12, fontWeight: 600, padding: '4px 14px', marginBottom: 20,
            letterSpacing: '0.05em', textTransform: 'uppercase'
          }}>✦ The Ultimate AI Tool Directory</span>

          <h1 style={{
            fontSize: 'clamp(36px, 5vw, 62px)', fontWeight: 800, lineHeight: 1.1,
            marginBottom: 20, color: '#1A1B2E'
          }}>
            Every AI Tool You Need,<br />
            <span style={{
              background: 'linear-gradient(135deg, #6C63FF, #00D4AA)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent'
            }}>In One Place</span>
          </h1>

          <p style={{ fontSize: 18, color: '#6B7280', maxWidth: 560, margin: '0 auto 36px', lineHeight: 1.6 }}>
            Discover, compare, and start using the best AI tools for writing, coding, design, research, voice and more.
          </p>

          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
            <button className="btn btn-primary" onClick={() => navigate('/tools')} style={{ fontSize: 15, padding: '12px 28px' }}>
              Browse All Tools →
            </button>
            <button className="btn btn-outline" onClick={() => navigate('/compare')} style={{ fontSize: 15, padding: '12px 28px' }}>
              Compare Tools
            </button>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section style={{ background: '#1A1B2E', padding: '32px 0' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: 0 }}>
            {STATS.map((s, i) => (
              <div key={i} style={{
                textAlign: 'center', padding: '20px 16px',
                borderRight: i < STATS.length - 1 ? '1px solid #2D2E47' : 'none'
              }}>
                <div style={{ fontSize: 28, fontWeight: 800, color: '#6C63FF', fontFamily: 'Space Grotesk' }}>{s.value}</div>
                <div style={{ fontSize: 13, color: '#9CA3AF', marginTop: 4 }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section style={{ padding: '72px 0' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <h2 className="section-title">Why Use AIHub?</h2>
            <p className="section-sub">Everything you need to navigate the AI landscape</p>
          </div>
          <div className="grid-2">
            {FEATURES.map((f, i) => (
              <div key={i} style={{
                display: 'flex', gap: 16, padding: '24px',
                background: '#fff', borderRadius: 14, border: '1px solid #E2E4F0'
              }}>
                <div style={{
                  width: 48, height: 48, borderRadius: 12, background: '#E8E6FF',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 22, flexShrink: 0
                }}>{f.icon}</div>
                <div>
                  <h3 style={{ fontWeight: 700, fontSize: 16, marginBottom: 6 }}>{f.title}</h3>
                  <p style={{ fontSize: 13, color: '#6B7280', lineHeight: 1.55 }}>{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Tools */}
      <section style={{ padding: '0 0 72px' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 32 }}>
            <div>
              <h2 className="section-title">Featured Tools</h2>
              <p style={{ color: '#6B7280', fontSize: 14 }}>Top-rated tools across all categories</p>
            </div>
            <button className="btn btn-outline" onClick={() => navigate('/tools')}>See all →</button>
          </div>
          <div className="grid-2">
            {featured.map(tool => <ToolCard key={tool.id} tool={tool} />)}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{
        background: 'linear-gradient(135deg, #6C63FF, #5A52D5)',
        padding: '64px 0', textAlign: 'center'
      }}>
        <div className="container">
          <h2 style={{ fontSize: 32, fontWeight: 800, color: '#fff', marginBottom: 12 }}>
            Ready to find your AI tools?
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: 16, marginBottom: 28 }}>
            Browse 50+ tools, compare side by side, and discover what fits your workflow.
          </p>
          <button
            className="btn"
            onClick={() => navigate('/tools')}
            style={{ background: '#fff', color: '#6C63FF', fontSize: 15, padding: '12px 32px', fontWeight: 700 }}
          >Get Started — It's Free</button>
        </div>
      </section>
    </div>
  );
}