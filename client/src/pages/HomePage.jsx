import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../api/client';
import { AdCard } from '../components/AdCard';
import { SearchFilters } from '../components/SearchFilters';
import { categories, safetyTips } from '../data/constants';

export const HomePage = () => {
  const navigate = useNavigate();
  const [featuredAds, setFeaturedAds] = useState([]);
  const [filters, setFilters] = useState({ q: '', category: '', location: '', minPrice: '', maxPrice: '' });

  useEffect(() => {
    api.get('/ads?promoted=true').then(({ data }) => setFeaturedAds(data)).catch(() => setFeaturedAds([]));
  }, []);

  const onSearch = (event) => {
    event.preventDefault();
    const params = new URLSearchParams(
      Object.entries(filters).filter(([, value]) => value !== '')
    ).toString();
    navigate(`/listings${params ? `?${params}` : ''}`);
  };

  return (
    <div className="stack-lg">
      <section className="hero">
        <div>
          <h1>Buy and Sell in Liberia, Faster</h1>
          <p>Discover trusted local deals in Monrovia, Gbarnga, Buchanan and beyond.</p>
        </div>
        <Link to="/post-ad" className="btn btn-primary">Post Your Ad</Link>
      </section>

      <SearchFilters filters={filters} setFilters={setFilters} onSubmit={onSearch} />

      <section>
        <div className="section-head">
          <h2>Popular Categories</h2>
        </div>
        <div className="category-grid">
          {categories.map((category) => (
            <Link key={category} to={`/listings?category=${encodeURIComponent(category)}`} className="category-card">
              <strong>{category}</strong>
              <span>Explore deals</span>
            </Link>
          ))}
        </div>
      </section>

      <section>
        <div className="section-head">
          <h2>Featured Listings</h2>
          <Link to="/listings" className="btn btn-outline">See all</Link>
        </div>
        <div className="ad-grid">
          {featuredAds.length > 0 ? featuredAds.slice(0, 8).map((ad) => <AdCard key={ad._id} ad={ad} />) : <p>No featured listings yet.</p>}
        </div>
      </section>

      <section className="safety-box">
        <h2>Safety Tips</h2>
        <ul>
          {safetyTips.map((tip) => (
            <li key={tip}>{tip}</li>
          ))}
        </ul>
      </section>
    </div>
  );
};
