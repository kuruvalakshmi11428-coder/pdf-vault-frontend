import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { IconCopy, IconRefresh, IconArrowLeft } from '@tabler/icons-react';
import { toast } from 'react-hot-toast';
import { getSummary, regenerateSummary } from '../services/api';

export default function AISummary() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [regenerating, setRegenerating] = useState(false);

  useEffect(() => {
    if (!id) return;
    getSummary(id)
      .then(res => setData(res.data))
      .catch(() => toast.error('Could not load summary'))
      .finally(() => setLoading(false));
  }, [id]);

  function copy() {
    navigator.clipboard.writeText(data?.summary || '');
    toast.success('Copied!');
  }

  async function regenerate() {
    setRegenerating(true);
    try {
      const res = await regenerateSummary(id);
      setData(prev => ({ ...prev, ...res.data }));
      toast.success('Summary regenerated');
    } catch {
      toast.error('Could not regenerate summary');
    } finally {
      setRegenerating(false);
    }
  }

  return (
    <div style={{ padding: '20px 18px 100px' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
        <button onClick={() => navigate(-1)} style={{
          width: 36, height: 36, borderRadius: 10, border: 'none',
          background: '#1A1A26', color: '#9191A4', cursor: 'pointer',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <IconArrowLeft size={18} />
        </button>
        <div>
          <div style={{ fontSize: 12, color: '#6A6A8A' }}>Powered by AI</div>
          <div style={{ fontSize: 20, fontWeight: 600, color: '#fff' }}>AI Notes</div>
        </div>
      </div>

      {loading && <div style={{ color: '#6A6A8A', fontSize: 13 }}>Generating summary...</div>}

      {!loading && data && (
        <div style={{ background: '#16161F', border: '1px solid #222232', borderRadius: 18, padding: 16 }}>
          {/* Doc header */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 11, marginBottom: 14 }}>
            <div style={{
              width: 44, height: 44, borderRadius: 12, background: '#5B4AE8',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 20, color: '#fff',
            }}>📄</div>
            <div>
              <div style={{ fontSize: 15, fontWeight: 500, color: '#E8E8F0' }}>{data.title}</div>
              <div style={{ fontSize: 11, color: '#5A5A7A' }}>Analyzed · {data.pages || '—'} pages</div>
            </div>
          </div>

          {/* Score row */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 8, marginBottom: 14 }}>
            {[
              { label: 'Readability', value: data.readability || '—', color: '#4ADE80' },
              { label: 'Key topics', value: data.topics?.length || '—', color: '#60A5FA' },
              { label: 'Read time',  value: data.read_time || '—',     color: '#FCD34D' },
            ].map(s => (
              <div key={s.label} style={{ background: '#0F0F14', borderRadius: 12, padding: 10, textAlign: 'center' }}>
                <div style={{ fontSize: 20, fontWeight: 600, color: s.color }}>{s.value}</div>
                <div style={{ fontSize: 10, color: '#5A5A7A', marginTop: 2 }}>{s.label}</div>
              </div>
            ))}
          </div>

          <hr style={{ border: 'none', borderTop: '1px solid #1E1E2A', margin: '12px 0' }} />

          {/* Key points */}
          {data.key_points?.length > 0 && (
            <>
              <div style={{ fontSize: 12, fontWeight: 600, color: '#7C6AFA', marginBottom: 8, textTransform: 'uppercase', letterSpacing: 0.5 }}>
                Key insights
              </div>
              {data.key_points.map((point, i) => (
                <div key={i} style={{ display: 'flex', gap: 8, marginBottom: 7 }}>
                  <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#7C6AFA', flexShrink: 0, marginTop: 5 }} />
                  <div style={{ fontSize: 13, color: '#B8B8D8', lineHeight: 1.55 }}>{point}</div>
                </div>
              ))}
              <hr style={{ border: 'none', borderTop: '1px solid #1E1E2A', margin: '12px 0' }} />
            </>
          )}

          {/* Topics */}
          {data.topics?.length > 0 && (
            <>
              <div style={{ fontSize: 12, fontWeight: 600, color: '#7C6AFA', marginBottom: 8, textTransform: 'uppercase', letterSpacing: 0.5 }}>
                Topics detected
              </div>
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 12 }}>
                {data.topics.map(t => (
                  <span key={t} style={{
                    padding: '5px 12px', borderRadius: 100, fontSize: 11,
                    fontWeight: 500, background: '#1E1438', color: '#C4B5FD',
                    border: '1px solid #2D1A55',
                  }}>{t}</span>
                ))}
              </div>
              <hr style={{ border: 'none', borderTop: '1px solid #1E1E2A', margin: '12px 0' }} />
            </>
          )}

          {/* Summary text */}
          <div style={{ fontSize: 12, fontWeight: 600, color: '#7C6AFA', marginBottom: 8, textTransform: 'uppercase', letterSpacing: 0.5 }}>
            Summary
          </div>
          <div style={{ fontSize: 13, color: '#B8B8D8', lineHeight: 1.7, marginBottom: 14 }}>
            {data.summary}
          </div>

          {/* Action buttons */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
            <button onClick={copy} style={{
              padding: 11, borderRadius: 12, border: 'none', cursor: 'pointer',
              background: '#1A2744', color: '#60A5FA', fontSize: 12, fontWeight: 500,
              fontFamily: 'DM Sans, sans-serif',
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
            }}>
              <IconCopy size={14} /> Copy summary
            </button>
            <button onClick={regenerate} disabled={regenerating} style={{
              padding: 11, borderRadius: 12, border: 'none', cursor: regenerating ? 'not-allowed' : 'pointer',
              background: '#142B1F', color: '#4ADE80', fontSize: 12, fontWeight: 500,
              fontFamily: 'DM Sans, sans-serif',
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
              opacity: regenerating ? 0.6 : 1,
            }}>
              <IconRefresh size={14} /> {regenerating ? 'Regenerating...' : 'Regenerate'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}