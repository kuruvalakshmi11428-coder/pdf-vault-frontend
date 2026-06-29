import { useNavigate, useLocation } from 'react-router-dom';
import { IconHome, IconUpload, IconSparkles, IconUser } from '@tabler/icons-react';

const tabs = [
  { path: '/',        icon: IconHome,     label: 'Home'    },
  { path: '/upload',  icon: IconUpload,   label: 'Upload'  },
  { path: '/ai',      icon: IconSparkles, label: 'AI Notes'},
  { path: '/profile', icon: IconUser,     label: 'Profile' },
];

export default function BottomNav() {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  return (
    <nav style={{
      position: 'fixed', bottom: 0, left: 0, right: 0,
      background: '#0F0F14', borderTop: '1px solid #1A1A26',
      display: 'flex', justifyContent: 'space-around',
      padding: '12px 0 20px', zIndex: 100,
    }}>
      {tabs.map(({ path, icon: Icon, label }) => {
        const active = pathname === path;
        return (
          <button key={path} onClick={() => navigate(path)} style={{
            display: 'flex', flexDirection: 'column', alignItems: 'center',
            gap: 4, background: 'none', border: 'none', cursor: 'pointer',
            color: active ? '#7C6AFA' : '#4A4A6A',
          }}>
            <Icon size={22} />
            <span style={{ fontSize: 10, fontWeight: 500 }}>{label}</span>
          </button>
        );
      })}
    </nav>
  );
}