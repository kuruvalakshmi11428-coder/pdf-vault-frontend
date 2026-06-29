import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { IconRobot, IconArrowRight } from '@tabler/icons-react';
import { toast } from 'react-hot-toast';
import StatCard from "../components/StatCard";
import SearchBar from "../components/SearchBar";
import PDFCard from "../components/PDFCard";
import { getPDFs, deletePDF, getCategories } from '../services/api';

export default function Dashboard() {
  const [pdfs, setPdfs] = useState([]);
  const [categories, setCategories] = useState([]);
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    loadPDFs();
    getCategories().then(res => setCategories(res.data.data)).catch(() => {});
  }, []);

  async function loadPDFs() {
    try {
      const res = await getPDFs();
      setPdfs(res.data.data || res.data);
    } catch {
      toast.error('Could not load PDFs');
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(id) {
    try {
      await deletePDF(id);
      setPdfs(prev => prev.filter(p => p.id !== id));
      toast.success('Deleted');
    } catch {
      toast.error('Delete failed');
    }
  }

  const filtered = pdfs.filter(p => {
    const matchSearch = (p.title || p.name || '').toLowerCase().includes(search.toLowerCase());
    const matchCat = activeCategory === 'All' || p.category === activeCategory;
    return matchSearch && matchCat;
  });

  const uniqueCategories = [...new Set(pdfs.map(p => p.category).filter(Boolean))];

  return (
    <div style={{ paddingBottom: 90 }}>
      {/* Top bar */}
      <div style={{ padding: '20px 18px 0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <div style={{ fontSize: 12, color: '#6A6A8A' }}>Good morning 👋</div>
          <div style={{ fontSize: 22, fontWeight: 600, color: '#fff', marginTop: 2, letterSpacing: -0.4 }}>PDF Vault</div>
        </div>
        <div style={{
          width: 38, height: 38, borderRadius: '50%', background: '#5B4AE8',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 13, fontWeight: 600, color: '#fff',
        }}>AK</div>
      </div>

      {/* Stat cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 9, padding: '16px 18px 0' }}>
        <StatCard label="Total PDFs"  value={pdfs.length}          color="#93C5FD" bg="#1A2744" />
        <StatCard label="Categories"  value={uniqueCategories.length} color="#86EFAC" bg="#142B1F" />
        <StatCard label="AI Notes"    value={pdfs.length}          color="#C4B5FD" bg="#1E1438" />
      </div>

      {/* AI banner */}
      <div
        onClick={() => navigate('/ai')}
        style={{
          margin: '12px 18px 0', background: '#1A1038', border: '1px solid #2E1F5E',
          borderRadius: 14, padding: '13px 14px',
          display: 'flex', alignItems: 'center', gap: 11, cursor: 'pointer',
        }}
      >
        <div style={{
          width: 38, height: 38, borderRadius: 11, background: '#5B4AE8',
          display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
        }}>
          <IconRobot size={19} color="#fff" />
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 13, fontWeight: 600, color: '#C4B5FD' }}>AI summaries ready</div>
          <div style={{ fontSize: 11, color: '#6A6A8A' }}>{pdfs.length} documents have insights</div>
        </div>
        <IconArrowRight size={19} color="#7C6AFA" />
      </div>

      {/* Search */}
      <div style={{ margin: '16px 0 0' }}>
        <SearchBar value={search} onChange={setSearch} />
      </div>

      {/* Category chips */}
      <div style={{ padding: '12px 18px 0', display: 'flex', gap: 8, overflowX: 'auto' }}>
        <div
          onClick={() => setActiveCategory('All')}
          style={{
            padding: '6px 12px', borderRadius: 12, cursor: 'pointer',
            background: activeCategory === 'All' ? '#5B4AE8' : '#1A1A26',
            color: activeCategory === 'All' ? '#fff' : '#6A6A8A', fontSize: 13, fontWeight: 500,
            flexShrink: 0,
          }}
        >
          All
        </div>
        {uniqueCategories.map(c => (
          <div
            key={c}
            onClick={() => setActiveCategory(c)}
            style={{
              padding: '6px 12px', borderRadius: 12, cursor: 'pointer',
              background: activeCategory === c ? '#5B4AE8' : '#1A1A26',
              color: activeCategory === c ? '#fff' : '#6A6A8A', fontSize: 13, fontWeight: 500,
              flexShrink: 0,
            }}
          >
            {c}
          </div>
        ))}
      </div>

      {/* PDF list */}
      <div style={{ padding: '12px 18px 0', display: 'flex', gap: 8, overflowX: 'auto' }}>
        {uniqueCategories.map(c => (
          <div
            key={c}
            onClick={() => setActiveCategory(c)}
            style={{
              padding: '6px 12px', borderRadius: 12, cursor: 'pointer',
              background: activeCategory === c ? '#5B4AE8' : '#1A1A26',
              color: activeCategory === c ? '#fff' : '#6A6A8A', fontSize: 13, fontWeight: 500,
              flexShrink: 0,
            }}
          >
            {c}
          </div>
        ))}
      </div>
      

      {/* List */}
      <div style={{ padding: '12px 18px 0', display: 'flex', flexDirection: 'column', gap: 9 }}>
        <div style={{ fontSize: 15, fontWeight: 500, color: '#D8D8E8', marginBottom: 4 }}>Uploaded PDFs</div>
        {loading && <div style={{ color: '#6A6A8A', fontSize: 13 }}>Loading...</div>}
        {!loading && filtered.length === 0 && (
          <div style={{ color: '#6A6A8A', fontSize: 13 }}>No PDFs found. Upload one!</div>
        )}
        {filtered.map((pdf, i) => (
          <PDFCard key={pdf.id} pdf={pdf} index={i} onDelete={handleDelete} />
        ))}
      </div>

      {/* FAB */}
      <button
        onClick={() => navigate('/upload')}
        style={{
          position: 'fixed', bottom: 88, right: 20,
          width: 52, height: 52, borderRadius: 16,
          background: '#5B4AE8', border: 'none',
          color: '#fff', fontSize: 26, cursor: 'pointer',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: '0 4px 20px rgba(91,74,232,0.4)',
        }}
      >
        +
      </button>
    </div>
  );
}