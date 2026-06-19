import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useFavourites } from '../context/FavouritesContext';
import { PRICING_TIERS } from '../utils/aiTools';

// Pure presenter component — receives all data via props
function ToolCard({ tool }) {
  const { isFav, toggle } = useFavourites();
  const navigate = useNavigate();
  const tier = PRICING_TIERS[tool.pricingTier] || PRICING_TIERS.freemium;
  const fav = isFav(tool.id);

  const stars = Array.from({ length: 5 }, (_, i) => {
    const full = i < Math.floor(tool.rating);
    const half = !full && i < tool.rating;
    return <span key={i} className="star">{full ? '★' : half ? '⯨' : '☆'}</span>;
  });

  return (
    <div className="card fade-in" style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: 12, position: 'relative' }}>
      {/* Fav button */}
      <button
        onClick={(e) => { e.stopPropagation(); toggle(tool.id); }}
        aria-label={fav ? 'Remove from favourites' : 'Add to favourites'}
        style={{
          position: 'absolute', top: 14, right: 14,
          background: 'none', border: 'none', fontSize: 20, cursor: 'pointer',
          color: fav ? '#FF4D6D' : '#D1D5DB', transition: 'all 0.15s',
          lineHeight: 1, padding: 4,
        }}
      >{fav ? '♥' : '♡'}</button>

      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{
          width: 48, height: 48, borderRadius: 14,
          background: tool.color + '18',
          border: `1.5px solid ${tool.color}30`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 24, flexShrink: 0
        }}>{tool.logo}</div>
        <div>
          <div style={{ fontWeight: 700, fontSize: 16, fontFamily: 'Space Grotesk' }}>{tool.name}</div>
          <div style={{ fontSize: 12, color: '#6B7280' }}>{tool.company}</div>
        </div>
      </div>

      {/* Pricing badge */}
      <span style={{
        display: 'inline-block', width: 'fit-content',
        padding: '3px 10px', borderRadius: 20, fontSize: 11, fontWeight: 600,
        background: tier.bg, color: tier.color
      }}>{tier.label} · {tool.pricing}</span>

      {/* Description */}
      <p style={{ fontSize: 13, color: '#6B7280', lineHeight: 1.55, margin: 0,
        display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden'
      }}>{tool.description}</p>

      {/* Rating */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
        <div style={{ fontSize: 14, lineHeight: 1 }}>{stars}</div>
        <span style={{ fontSize: 13, fontWeight: 600, color: '#1A1B2E' }}>{tool.rating}</span>
        <span style={{ fontSize: 12, color: '#9CA3AF' }}>({(tool.reviews / 1000).toFixed(0)}k)</span>
      </div>

      {/* Category chips */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
        {tool.categories.slice(0, 3).map(c => (
          <span key={c} className="tag" style={{ fontSize: 11 }}>{c}</span>
        ))}
      </div>

      {/* Actions */}
      <div style={{ display: 'flex', gap: 8, marginTop: 4 }}>
        <button
          className="btn btn-primary"
          style={{ flex: 1, fontSize: 13, padding: '8px 12px', justifyContent: 'center' }}
          onClick={() => navigate(`/tools/${tool.id}`)}
        >View Details</button>
        <a
          href={tool.url}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-outline"
          style={{ fontSize: 13, padding: '8px 14px' }}
        >Open ↗</a>
      </div>
    </div>
  );
}

export default ToolCard;