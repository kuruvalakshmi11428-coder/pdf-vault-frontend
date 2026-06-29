import { IconFileText, IconDownload, IconDotsVertical,
         IconSparkles, IconEdit, IconTrash } from '@tabler/icons-react';
import { useNavigate } from 'react-router-dom';

const ACCENT = {
  blue:   { border: '#3B82F6', thumb: '#6585ca', icon: '#60A5FA', tag: '#1A2744', tagText: '#60A5FA' },
  purple: { border: '#8B5CF6', thumb: '#1E1438', icon: '#A78BFA', tag: '#1E1438', tagText: '#A78BFA' },
  green:  { border: '#10B981', thumb: '#142B1F', icon: '#4ADE80', tag: '#142B1F', tagText: '#4ADE80' },
  rose:   { border: '#F43F5E', thumb: '#2A1420', icon: '#F87171', tag: '#2A1420', tagText: '#F87171' },
  amber:  { border: '#F59E0B', thumb: '#2A2010', icon: '#FCD34D', tag: '#2A2010', tagText: '#FCD34D' },
};

const COLORS = Object.keys(ACCENT);

export default function PDFCard({ pdf, index, onDelete }) {
  const navigate = useNavigate();
  const color = ACCENT[COLORS[index % COLORS.length]];

  return (
    <div style={{
      background: '#16161F', border: '1px solid #222232',
      borderRadius: 16, padding: 14,
      display: 'flex', gap: 12, alignItems: 'flex-start',
      borderLeft: `3px solid ${color.border}`,
    }}>
      {/* Thumbnail */}
      <div style={{
        width: 44, height: 52, borderRadius: 9,
        background: color.thumb,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        flexShrink: 0,
      }}>
        <IconFileText size={24} color={color.icon} />
      </div>

      {/* Info */}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{
          fontSize: 14, fontWeight: 500, color: '#E8E8F0',
          marginBottom: 3, whiteSpace: 'nowrap',
          overflow: 'hidden', textOverflow: 'ellipsis',
        }}>
          {pdf.title || pdf.name}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginBottom: 9 }}>
          <span style={{
            fontSize: 10, padding: '2px 7px', borderRadius: 6,
            fontWeight: 500, background: color.tag, color: color.tagText,
          }}>
            {pdf.category || 'General'}
          </span>
          <span style={{ fontSize: 10, color: '#5A5A7A' }}>
            {new Date(pdf.created_at).toLocaleDateString()}
          </span>
        </div>

        {/* Action buttons */}
        <div style={{ display: 'flex', gap: 5 }}>
          <button onClick={() => navigate(`/ai/${pdf.id}`)} style={{
            flex: 1, padding: '7px 0', borderRadius: 9, border: 'none',
            fontSize: 11, fontWeight: 500, cursor: 'pointer',
            background: '#1E2A4A', color: '#60A5FA',
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4,
          }}>
            <IconSparkles size={11} /> Summary
          </button>
          <button style={{
            flex: 1, padding: '7px 0', borderRadius: 9, border: 'none',
            fontSize: 11, fontWeight: 500, cursor: 'pointer',
            background: '#2A2210', color: '#FCD34D',
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4,
          }}>
            <IconEdit size={11} /> Edit
          </button>
          <button onClick={() => onDelete(pdf.id)} style={{
            flex: 1, padding: '7px 0', borderRadius: 9, border: 'none',
            fontSize: 11, fontWeight: 500, cursor: 'pointer',
            background: '#2A1020', color: '#F87171',
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4,
          }}>
            <IconTrash size={11} /> Delete
          </button>
        </div>
      </div>

      {/* Right icons */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 7, flexShrink: 0 }}>
        <button style={{
          width: 32, height: 32, borderRadius: 9, border: 'none',
          background: '#1A2744', color: '#60A5FA', cursor: 'pointer',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <IconDownload size={15} />
        </button>
        <button style={{
          width: 32, height: 32, borderRadius: 9, border: 'none',
          background: '#1A1A26', color: '#9191A4', cursor: 'pointer',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <IconDotsVertical size={15} />
        </button>
      </div>
    </div>
  );
}