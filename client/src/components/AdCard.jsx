import { Link } from 'react-router-dom';
import { assetUrl, api } from '../api/client';
import { useAuth } from '../context/AuthContext';

export const AdCard = ({ ad, onFavoriteChange }) => {
  const { user } = useAuth();

  const toggleFavorite = async () => {
    if (!user) return;
    await api.post(`/ads/${ad._id}/favorite`);
    onFavoriteChange?.();
  };

  return (
    <article className="ad-card">
      <Link to={`/listings/${ad._id}`} className="ad-image-wrap">
        <img src={assetUrl(ad.images?.[0]) || 'https://placehold.co/600x400?text=No+Image'} alt={ad.title} className="ad-image" />
        {ad.isPromoted && <span className="badge promoted">Promoted</span>}
      </Link>
      <div className="ad-content">
        <div className="ad-price">US$ {ad.price.toLocaleString()}</div>
        <Link to={`/listings/${ad._id}`} className="ad-title">{ad.title}</Link>
        <div className="ad-meta">{ad.location} • {ad.category}</div>
        <div className="ad-seller">
          {ad.seller?.fullName}
          {ad.seller?.isVerifiedSeller && <span className="badge verified">Verified</span>}
        </div>
        <div className="ad-actions">
          <Link to={`/listings/${ad._id}`} className="btn btn-outline">Contact</Link>
          {user && (
            <button onClick={toggleFavorite} className="btn btn-ghost">Save</button>
          )}
        </div>
      </div>
    </article>
  );
};
