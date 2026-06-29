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

export default function Signup() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    if (password !== confirm) {
      toast.error('Passwords do not match');
      return;
    }
    setLoading(true);
    try {
      await register(name, email, password, confirm);
      navigate('/');
    } catch (err) {
      const msg = err.response?.data?.errors
        ? Object.values(err.response.data.errors).flat().join(', ')
        : err.response?.data?.message || 'Signup failed';
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{ padding: '60px 24px', maxWidth: 400, margin: '0 auto' }}>
      <div style={{ fontSize: 24, fontWeight: 600, color: '#fff', marginBottom: 6 }}>Create account</div>
      <div style={{ fontSize: 13, color: '#6A6A8A', marginBottom: 28 }}>Start organizing your PDFs</div>

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div>
          <label style={labelStyle}>Name</label>
          <input required value={name} onChange={e => setName(e.target.value)} style={inputStyle} />
        </div>
        <div>
          <label style={labelStyle}>Email</label>
          <input type="email" required value={email} onChange={e => setEmail(e.target.value)} style={inputStyle} />
        </div>
        <div>
          <label style={labelStyle}>Password</label>
          <input type="password" required value={password} onChange={e => setPassword(e.target.value)} style={inputStyle} />
        </div>
        <div>
          <label style={labelStyle}>Confirm password</label>
          <input type="password" required value={confirm} onChange={e => setConfirm(e.target.value)} style={inputStyle} />
        </div>
        <button type="submit" disabled={loading} style={btnStyle}>
          {loading ? 'Creating account...' : 'Sign up'}
        </button>
      </form>

      <div style={{ marginTop: 18, fontSize: 13, color: '#6A6A8A', textAlign: 'center' }}>
        Already have an account? <Link to="/login" style={{ color: '#7C6AFA' }}>Log in</Link>
      </div>
    </div>
  );
}
