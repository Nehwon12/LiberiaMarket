import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api/client';
import { useAuth } from '../context/AuthContext';

export const UserDashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [myAds, setMyAds] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [chats, setChats] = useState([]);

  useEffect(() => {
    if (!user) return;

    Promise.all([
      api.get('/users/dashboard'),
      api.get('/ads/mine'),
      api.get('/ads/favorites'),
      api.get('/chats/mine'),
    ]).then(([statsRes, adsRes, favRes, chatsRes]) => {
      setStats(statsRes.data);
      setMyAds(adsRes.data);
      setFavorites(favRes.data);
      setChats(chatsRes.data);
    });
  }, [user]);

  if (!user) {
    return (
      <section className="panel">
        <h1>User Dashboard</h1>
        <p>Please login to view your dashboard.</p>
        <Link className="btn btn-primary" to="/auth">Login</Link>
      </section>
    );
  }

  return (
    <div className="stack-lg">
      <section className="stats-grid">
        <div className="stat-card"><span>My Ads</span><strong>{stats?.myAds || 0}</strong></div>
        <div className="stat-card"><span>Approved</span><strong>{stats?.approvedAds || 0}</strong></div>
        <div className="stat-card"><span>Pending</span><strong>{stats?.pendingAds || 0}</strong></div>
        <div className="stat-card"><span>Favorites</span><strong>{stats?.favorites || 0}</strong></div>
      </section>

      <section className="panel stack-sm">
        <div className="section-head">
          <h2>My Listings</h2>
          <Link className="btn btn-primary" to="/post-ad">Post New</Link>
        </div>
        {myAds.map((ad) => (
          <div key={ad._id} className="row-item">
            <div>
              <strong>{ad.title}</strong>
              <p>{ad.location} • {ad.status}</p>
            </div>
            <button
              className="btn btn-outline"
              onClick={async () => {
                await api.patch(`/ads/${ad._id}/promote`, { days: 7 });
                const updated = await api.get('/ads/mine');
                setMyAds(updated.data);
              }}
            >
              Promote
            </button>
          </div>
        ))}
      </section>

      <section className="panel stack-sm">
        <h2>Saved Listings</h2>
        {favorites.length === 0 && <p>No saved listings yet.</p>}
        {favorites.map((ad) => (
          <div key={ad._id} className="row-item">
            <strong>{ad.title}</strong>
            <span>US$ {ad.price.toLocaleString()}</span>
          </div>
        ))}
      </section>

      <section className="panel stack-sm">
        <h2>Messages</h2>
        {chats.length === 0 && <p>No active chats yet.</p>}
        {chats.map((chat) => (
          <div key={chat._id} className="row-item">
            <div>
              <strong>{chat.ad?.title}</strong>
              <p>{chat.messages?.at(-1)?.text || 'No messages yet'}</p>
            </div>
            <span>{chat.messages?.length || 0} msgs</span>
          </div>
        ))}
      </section>
    </div>
  );
};
