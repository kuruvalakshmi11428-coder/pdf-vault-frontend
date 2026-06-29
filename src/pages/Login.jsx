import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';

const labelStyle = { fontSize: 12, fontWeight: 500, color: '#9191A4', display: 'block', marginBottom: 6 };
const inputStyle = {
  width: '100%', padding: '11px 14px', borderRadius: 12,
  background: '#1A1A26', border: '1px solid #2A2A3A',
  color: '#E8E8F0', fontSize: 13, fontFamily: 'DM Sans, sans-serif', outline: 'none',
};
const btnStyle = {
  width: '100%', padding: 13, borderRadius: 14, border: 'none',
  background: '#5B4AE8', color: '#fff', fontSize: 15, fontWeight: 600,
  fontFamily: 'DM Sans, sans-serif', cursor: 'pointer', marginTop: 6,
};

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    try {
      await login(email, password);
      navigate('/');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{ padding: '60px 24px', maxWidth: 400, margin: '0 auto' }}>
      <div style={{ fontSize: 24, fontWeight: 600, color: '#fff', marginBottom: 6 }}>Welcome back</div>
      <div style={{ fontSize: 13, color: '#6A6A8A', marginBottom: 28 }}>Log in to your PDF Vault</div>

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div>
          <label style={labelStyle}>Email</label>
          <input type="email" required value={email} onChange={e => setEmail(e.target.value)} style={inputStyle} />
        </div>
        <div>
          <label style={labelStyle}>Password</label>
          <input type="password" required value={password} onChange={e => setPassword(e.target.value)} style={inputStyle} />
        </div>
        <button type="submit" disabled={loading} style={btnStyle}>
          {loading ? 'Logging in...' : 'Log in'}
        </button>
      </form>

      <div style={{ marginTop: 18, fontSize: 13, color: '#6A6A8A', textAlign: 'center' }}>
        Don't have an account? <Link to="/signup" style={{ color: '#7C6AFA' }}>Sign up</Link>
      </div>
    </div>
  );
}
