export default function ClarityReports() {
    return (
        <div className="fade-in">
            <h1 style={{ fontSize: '28px', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '8px', letterSpacing: '-0.03em' }}>
                Reports
            </h1>
            <p style={{ fontSize: '14px', color: 'var(--text-muted)', marginBottom: '32px' }}>
                Analytics and data reports
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {[
                    { title: 'Q1 Performance Report', status: 'Published', date: 'Mar 31, 2026', type: 'Quarterly' },
                    { title: 'Sprint 24 Velocity', status: 'Draft', date: 'Mar 15, 2026', type: 'Sprint' },
                    { title: 'User Engagement Analysis', status: 'Published', date: 'Mar 10, 2026', type: 'Monthly' },
                    { title: 'Infrastructure Cost Report', status: 'Review', date: 'Mar 5, 2026', type: 'Monthly' },
                    { title: 'Team Productivity Metrics', status: 'Published', date: 'Feb 28, 2026', type: 'Quarterly' },
                ].map((report, i) => (
                    <div key={i} className="clarity-card" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        <div>
                            <div style={{ fontSize: '15px', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '4px' }}>{report.title}</div>
                            <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{report.date} · {report.type}</div>
                        </div>
                        <span style={{
                            fontSize: '11px', fontWeight: 600, padding: '4px 12px', borderRadius: '20px',
                            background: report.status === 'Published' ? 'rgba(74, 222, 128, 0.1)' : report.status === 'Draft' ? 'rgba(148, 163, 184, 0.1)' : 'rgba(251, 191, 36, 0.1)',
                            color: report.status === 'Published' ? '#4ade80' : report.status === 'Draft' ? '#94a3b8' : '#fbbf24',
                        }}>
                            {report.status}
                        </span>
                    </div>
                ))}
            </div>
        </div>
    );
}
