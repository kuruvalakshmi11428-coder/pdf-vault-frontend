import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import { IconArrowLeft, IconPlus, IconTrash } from '@tabler/icons-react';
import { getCategories, createCategory, deleteCategory } from '../services/api';

const COLORS = ['blue', 'green', 'purple', 'rose', 'amber'];
const COLOR_HEX = {
  blue: '#60A5FA', green: '#4ADE80', purple: '#A78BFA', rose: '#F87171', amber: '#FCD34D',
};

export default function ManageCategories() {
  const [categories, setCategories] = useState([]);
  const [newName, setNewName] = useState('');
  const [newColor, setNewColor] = useState('blue');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    load();
  }, []);

  async function load() {
    try {
      const res = await getCategories();
      setCategories(res.data.data);
    } catch {
      toast.error('Could not load categories');
    } finally {
      setLoading(false);
    }
  }

  async function handleAdd(e) {
    e.preventDefault();
    if (!newName.trim()) return;
    setSaving(true);
    try {
      const res = await createCategory({ name: newName, color: newColor });
      setCategories(prev => [...prev, res.data.data]);
      setNewName('');
      toast.success('Category added');
    } catch {
      toast.error('Could not add category');
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id) {
    try {
      await deleteCategory(id);
      setCategories(prev => prev.filter(c => c.id !== id));
      toast.success('Deleted');
    } catch {
      toast.error('Could not delete');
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
        <div style={{ fontSize: 20, fontWeight: 600, color: '#fff' }}>Manage categories</div>
      </div>

      {/* Add new category form */}
      <form onSubmit={handleAdd} style={{
        background: '#16161F', border: '1px solid #222232', borderRadius: 16,
        padding: 14, marginBottom: 16,
      }}>
        <label style={{ fontSize: 12, fontWeight: 500, color: '#9191A4', display: 'block', marginBottom: 6 }}>
          New category name
        </label>
        <input
          value={newName}
          onChange={e => setNewName(e.target.value)}
          placeholder="e.g. Finance"
          style={{
            width: '100%', padding: '10px 14px', borderRadius: 10,
            background: '#1A1A26', border: '1px solid #2A2A3A',
            color: '#E8E8F0', fontSize: 13, fontFamily: 'DM Sans, sans-serif',
            outline: 'none', marginBottom: 10,
          }}
        />

        <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
          {COLORS.map(c => (
            <button
              key={c}
              type="button"
              onClick={() => setNewColor(c)}
              style={{
                width: 28, height: 28, borderRadius: '50%', cursor: 'pointer',
                background: COLOR_HEX[c], border: newColor === c ? '3px solid #fff' : '3px solid transparent',
              }}
            />
          ))}
        </div>

        <button type="submit" disabled={saving} style={{
          width: '100%', padding: 11, borderRadius: 12, border: 'none',
          background: '#5B4AE8', color: '#fff', fontSize: 13, fontWeight: 600,
          fontFamily: 'DM Sans, sans-serif', cursor: 'pointer',
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
        }}>
          <IconPlus size={15} /> {saving ? 'Adding...' : 'Add category'}
        </button>
      </form>

      {/* List */}
      {loading && <div style={{ color: '#6A6A8A', fontSize: 13 }}>Loading...</div>}
      {!loading && categories.length === 0 && (
        <div style={{ color: '#6A6A8A', fontSize: 13 }}>No categories yet. Add one above.</div>
      )}

      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {categories.map(c => (
          <div key={c.id} style={{
            display: 'flex', alignItems: 'center', gap: 12,
            padding: '12px 14px', borderRadius: 14,
            background: '#16161F', border: '1px solid #222232',
          }}>
            <div style={{
              width: 14, height: 14, borderRadius: '50%',
              background: COLOR_HEX[c.color] || '#60A5FA', flexShrink: 0,
            }} />
            <span style={{ fontSize: 14, fontWeight: 500, color: '#D8D8E8', flex: 1 }}>
              {c.name}
            </span>
            <button onClick={() => handleDelete(c.id)} style={{
              width: 30, height: 30, borderRadius: 8, border: 'none',
              background: '#2A1020', color: '#F87171', cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <IconTrash size={14} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}