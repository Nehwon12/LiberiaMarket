import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api/client';
import { useAuth } from '../context/AuthContext';

export const AdminDashboard = () => {
  const { user } = useAuth();
  const [pendingAds, setPendingAds] = useState([]);
  const [users, setUsers] = useState([]);

  const loadData = async () => {
    const [adsRes, usersRes] = await Promise.all([
      api.get('/admin/ads/pending'),
      api.get('/admin/users'),
    ]);
    setPendingAds(adsRes.data);
    setUsers(usersRes.data);
  };

  useEffect(() => {
    if (user?.isAdmin) {
      loadData().catch(() => {
        setPendingAds([]);
        setUsers([]);
      });
    }
  }, [user]);

  if (!user) {
    return (
      <section className="panel">
        <h1>Admin Dashboard</h1>
        <p>Please login with an admin account.</p>
        <Link className="btn btn-primary" to="/auth">Login</Link>
      </section>
    );
  }

  if (!user.isAdmin) {
    return (
      <section className="panel">
        <h1>Admin Dashboard</h1>
        <p>This area is restricted to administrators.</p>
      </section>
    );
  }

  return (
    <div className="stack-lg">
      <section className="panel stack-sm">
        <h1>Ad Moderation</h1>
        {pendingAds.length === 0 && <p>No pending ads.</p>}
        {pendingAds.map((ad) => (
          <div key={ad._id} className="row-item row-wrap">
            <div>
              <strong>{ad.title}</strong>
              <p>{ad.seller?.fullName} • {ad.location}</p>
            </div>
            <div className="row-actions">
              <button className="btn btn-primary" onClick={async () => { await api.patch(`/admin/ads/${ad._id}/status`, { status: 'approved' }); await loadData(); }}>Approve</button>
              <button className="btn btn-outline" onClick={async () => { await api.patch(`/admin/ads/${ad._id}/status`, { status: 'rejected' }); await loadData(); }}>Reject</button>
              <button className="btn btn-danger" onClick={async () => { await api.delete(`/admin/ads/${ad._id}`); await loadData(); }}>Remove</button>
            </div>
          </div>
        ))}
      </section>

      <section className="panel stack-sm">
        <h2>Seller Verification</h2>
        {users.map((candidate) => (
          <div key={candidate._id} className="row-item row-wrap">
            <div>
              <strong>{candidate.fullName}</strong>
              <p>{candidate.email || candidate.phone || 'No contact'} {candidate.isAdmin ? '• Admin' : ''}</p>
            </div>
            {!candidate.isAdmin && (
              <button
                className={`btn ${candidate.isVerifiedSeller ? 'btn-outline' : 'btn-primary'}`}
                onClick={async () => {
                  await api.patch(`/admin/users/${candidate._id}/verify`);
                  await loadData();
                }}
              >
                {candidate.isVerifiedSeller ? 'Remove Badge' : 'Verify Seller'}
              </button>
            )}
          </div>
        ))}
      </section>
    </div>
  );
};
