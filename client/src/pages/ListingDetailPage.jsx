import { useEffect, useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import { assetUrl, api } from '../api/client';
import { useAuth } from '../context/AuthContext';

export const ListingDetailPage = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const [ad, setAd] = useState(null);
  const [chat, setChat] = useState(null);
  const [message, setMessage] = useState('Hello, is this still available?');

  const canMessage = useMemo(() => user && ad?.seller && String(user._id) !== String(ad.seller._id), [user, ad]);

  useEffect(() => {
    api.get(`/ads/${id}`).then(({ data }) => setAd(data));
  }, [id]);

  const startChat = async () => {
    if (!ad?.seller?._id) return;
    const { data } = await api.post('/chats', { adId: ad._id, sellerId: ad.seller._id });
    setChat(data);
  };

  const sendMessage = async () => {
    if (!chat?._id || !message) return;
    const { data } = await api.post(`/chats/${chat._id}/messages`, { text: message });
    setChat(data);
    setMessage('');
  };

  if (!ad) return <p>Loading listing...</p>;

  return (
    <div className="stack-lg">
      <section className="detail-layout">
        <div className="detail-gallery">
          {ad.images?.length ? ad.images.map((image) => (
            <img key={image} src={assetUrl(image)} alt={ad.title} />
          )) : <img src="https://placehold.co/600x400?text=No+Image" alt="No preview" />}
        </div>

        <aside className="detail-side">
          <h1>{ad.title}</h1>
          <div className="ad-price">US$ {ad.price.toLocaleString()}</div>
          <p>{ad.description}</p>
          <p><strong>Location:</strong> {ad.location}</p>
          <p><strong>Seller:</strong> {ad.seller?.fullName} {ad.seller?.isVerifiedSeller && <span className="badge verified">Verified</span>}</p>
          <p><strong>Phone:</strong> {ad.seller?.phone || 'Not shared'}</p>

          {canMessage && <button className="btn btn-primary" onClick={startChat}>Contact Seller</button>}
        </aside>
      </section>

      {chat && (
        <section className="chat-box">
          <h2>Chat with Seller</h2>
          <div className="messages">
            {chat.messages?.map((item) => (
              <div key={item._id || `${item.sender}-${item.createdAt}`} className="message-item">
                <strong>{item.sender?.fullName || 'User'}:</strong> {item.text}
              </div>
            ))}
          </div>
          <div className="message-actions">
            <input value={message} onChange={(event) => setMessage(event.target.value)} placeholder="Write a message" />
            <button className="btn btn-primary" onClick={sendMessage}>Send</button>
          </div>
        </section>
      )}
    </div>
  );
};
