import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { liberiaCities } from '../data/constants';

export const AuthPage = () => {
  const navigate = useNavigate();
  const { login, register, socialLogin } = useAuth();
  const [mode, setMode] = useState('login');
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    password: '',
    identifier: '',
    location: liberiaCities[0],
  });
  const [error, setError] = useState('');

  const submit = async (event) => {
    event.preventDefault();
    setError('');
    try {
      if (mode === 'login') {
        await login(form.identifier, form.password);
      } else {
        await register({
          fullName: form.fullName,
          email: form.email,
          phone: form.phone,
          password: form.password,
          location: form.location,
        });
      }
      navigate('/dashboard');
    } catch (submitError) {
      setError(submitError.response?.data?.message || 'Authentication failed');
    }
  };

  const quickSocial = async (provider) => {
    await socialLogin(provider);
    navigate('/dashboard');
  };

  return (
    <section className="auth-layout">
      <div className="panel stack-md">
        <h1>{mode === 'login' ? 'Sign In' : 'Create Account'}</h1>
        <p>Access Liberia marketplace with email, phone or social login.</p>

        <form onSubmit={submit} className="stack-sm">
          {mode === 'register' && (
            <>
              <input placeholder="Full name" value={form.fullName} onChange={(event) => setForm((prev) => ({ ...prev, fullName: event.target.value }))} required />
              <input placeholder="Email" type="email" value={form.email} onChange={(event) => setForm((prev) => ({ ...prev, email: event.target.value }))} />
              <input placeholder="Phone (+231...)" value={form.phone} onChange={(event) => setForm((prev) => ({ ...prev, phone: event.target.value }))} />
              <select value={form.location} onChange={(event) => setForm((prev) => ({ ...prev, location: event.target.value }))}>
                {liberiaCities.map((city) => <option key={city}>{city}</option>)}
              </select>
            </>
          )}

          {mode === 'login' && (
            <input
              placeholder="Email or phone"
              value={form.identifier}
              onChange={(event) => setForm((prev) => ({ ...prev, identifier: event.target.value }))}
              required
            />
          )}

          <input
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={(event) => setForm((prev) => ({ ...prev, password: event.target.value }))}
            required
          />

          {error && <p className="error-text">{error}</p>}
          <button className="btn btn-primary" type="submit">
            {mode === 'login' ? 'Login' : 'Register'}
          </button>
        </form>

        <div className="auth-social">
          <button className="btn btn-outline" onClick={() => quickSocial('google')}>Continue with Google</button>
          <button className="btn btn-outline" onClick={() => quickSocial('facebook')}>Continue with Facebook</button>
        </div>

        <button className="btn btn-ghost" onClick={() => setMode(mode === 'login' ? 'register' : 'login')}>
          {mode === 'login' ? 'Need an account? Register' : 'Already registered? Login'}
        </button>
      </div>
    </section>
  );
};
