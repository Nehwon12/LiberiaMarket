import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../api/client';
import { useAuth } from '../context/AuthContext';
import { categories, liberiaCities } from '../data/constants';

const initialState = {
  title: '',
  price: '',
  category: categories[0],
  location: liberiaCities[0],
  description: '',
};

export const PostAdPage = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [form, setForm] = useState(initialState);
  const [images, setImages] = useState([]);
  const [error, setError] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');

    if (!user) {
      setError('Please login before posting an ad.');
      return;
    }

    const payload = new FormData();
    Object.entries(form).forEach(([key, value]) => payload.append(key, value));
    Array.from(images).forEach((file) => payload.append('images', file));

    try {
      const { data } = await api.post('/ads', payload, { headers: { 'Content-Type': 'multipart/form-data' } });
      navigate(`/listings/${data._id}`);
    } catch (submitError) {
      setError(submitError.response?.data?.message || 'Failed to submit ad');
    }
  };

  return (
    <section className="stack-md">
      <h1>Post an Ad</h1>
      <p>Fill all details to list your product or service across Liberia.</p>
      <form className="panel stack-md" onSubmit={handleSubmit}>
        <input placeholder="Ad title" value={form.title} onChange={(event) => setForm((prev) => ({ ...prev, title: event.target.value }))} required />
        <input type="number" min="0" placeholder="Price in USD" value={form.price} onChange={(event) => setForm((prev) => ({ ...prev, price: event.target.value }))} required />
        <select value={form.category} onChange={(event) => setForm((prev) => ({ ...prev, category: event.target.value }))}>
          {categories.map((category) => <option key={category}>{category}</option>)}
        </select>
        <select value={form.location} onChange={(event) => setForm((prev) => ({ ...prev, location: event.target.value }))}>
          {liberiaCities.map((city) => <option key={city}>{city}</option>)}
        </select>
        <textarea rows={5} placeholder="Describe your item" value={form.description} onChange={(event) => setForm((prev) => ({ ...prev, description: event.target.value }))} required />
        <input type="file" accept="image/*" multiple onChange={(event) => setImages(event.target.files)} />

        <div className="promote-box">
          <strong>Promote this ad</strong>
          <p>After posting, you can promote your ad for premium placement using integrated premium payments.</p>
        </div>

        {error && <p className="error-text">{error}</p>}
        <button className="btn btn-primary" type="submit">Publish Ad</button>
      </form>
    </section>
  );
};
