import React, { useState } from 'react';

// Controlled component — value driven by React state (useState)
export default function SearchBar({ onSearch, placeholder = 'Search AI tools...' }) {
  const [query, setQuery] = useState('');

  const handleChange = (e) => {
    const val = e.target.value;
    setQuery(val);
    onSearch(val);
  };

  const handleClear = () => {
    setQuery('');
    onSearch('');
  };

  return (
    <div style={{ position: 'relative', maxWidth: 540, width: '100%' }}>
      <span style={{
        position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)',
        fontSize: 18, color: '#9CA3AF', pointerEvents: 'none'
      }}>🔍</span>
      <input
        type="text"
        className="form-control"
        value={query}
        onChange={handleChange}
        placeholder={placeholder}
        style={{ paddingLeft: 44, paddingRight: query ? 44 : 14, height: 46, borderRadius: 24 }}
        aria-label="Search AI tools"
      />
      {query && (
        <button
          onClick={handleClear}
          style={{
            position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)',
            background: '#E5E7EB', border: 'none', borderRadius: '50%',
            width: 22, height: 22, fontSize: 12, cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#6B7280'
          }}
          aria-label="Clear search"
        >✕</button>
      )}
    </div>
  );
}