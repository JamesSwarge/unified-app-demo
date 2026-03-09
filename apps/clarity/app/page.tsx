export default function ClarityDashboard() {
  return (
    <div className="fade-in">
      <h1 style={{ fontSize: '28px', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '8px', letterSpacing: '-0.03em' }}>
        Dashboard
      </h1>
      <p style={{ fontSize: '14px', color: 'var(--text-muted)', marginBottom: '32px' }}>
        Task management and data analysis overview
      </p>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px', marginBottom: '32px' }}>
        {[
          { label: 'Total Tasks', value: '1,234', change: '+12.5%', positive: true },
          { label: 'Completed', value: '982', change: '+8.3%', positive: true },
          { label: 'Pending', value: '252', change: '-3.1%', positive: false },
          { label: 'Overdue', value: '18', change: '-22%', positive: true },
        ].map((stat) => (
          <div key={stat.label} className="clarity-card">
            <div style={{ fontSize: '12px', color: 'var(--text-muted)', fontWeight: 500, marginBottom: '8px' }}>{stat.label}</div>
            <div className="clarity-stat">{stat.value}</div>
            <div style={{ fontSize: '12px', fontWeight: 600, marginTop: '8px', color: stat.positive ? '#4ade80' : '#f87171' }}>
              {stat.change} from last month
            </div>
          </div>
        ))}
      </div>

      {/* Recent Activity */}
      <div className="clarity-card">
        <h3 style={{ fontSize: '16px', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '20px' }}>
          Recent Activity
        </h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {[
            { action: 'Sprint Review completed', user: 'Sarah M.', time: '2 hours ago', icon: '✅' },
            { action: 'New report generated', user: 'System', time: '4 hours ago', icon: '📊' },
            { action: 'Task assigned to team', user: 'John H.', time: '6 hours ago', icon: '📋' },
            { action: 'Dashboard metrics updated', user: 'System', time: '8 hours ago', icon: '🔄' },
            { action: 'KPI target exceeded', user: 'Analytics', time: '1 day ago', icon: '🎯' },
          ].map((item, i) => (
            <div key={i} style={{
              display: 'flex', alignItems: 'center', gap: '14px',
              padding: '12px 16px', borderRadius: '10px',
              background: 'rgba(255, 255, 255, 0.02)',
              border: '1px solid var(--border-default)',
            }}>
              <span style={{ fontSize: '18px' }}>{item.icon}</span>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: '13px', fontWeight: 500, color: 'var(--text-primary)' }}>{item.action}</div>
                <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{item.user}</div>
              </div>
              <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{item.time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
