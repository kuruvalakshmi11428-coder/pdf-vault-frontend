export default function StatCard({ label, value, color, bg }) {
  return (
    <div style={{
      background: bg, borderRadius: 14, padding: '14px 12px',
      display: 'flex', flexDirection: 'column', gap: 6,
    }}>
      <div style={{ fontSize: 26, fontWeight: 600, color, letterSpacing: -0.5 }}>
        {value}
      </div>
      <div style={{ fontSize: 11, color }}>
        {label}
      </div>
    </div>
  );
}