export default function Card({ title, value, icon, accent = 'var(--brand-400)' }) {
  return (
    <div style={{
      background: 'var(--card)',
      border: '1px solid var(--border)',
      borderTop: `4px solid ${accent}`,
      borderRadius: 12,
      padding: '1.25rem',
    }}>
      <div className="flex justify-between items-start">
        <p style={{ fontSize: 13, color: 'var(--text-2)', marginBottom: 6 }}>{title}</p>
        {icon && <span style={{ fontSize: 22 }}>{icon}</span>}
      </div>
      <p style={{ fontSize: 32, fontWeight: 700, color: 'var(--text-1)' }}>{value}</p>
    </div>
  );
}