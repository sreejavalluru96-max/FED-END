import React, { useState, useEffect } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useFavourites } from '../context/FavouritesContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const { count } = useFavourites();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navStyle = {
    position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
    background: scrolled ? 'rgba(255,255,255,0.95)' : 'rgba(255,255,255,0.80)',
    backdropFilter: 'blur(12px)',
    borderBottom: scrolled ? '1px solid #E2E4F0' : '1px solid transparent',
    transition: 'all 0.3s',
    boxShadow: scrolled ? '0 2px 20px rgba(108,99,255,0.08)' : 'none',
  };

  const linkStyle = ({ isActive }) => ({
    padding: '6px 14px',
    borderRadius: 8,
    fontWeight: 500,
    fontSize: 14,
    color: isActive ? '#6C63FF' : '#6B7280',
    background: isActive ? '#E8E6FF' : 'transparent',
    transition: 'all 0.15s',
  });

  return (
    <nav style={navStyle} role="navigation" aria-label="Main navigation">
      <div className="container" style={{ display: 'flex', alignItems: 'center', height: 64, gap: 8 }}>
        {/* Logo */}
        <NavLink to="/" style={{ display: 'flex', alignItems: 'center', gap: 8, marginRight: 16 }}>
          <span style={{
            width: 34, height: 34, background: 'linear-gradient(135deg, #6C63FF, #00D4AA)',
            borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 16, color: '#fff', fontWeight: 700
          }}>✦</span>
          <span style={{ fontFamily: 'Space Grotesk', fontWeight: 700, fontSize: 18, color: '#1A1B2E' }}>
            AI<span style={{ color: '#6C63FF' }}>Hub</span>
          </span>
        </NavLink>

        {/* Desktop links */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 4, flex: 1 }}>
          <NavLink to="/" end style={linkStyle}>Home</NavLink>
          <NavLink to="/tools" style={linkStyle}>All Tools</NavLink>
          <NavLink to="/compare" style={linkStyle}>Compare</NavLink>
          <NavLink to="/favourites" style={linkStyle}>
            Favourites {count > 0 && (
              <span style={{
                marginLeft: 4, background: '#6C63FF', color: '#fff',
                borderRadius: 20, fontSize: 11, fontWeight: 700,
                padding: '1px 6px'
              }}>{count}</span>
            )}
          </NavLink>
        </div>

        {/* Auth */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          {user ? (
            <>
              <div style={{
                width: 34, height: 34, borderRadius: '50%',
                background: 'linear-gradient(135deg, #6C63FF, #00D4AA)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: '#fff', fontWeight: 700, fontSize: 14
              }}>{user.avatar}</div>
              <span style={{ fontSize: 13, color: '#6B7280', display: 'none' }}>{user.name}</span>
              <button className="btn btn-ghost" onClick={logout} style={{ fontSize: 13, padding: '6px 14px' }}>
                Sign out
              </button>
            </>
          ) : (
            <>
              <button className="btn btn-ghost" onClick={() => navigate('/login')} style={{ fontSize: 13, padding: '6px 14px' }}>
                Sign in
              </button>
              <button className="btn btn-primary" onClick={() => navigate('/login')} style={{ fontSize: 13, padding: '6px 14px' }}>
                Get Started
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}