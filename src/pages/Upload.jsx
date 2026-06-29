import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDropzone } from 'react-dropzone';
import { IconCloudUpload, IconCircleCheck } from '@tabler/icons-react';
import { toast } from 'react-hot-toast';
import { uploadPDF, getCategories } from '../services/api';
const CATEGORIES = ['General', 'Semester Notes', 'Research', 'Work', 'Personal'];

export default function Upload() {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('');
  const [categories, setCategories] = useState([]);
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    getCategories()
      .then(res => {
        const cats = res.data.data;
        setCategories(cats);
        if (cats.length > 0) setCategory(cats[0].name);
      })
      .catch(() => toast.error('Could not load categories'));
  }, []);



  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    accept: { 'application/pdf': ['.pdf'] },
    maxFiles: 1,
    onDrop: files => {
      setFile(files[0]);
      if (!title) setTitle(files[0].name.replace('.pdf', ''));
    },
  });
  
  async function handleUpload() {
  if (!file) return toast.error('Please select a PDF');
  if (!title.trim()) return toast.error('Please enter a title');

  const formData = new FormData();
  formData.append('file', file);
  formData.append('title', title);
  formData.append('category', category);

  const aiSettings = JSON.parse(localStorage.getItem('ai_settings') || '{"autoGenerate":true}');
  formData.append('auto_summarize', aiSettings.autoGenerate ? '1' : '0');

  try {
    setUploading(true);
    await uploadPDF(formData);
    toast.success('Uploaded successfully!');
    navigate('/');
  } catch {
    toast.error('Upload failed. Check your backend.');
  } finally {
    setUploading(false);
  }
}
  

  return (
    <div style={{ padding: '20px 18px 100px' }}>
      {/* Header */}
      <div style={{ marginBottom: 20 }}>
        <div style={{ fontSize: 12, color: '#6A6A8A' }}>Add to your library</div>
        <div style={{ fontSize: 22, fontWeight: 600, color: '#fff', letterSpacing: -0.4 }}>Upload PDF</div>
      </div>

      {/* Drop zone */}
      <div {...getRootProps()} style={{
        border: `2px dashed ${isDragActive ? '#7C6AFA' : file ? '#10B981' : '#2E2E5A'}`,
        borderRadius: 18, padding: '32px 20px',
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10,
        cursor: 'pointer', background: '#16161F', transition: 'border 0.2s',
      }}>
        <input {...getInputProps()} />
        <div style={{
          width: 54, height: 54, borderRadius: 16, background: '#5B4AE8',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          {file
            ? <IconCircleCheck size={26} color="#fff" />
            : <IconCloudUpload size={26} color="#fff" />}
        </div>
        <div style={{ fontSize: 15, fontWeight: 500, color: '#D8D8E8' }}>
          {file ? file.name : 'Tap to upload PDF'}
        </div>
        <div style={{ fontSize: 12, color: '#5A5A7A', textAlign: 'center' }}>
          {file
            ? `${(file.size / 1024 / 1024).toFixed(2)} MB`
            : 'Drag & drop or browse your device'}
        </div>
      </div>

      {/* Title input */}
      <div style={{ marginTop: 16 }}>
        <label style={{ fontSize: 12, fontWeight: 500, color: '#9191A4', display: 'block', marginBottom: 6 }}>
          PDF Title
        </label>
        <input
          value={title}
          onChange={e => setTitle(e.target.value)}
          placeholder="e.g. Semester Notes Chapter 3"
          style={{
            width: '100%', padding: '11px 14px', borderRadius: 12,
            background: '#1A1A26', border: '1px solid #2A2A3A',
            color: '#E8E8F0', fontSize: 13, fontFamily: 'DM Sans, sans-serif',
            outline: 'none',
          }}
        />
      </div>

      {/* Category select */}
      <div style={{ marginTop: 14 }}>
        <label style={{ fontSize: 12, fontWeight: 500, color: '#9191A4', display: 'block', marginBottom: 6 }}>
          Category
        </label>
        <select
        value={category}
        onChange={e => setCategory(e.target.value)}
        style={{
          width: '100%', padding: '11px 14px', borderRadius: 12,
          background: '#1A1A26', border: '1px solid #2A2A3A',
          color: '#E8E8F0', fontSize: 13, fontFamily: 'DM Sans, sans-serif',
           outline: 'none', cursor: 'pointer',
           }}
           >
            {categories.length === 0 && <option value="">No categories yet — add one in Profile</option>}
            {categories.map(c => <option key={c.id} value={c.name}>{c.name}</option>)}
            </select>
            </div>

      {/* Upload button */}
      <button
        onClick={handleUpload}
        disabled={uploading}
        style={{
          width: '100%', marginTop: 20, padding: 14, borderRadius: 14,
          border: 'none', background: uploading ? '#3A2AB0' : '#5B4AE8',
          color: '#fff', fontSize: 15, fontWeight: 600,
          fontFamily: 'DM Sans, sans-serif', cursor: uploading ? 'not-allowed' : 'pointer',
        }}
      >
        {uploading ? 'Uploading...' : '⬆ Upload & Generate AI Summary'}
      </button>
    </div>
  );
}