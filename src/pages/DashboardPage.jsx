import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useFavourites } from '../context/FavouritesContext';
import { AI_TOOLS } from '../utils/aiTools';
import { useSessionStorage } from '../hooks/useLocalStorage';

export default function DashboardPage() {
  const { user, logout } = useAuth();
  const { favourites } = useFavourites();
  const navigate = useNavigate();

  // Session storage: track last-viewed category this session
  const [lastVisit, setLastVisit] = useSessionStorage('aihub_last_dashboard_visit', null);

  useEffect(() => {
    setLastVisit(new Date().toLocaleString());
  }, []); // eslint-disable-line

  const favTools = AI_TOOLS.filter(t => favourites.includes(t.id));
  const topCategories = [...new Set(AI_TOOLS.flatMap(t => t.categories))].slice(0, 6);

  const QUICK_STATS = [
    { label: 'Saved Tools', value: favourites.length, icon: '❤️', color: '#FF4D6D' },
    { label: 'Tools in Directory', value: AI_TOOLS.length, icon: '🤖', color: '#6C63FF' },
    { label: 'Categories', value: 10, icon: '📂', color: '#00D4AA' },
    { label: 'Avg Rating', value: '4.7★', icon: '⭐', color: '#FFB020' },
  ];

  return (
    <div className="page" style={{ paddingTop: 100 }}>
      <div className="container">
        {/* Welcome */}
        <div style={{
          background: 'linear-gradient(135deg, #6C63FF, #5A52D5)',
          borderRadius: 20, padding: '32px 36px', marginBottom: 32, color: '#fff',
          display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16
        }}>
          <div>
            <p style={{ fontSize: 13, opacity: 0.8, marginBottom: 6 }}>Welcome back 👋</p>
            <h1 style={{ fontSize: 28, fontWeight: 800, color: '#fff', marginBottom: 4 }}>
              {user?.name || user?.email}
            </h1>
            <p style={{ fontSize: 13, opacity: 0.7 }}>
              {lastVisit ? `Last session: ${lastVisit}` : 'First visit this session'}{' '}
              · <span style={{ fontSize: 10, opacity: 0.6 }}>(sessionStorage)</span>
            </p>
          </div>
          <button className="btn" onClick={logout}
            style={{ background: 'rgba(255,255,255,0.2)', color: '#fff', fontSize: 13 }}>
            Sign Out
          </button>
        </div>

        {/* Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px,1fr))', gap: 16, marginBottom: 40 }}>
          {QUICK_STATS.map(s => (
            <div key={s.label} style={{
              background: '#fff', borderRadius: 14, border: '1px solid #E2E4F0',
              padding: '20px', textAlign: 'center'
            }}>
              <div style={{ fontSize: 28, marginBottom: 6 }}>{s.icon}</div>
              <div style={{ fontSize: 26, fontWeight: 800, color: s.color, fontFamily: 'Space Grotesk' }}>{s.value}</div>
              <div style={{ fontSize: 12, color: '#9CA3AF', marginTop: 2 }}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* Saved tools */}
        <div style={{ marginBottom: 40 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
            <h2 style={{ fontWeight: 700, fontSize: 20 }}>❤️ Saved Tools</h2>
            <button className="btn btn-ghost" style={{ fontSize: 13 }} onClick={() => navigate('/favourites')}>
              View all →
            </button>
          </div>
          {favTools.length > 0 ? (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 14 }}>
              {favTools.map(t => (
                <div key={t.id} className="card" style={{ padding: '16px', display: 'flex', gap: 12, alignItems: 'center', cursor: 'pointer' }}
                  onClick={() => navigate(`/tools/${t.id}`)}>
                  <span style={{ fontSize: 28 }}>{t.logo}</span>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 14 }}>{t.name}</div>
                    <div style={{ fontSize: 12, color: '#9CA3AF' }}>{t.rating}★</div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div style={{ background: '#F7F8FC', borderRadius: 14, padding: '28px', textAlign: 'center', border: '1px dashed #E2E4F0' }}>
              <p style={{ color: '#9CA3AF', fontSize: 14 }}>No saved tools yet. Browse and heart your favourites!</p>
              <button className="btn btn-primary" style={{ marginTop: 14, fontSize: 13 }} onClick={() => navigate('/tools')}>
                Browse Tools
              </button>
            </div>
          )}
        </div>

        {/* Quick access by category */}
        <div>
          <h2 style={{ fontWeight: 700, fontSize: 20, marginBottom: 20 }}>🗂️ Browse by Category</h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            {topCategories.map(cat => (
              <button key={cat} className="chip" style={{ padding: '8px 18px', fontSize: 13 }}
                onClick={() => navigate(`/tools?category=${encodeURIComponent(cat)}`)}>
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}