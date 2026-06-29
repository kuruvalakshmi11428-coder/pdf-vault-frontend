import { useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';

export default function Profile() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  async function handleSignOut() {
    await logout();
    navigate('/login');
  }

  function comingSoon(label) {
    toast(`${label} — coming soon`);
  }

  const initials = (user?.name || '?')
    .split(' ')
    .map(w => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  const settings = [
    { icon: '👤', label: 'Edit profile',       bg: '#1A2744', color: '#60A5FA', action: () => navigate('/profile/edit') },
    { icon: '📁', label: 'Manage categories', bg: '#142B1F', color: '#4ADE80', action: () => navigate('/profile/categories') },
    { icon: '🤖', label: 'AI summary settings', bg: '#1E1438', color: '#A78BFA', action: () => navigate('/profile/ai-settings') },
    { icon: '🔔', label: 'Notifications',       bg: '#2A2010', color: '#FCD34D', action: () => comingSoon('Notifications') },
    { icon: '🔒', label: 'Privacy & security',  bg: '#1A1A26', color: '#9191A4', action: () => navigate('/profile/security') },
    { icon: '🚪', label: 'Sign out',            bg: '#2A1020', color: '#F87171', danger: true, action: handleSignOut },
  ];

  return (
    <div style={{ padding: '20px 18px 100px' }}>
      <div style={{ fontSize: 12, color: '#6A6A8A' }}>Your account</div>
      <div style={{ fontSize: 22, fontWeight: 600, color: '#fff', marginBottom: 20 }}>Profile</div>

      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, marginBottom: 20 }}>
        <div style={{
          width: 72, height: 72, borderRadius: '50%', background: '#5B4AE8',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 26, fontWeight: 600, color: '#fff', border: '3px solid #7C6AFA',
        }}>{initials}</div>
        <div style={{ fontSize: 18, fontWeight: 600, color: '#E8E8F0' }}>{user?.name}</div>
        <div style={{ fontSize: 13, color: '#5A5A7A' }}>{user?.email}</div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
        {settings.map(s => (
          <div key={s.label} onClick={s.action} style={{
            display: 'flex', alignItems: 'center', gap: 12,
            padding: '13px 14px', borderRadius: 14, cursor: 'pointer',
            background: '#16161F', border: '1px solid #222232',
          }}>
            <div style={{
              width: 36, height: 36, borderRadius: 10, background: s.bg,
              display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 17,
            }}>
              {s.icon}
            </div>
            <span style={{ fontSize: 14, fontWeight: 500, flex: 1, color: s.danger ? '#F87171' : '#D8D8E8' }}>
              {s.label}
            </span>
            <span style={{ fontSize: 17, color: '#4A4A6A' }}>›</span>
          </div>
        ))}
      </div>
    </div>
  );
}