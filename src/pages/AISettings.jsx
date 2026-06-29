import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { IconArrowLeft } from '@tabler/icons-react';

const STORAGE_KEY = 'ai_settings';

function getSettings() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || { autoGenerate: true };
  } catch {
    return { autoGenerate: true };
  }
}

export default function AISettings() {
  const [settings, setSettings] = useState(getSettings());
  const navigate = useNavigate();

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
  }, [settings]);

  function toggle(key) {
    setSettings(prev => ({ ...prev, [key]: !prev[key] }));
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
        <div style={{ fontSize: 20, fontWeight: 600, color: '#fff' }}>AI summary settings</div>
      </div>

      <div style={{
        background: '#16161F', border: '1px solid #222232', borderRadius: 16,
        padding: '14px 16px', display: 'flex', alignItems: 'center', gap: 12, marginBottom: 10,
      }}>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 14, fontWeight: 500, color: '#E8E8F0', marginBottom: 3 }}>
            Auto-generate on upload
          </div>
          <div style={{ fontSize: 12, color: '#6A6A8A' }}>
            Summarize every PDF automatically when uploaded
          </div>
        </div>
        <button
          onClick={() => toggle('autoGenerate')}
          style={{
            width: 46, height: 26, borderRadius: 100, border: 'none', cursor: 'pointer',
            background: settings.autoGenerate ? '#5B4AE8' : '#2A2A3A',
            position: 'relative', flexShrink: 0, transition: 'background 0.2s',
          }}
        >
          <div style={{
            width: 20, height: 20, borderRadius: '50%', background: '#fff',
            position: 'absolute', top: 3, left: settings.autoGenerate ? 23 : 3,
            transition: 'left 0.2s',
          }} />
        </button>
      </div>

      <div style={{ fontSize: 12, color: '#5A5A7A', padding: '0 4px', lineHeight: 1.6 }}>
        Turning this off means new uploads won't be summarized right away — you can still
        generate a summary manually anytime from the Regenerate button on that PDF's AI Notes page.
      </div>
    </div>
  );
}