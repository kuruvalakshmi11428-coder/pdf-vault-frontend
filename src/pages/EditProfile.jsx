import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import { IconArrowLeft } from '@tabler/icons-react';
import { useAuth } from '../context/AuthContext';
import { updateProfile } from '../services/api';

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

export default function EditProfile() {
  const { user, updateUser } = useAuth();
  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [saving, setSaving] = useState(false);
  const navigate = useNavigate();

  async function handleSave(e) {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await updateProfile({ name, email });
      updateUser(res.data.user);
      toast.success('Profile updated');
      navigate('/profile');
    } catch (err) {
      const msg = err.response?.data?.errors
        ? Object.values(err.response.data.errors).flat().join(', ')
        : 'Update failed';
      toast.error(msg);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div style={{ padding: '20px 18px 100px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
        <button onClick={() => navigate('/profile')} style={{
          width: 36, height: 36, borderRadius: 10, border: 'none',
          background: '#1A1A26', color: '#9191A4', cursor: 'pointer',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <IconArrowLeft size={18} />
        </button>
        <div style={{ fontSize: 20, fontWeight: 600, color: '#fff' }}>Edit profile</div>
      </div>

      <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div>
          <label style={labelStyle}>Name</label>
          <input value={name} onChange={e => setName(e.target.value)} style={inputStyle} />
        </div>
        <div>
          <label style={labelStyle}>Email</label>
          <input type="email" value={email} onChange={e => setEmail(e.target.value)} style={inputStyle} />
        </div>
        <button type="submit" disabled={saving} style={btnStyle}>
          {saving ? 'Saving...' : 'Save changes'}
        </button>
      </form>
    </div>
  );
}