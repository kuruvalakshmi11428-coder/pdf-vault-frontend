import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import { IconArrowLeft } from '@tabler/icons-react';
import { updatePassword } from '../services/api';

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

export default function ChangePassword() {
  const [current, setCurrent] = useState('');
  const [next, setNext] = useState('');
  const [confirm, setConfirm] = useState('');
  const [saving, setSaving] = useState(false);
  const navigate = useNavigate();

  async function handleSave(e) {
    e.preventDefault();
    if (next !== confirm) {
      toast.error('New passwords do not match');
      return;
    }
    setSaving(true);
    try {
      await updatePassword({
        current_password: current,
        password: next,
        password_confirmation: confirm,
      });
      toast.success('Password updated');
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
        <div style={{ fontSize: 20, fontWeight: 600, color: '#fff' }}>Privacy & security</div>
      </div>

      <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div>
          <label style={labelStyle}>Current password</label>
          <input type="password" required value={current} onChange={e => setCurrent(e.target.value)} style={inputStyle} />
        </div>
        <div>
          <label style={labelStyle}>New password</label>
          <input type="password" required value={next} onChange={e => setNext(e.target.value)} style={inputStyle} />
        </div>
        <div>
          <label style={labelStyle}>Confirm new password</label>
          <input type="password" required value={confirm} onChange={e => setConfirm(e.target.value)} style={inputStyle} />
        </div>
        <button type="submit" disabled={saving} style={btnStyle}>
          {saving ? 'Updating...' : 'Update password'}
        </button>
      </form>
    </div>
  );
}