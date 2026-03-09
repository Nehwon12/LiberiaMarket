import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { api } from '../api/client';
import { AdCard } from '../components/AdCard';
import { SearchFilters } from '../components/SearchFilters';

export const ListingsPage = () => {
  const [params, setParams] = useSearchParams();
  const [ads, setAds] = useState([]);
  const [loading, setLoading] = useState(true);

  const [filters, setFilters] = useState({
    q: params.get('q') || '',
    category: params.get('category') || '',
    location: params.get('location') || '',
    minPrice: params.get('minPrice') || '',
    maxPrice: params.get('maxPrice') || '',
  });

  const fetchAds = async () => {
    setLoading(true);
    try {
      const query = params.toString();
      const { data } = await api.get(`/ads${query ? `?${query}` : ''}`);
      setAds(data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAds();
  }, [params]);

  const onSubmit = (event) => {
    event.preventDefault();
    const next = Object.fromEntries(Object.entries(filters).filter(([, value]) => value));
    setParams(next);
  };

  return (
    <div className="stack-lg">
      <section>
        <h1>Browse Listings</h1>
        <SearchFilters filters={filters} setFilters={setFilters} onSubmit={onSubmit} compact />
      </section>

      <section className="ad-grid">
        {loading && <p>Loading listings...</p>}
        {!loading && ads.length === 0 && <p>No listings matched your filters.</p>}
        {!loading && ads.map((ad) => <AdCard key={ad._id} ad={ad} onFavoriteChange={fetchAds} />)}
      </section>
    </div>
  );
};
