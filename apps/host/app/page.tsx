import Link from 'next/link';

export default function HostHome() {
  return (
    <div className="fade-in">
      {/* Page Header */}
      <div className="page-header">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <h1 className="page-title">Welcome back, John</h1>
            <p className="page-subtitle">Here&apos;s what&apos;s happening across your platform today.</p>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div className="pulse-dot" />
            <span style={{ fontSize: '13px', color: 'var(--text-muted)', fontWeight: 500 }}>All systems operational</span>
          </div>
        </div>
      </div>

      <div className="page-content">
        {/* Stats Grid */}
        <div className="card-grid" style={{ marginBottom: '24px' }}>
          <div className="card card-glow">
            <div className="card-inner">
              <div className="stat-label">Total Users</div>
              <div className="stat-value">12,847</div>
              <div className="stat-change positive">↑ 12.5% from last month</div>
            </div>
          </div>
          <div className="card card-glow">
            <div className="card-inner">
              <div className="stat-label">Active Sessions</div>
              <div className="stat-value">1,284</div>
              <div className="stat-change positive">↑ 8.2% from last hour</div>
            </div>
          </div>
          <div className="card card-glow">
            <div className="card-inner">
              <div className="stat-label">API Requests</div>
              <div className="stat-value">48.2K</div>
              <div className="stat-change positive">↑ 23.1% today</div>
            </div>
          </div>
          <div className="card card-glow">
            <div className="card-inner">
              <div className="stat-label">System Uptime</div>
              <div className="stat-value">99.9%</div>
              <div className="stat-change positive">Last 30 days</div>
            </div>
          </div>
        </div>

        {/* Applications Grid */}
        <h2 style={{ fontSize: '18px', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '16px', letterSpacing: '-0.02em' }}>
          Applications
        </h2>
        <div className="card-grid">
          <Link href="/clarity" style={{ textDecoration: 'none' }}>
            <div className="card card-glow" style={{ cursor: 'pointer' }}>
              <div style={{ height: '4px', background: 'var(--gradient-clarity)' }} />
              <div className="card-inner">
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
                  <div style={{
                    width: '44px', height: '44px', borderRadius: '12px',
                    background: 'rgba(59, 130, 246, 0.15)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '20px',
                  }}>
                    ◈
                  </div>
                  <span style={{
                    fontSize: '11px', fontWeight: 600, padding: '4px 10px',
                    borderRadius: '20px', background: 'rgba(59, 130, 246, 0.1)',
                    color: '#60a5fa',
                  }}>
                    Running
                  </span>
                </div>
                <h3 style={{ fontSize: '18px', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '8px' }}>
                  Clarity
                </h3>
                <p style={{ fontSize: '13px', color: 'var(--text-muted)', lineHeight: '1.5' }}>
                  Data analysis and task management dashboard with reports and AI-powered insights.
                </p>
                <div style={{ marginTop: '16px', display: 'flex', gap: '16px', fontSize: '12px', color: 'var(--text-muted)' }}>
                  <span>📊 1,234 Tasks</span>
                  <span>✓ 982 Done</span>
                </div>
              </div>
            </div>
          </Link>

          <Link href="/broadcast" style={{ textDecoration: 'none' }}>
            <div className="card card-glow" style={{ cursor: 'pointer' }}>
              <div style={{ height: '4px', background: 'var(--gradient-broadcast)' }} />
              <div className="card-inner">
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
                  <div style={{
                    width: '44px', height: '44px', borderRadius: '12px',
                    background: 'rgba(16, 185, 129, 0.15)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '20px',
                  }}>
                    ◉
                  </div>
                  <span style={{
                    fontSize: '11px', fontWeight: 600, padding: '4px 10px',
                    borderRadius: '20px', background: 'rgba(16, 185, 129, 0.1)',
                    color: '#34d399',
                  }}>
                    Live
                  </span>
                </div>
                <h3 style={{ fontSize: '18px', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '8px' }}>
                  Broadcast
                </h3>
                <p style={{ fontSize: '13px', color: 'var(--text-muted)', lineHeight: '1.5' }}>
                  Live streaming and broadcast center with channel management and archive support.
                </p>
                <div style={{ marginTop: '16px', display: 'flex', gap: '16px', fontSize: '12px', color: 'var(--text-muted)' }}>
                  <span>📡 3 Active</span>
                  <span>👥 2.4K Viewers</span>
                </div>
              </div>
            </div>
          </Link>
        </div>

        {/* Platform Info */}
        <div className="card" style={{ marginTop: '24px' }}>
          <div className="card-inner">
            <h3 style={{ fontSize: '16px', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '16px' }}>
              Platform Architecture
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px' }}>
              {[
                { label: 'Module Federation', value: 'Active', icon: '🔗' },
                { label: 'SSO (Keycloak)', value: 'Connected', icon: '🔐' },
                { label: 'API Gateway', value: 'Port 4000', icon: '🚀' },
                { label: 'Event Bus', value: 'Operational', icon: '📡' },
              ].map((item) => (
                <div key={item.label} style={{
                  display: 'flex', alignItems: 'center', gap: '12px',
                  padding: '12px', borderRadius: 'var(--radius-sm)',
                  background: 'rgba(255, 255, 255, 0.02)',
                  border: '1px solid var(--border-default)',
                }}>
                  <span style={{ fontSize: '20px' }}>{item.icon}</span>
                  <div>
                    <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{item.label}</div>
                    <div style={{ fontSize: '13px', fontWeight: 600, color: '#4ade80' }}>{item.value}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
