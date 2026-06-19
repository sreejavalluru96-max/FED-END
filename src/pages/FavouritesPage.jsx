import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useFavourites } from '../context/FavouritesContext';
import { AI_TOOLS } from '../utils/aiTools';
import ToolCard from '../components/ToolCard';

export default function FavouritesPage() {
  const { favourites, toggle } = useFavourites();
  const navigate = useNavigate();
  const favTools = AI_TOOLS.filter(t => favourites.includes(t.id));

  return (
    <div className="page" style={{ paddingTop: 100 }}>
      <div className="container">
        <h1 className="section-title">❤️ Your Favourites</h1>
        <p className="section-sub">
          Saved to your browser's localStorage — persists across sessions.
        </p>

        {favTools.length > 0 ? (
          <>
            <p style={{ fontSize: 13, color: '#6B7280', marginBottom: 24 }}>
              {favTools.length} tool{favTools.length !== 1 ? 's' : ''} saved
            </p>
            <div className="grid-2">
              {favTools.map(tool => <ToolCard key={tool.id} tool={tool} />)}
            </div>
          </>
        ) : (
          <div style={{ textAlign: 'center', padding: '80px 24px' }}>
            <div style={{ fontSize: 64, marginBottom: 20 }}>🤍</div>
            <h3 style={{ fontWeight: 700, fontSize: 20, marginBottom: 10 }}>No favourites yet</h3>
            <p style={{ color: '#6B7280', marginBottom: 28, maxWidth: 360, margin: '0 auto 28px' }}>
              Browse tools and tap the ♡ heart to save your favourites here. They're stored locally so they'll be here when you return.
            </p>
            <button className="btn btn-primary" onClick={() => navigate('/tools')}>
              Browse AI Tools
            </button>
          </div>
        )}
      </div>
    </div>
  );
}