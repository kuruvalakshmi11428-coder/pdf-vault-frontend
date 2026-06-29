import { IconSearch } from '@tabler/icons-react';

export default function SearchBar({ value, onChange }) {
  return (
    <div style={{
      background: '#1A1A26', border: '1px solid #2A2A3A',
      borderRadius: 13, display: 'flex', alignItems: 'center',
      gap: 10, padding: '11px 14px', margin: '0 18px',
    }}>
      <IconSearch size={17} color="#5A5A7A" />
      <input
        type="text"
        placeholder="Search PDFs, categories..."
        value={value}
        onChange={e => onChange(e.target.value)}
        style={{
          background: 'transparent', border: 'none', outline: 'none',
          color: '#E8E8F0', fontSize: 13, fontFamily: 'DM Sans, sans-serif',
          flex: 1,
        }}
      />
    </div>
  );
}