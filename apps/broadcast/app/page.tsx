export default function BroadcastDashboard() {
  return (
    <div className="fade-in">
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '32px' }}>
        <div>
          <h1 style={{ fontSize: '28px', fontWeight: 800, color: 'var(--text-primary)', letterSpacing: '-0.03em' }}>
            Broadcast Center
          </h1>
          <p style={{ fontSize: '14px', color: 'var(--text-muted)', marginTop: '4px' }}>
            Live streaming and broadcast management
          </p>
        </div>
        <div className="live-badge">
          <span className="live-dot" />
          LIVE
        </div>
      </div>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '16px', marginBottom: '32px' }}>
        {[
          { label: 'Active Streams', value: '3' },
          { label: 'Total Viewers', value: '2,400' },
          { label: 'Channels', value: '8' },
          { label: 'Archived', value: '156' },
        ].map((stat) => (
          <div key={stat.label} className="broadcast-card">
            <div style={{ fontSize: '12px', color: 'var(--text-muted)', fontWeight: 500, marginBottom: '8px' }}>{stat.label}</div>
            <div className="broadcast-stat">{stat.value}</div>
          </div>
        ))}
      </div>

      {/* Live Preview */}
      <div className="broadcast-card">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
          <h3 style={{ fontSize: '16px', fontWeight: 700, color: 'var(--text-primary)' }}>Live Broadcast</h3>
          <div className="live-badge" style={{ fontSize: '10px' }}>
            <span className="live-dot" />
            ON AIR
          </div>
        </div>
        <div style={{
          height: '240px', borderRadius: '12px',
          background: 'linear-gradient(145deg, #111, #1a1a2e)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          border: '1px solid var(--border-default)',
          position: 'relative', overflow: 'hidden',
        }}>
          <div style={{
            position: 'absolute', inset: 0,
            background: 'radial-gradient(circle at 30% 50%, rgba(16, 185, 129, 0.05), transparent 50%)',
          }} />
          <div style={{ textAlign: 'center', zIndex: 1 }}>
            <div style={{ fontSize: '48px', marginBottom: '12px' }}>📡</div>
            <p style={{ fontSize: '16px', fontWeight: 700, color: 'var(--text-primary)' }}>Main Stage</p>
            <p style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '4px' }}>1,200 viewers watching</p>
          </div>
        </div>
        <div style={{ display: 'flex', gap: '12px', marginTop: '16px' }}>
          <span style={{ padding: '6px 14px', background: 'rgba(239, 68, 68, 0.15)', color: '#f87171', borderRadius: '20px', fontSize: '12px', fontWeight: 600 }}>● Recording</span>
          <span style={{ padding: '6px 14px', background: 'rgba(255, 255, 255, 0.04)', color: 'var(--text-muted)', borderRadius: '20px', fontSize: '12px' }}>Duration: 01:23:45</span>
          <span style={{ padding: '6px 14px', background: 'rgba(255, 255, 255, 0.04)', color: 'var(--text-muted)', borderRadius: '20px', fontSize: '12px' }}>1080p @ 60fps</span>
        </div>
      </div>
    </div>
  );
}
