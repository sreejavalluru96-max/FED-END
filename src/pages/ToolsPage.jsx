import React, { useState, useMemo } from 'react';
import { AI_TOOLS, CATEGORIES } from '../utils/aiTools';
import ToolCard from '../components/ToolCard';
import SearchBar from '../components/SearchBar';

// Container component — manages state, derives filtered list, passes to presenters
export default function ToolsPage() {
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [pricingFilter, setPricingFilter] = useState('all');
  const [sortBy, setSortBy] = useState('rating');

  // Derived state — filtered + sorted list
  const filtered = useMemo(() => {
    let result = AI_TOOLS;

    if (query.trim()) {
      const q = query.toLowerCase();
      result = result.filter(t =>
        t.name.toLowerCase().includes(q) ||
        t.company.toLowerCase().includes(q) ||
        t.description.toLowerCase().includes(q) ||
        t.categories.some(c => c.toLowerCase().includes(q))
      );
    }

    if (activeCategory !== 'All') {
      result = result.filter(t => t.categories.includes(activeCategory));
    }

    if (pricingFilter !== 'all') {
      result = result.filter(t => t.pricingTier === pricingFilter);
    }

    return [...result].sort((a, b) => {
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'reviews') return b.reviews - a.reviews;
      if (sortBy === 'name') return a.name.localeCompare(b.name);
      return 0;
    });
  }, [query, activeCategory, pricingFilter, sortBy]);

  return (
    <div className="page" style={{ paddingTop: 100 }}>
      <div className="container">
        {/* Header */}
        <div style={{ marginBottom: 32 }}>
          <h1 className="section-title">All AI Tools</h1>
          <p className="section-sub">Browse, search and filter {AI_TOOLS.length} curated AI tools</p>

          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center', marginTop: 20 }}>
            <SearchBar onSearch={setQuery} placeholder="Search tools, categories, companies..." />

            <select
              className="form-control"
              value={pricingFilter}
              onChange={e => setPricingFilter(e.target.value)}
              style={{ width: 'auto', padding: '10px 14px', borderRadius: 24, height: 46 }}
            >
              <option value="all">All Pricing</option>
              <option value="free">Free</option>
              <option value="freemium">Freemium</option>
              <option value="paid">Paid</option>
            </select>

            <select
              className="form-control"
              value={sortBy}
              onChange={e => setSortBy(e.target.value)}
              style={{ width: 'auto', padding: '10px 14px', borderRadius: 24, height: 46 }}
            >
              <option value="rating">Sort: Rating</option>
              <option value="reviews">Sort: Reviews</option>
              <option value="name">Sort: Name A–Z</option>
            </select>
          </div>
        </div>

        {/* Category chips */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 32 }}>
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              className={`chip${activeCategory === cat ? ' active' : ''}`}
              onClick={() => setActiveCategory(cat)}
            >{cat}</button>
          ))}
        </div>

        {/* Results count */}
        <p style={{ fontSize: 13, color: '#6B7280', marginBottom: 20 }}>
          Showing <strong>{filtered.length}</strong> tool{filtered.length !== 1 ? 's' : ''}
          {activeCategory !== 'All' ? ` in "${activeCategory}"` : ''}
          {query ? ` matching "${query}"` : ''}
        </p>

        {/* Grid */}
        {filtered.length > 0 ? (
          <div className="grid-2">
            {filtered.map(tool => <ToolCard key={tool.id} tool={tool} />)}
          </div>
        ) : (
          <div style={{ textAlign: 'center', padding: '80px 24px' }}>
            <div style={{ fontSize: 52, marginBottom: 16 }}>🔍</div>
            <h3 style={{ fontWeight: 700, marginBottom: 8 }}>No tools found</h3>
            <p style={{ color: '#6B7280' }}>Try adjusting your search or filters</p>
            <button className="btn btn-outline" style={{ marginTop: 16 }} onClick={() => { setQuery(''); setActiveCategory('All'); setPricingFilter('all'); }}>
              Clear filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}