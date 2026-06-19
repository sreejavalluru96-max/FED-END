import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer style={{
      background: '#1A1B2E', color: '#9CA3AF', marginTop: 'auto',
      padding: '56px 0 32px'
    }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 40, marginBottom: 48 }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
              <span style={{
                width: 32, height: 32, background: 'linear-gradient(135deg, #6C63FF, #00D4AA)',
                borderRadius: 9, display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 15, color: '#fff', fontWeight: 700
              }}>✦</span>
              <span style={{ fontFamily: 'Space Grotesk', fontWeight: 700, fontSize: 18, color: '#fff' }}>
                AI<span style={{ color: '#6C63FF' }}>Hub</span>
              </span>
            </div>
            <p style={{ fontSize: 13, lineHeight: 1.6, maxWidth: 200 }}>
              Discover, compare, and access the best AI tools — all in one place.
            </p>
          </div>

          <div>
            <h4 style={{ color: '#fff', fontSize: 14, fontWeight: 600, marginBottom: 14 }}>Explore</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {[['All Tools', '/tools'], ['Compare', '/compare'], ['Favourites', '/favourites']].map(([l, h]) => (
                <Link key={l} to={h} style={{ fontSize: 13, color: '#9CA3AF', transition: 'color 0.15s' }}
                  onMouseEnter={e => e.target.style.color = '#fff'}
                  onMouseLeave={e => e.target.style.color = '#9CA3AF'}
                >{l}</Link>
              ))}
            </div>
          </div>

          <div>
            <h4 style={{ color: '#fff', fontSize: 14, fontWeight: 600, marginBottom: 14 }}>Categories</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {['Text Generation', 'Image Generation', 'Coding', 'Research', 'Audio & Voice'].map(c => (
                <span key={c} style={{ fontSize: 13, cursor: 'default' }}>{c}</span>
              ))}
            </div>
          </div>

          <div>
            <h4 style={{ color: '#fff', fontSize: 14, fontWeight: 600, marginBottom: 14 }}>Company</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {[['Contact', '/contact'], ['Dashboard', '/dashboard']].map(([l, h]) => (
                <Link key={l} to={h} style={{ fontSize: 13, color: '#9CA3AF', transition: 'color 0.15s' }}
                  onMouseEnter={e => e.target.style.color = '#fff'}
                  onMouseLeave={e => e.target.style.color = '#9CA3AF'}
                >{l}</Link>
              ))}
            </div>
          </div>
        </div>

        <div style={{ borderTop: '1px solid #2D2E47', paddingTop: 24, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
          <p style={{ fontSize: 12 }}>© 2025 AIHub. Built with React. All rights reserved.</p>
          <p style={{ fontSize: 12 }}>Made with ❤️ for AI enthusiasts</p>
        </div>
      </div>
    </footer>
  );
}