export default function BroadcastArchive() {
    return (
        <div className="fade-in">
            <h1 style={{ fontSize: '28px', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '8px', letterSpacing: '-0.03em' }}>
                Archive
            </h1>
            <p style={{ fontSize: '14px', color: 'var(--text-muted)', marginBottom: '32px' }}>
                Past broadcasts and recordings
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {[
                    { title: 'Q1 All Hands Meeting', date: 'Mar 7, 2026', duration: '45:30', viewers: '1,200', status: 'Published' },
                    { title: 'Product Launch Event', date: 'Mar 3, 2026', duration: '1:32:15', viewers: '890', status: 'Published' },
                    { title: 'Tech Talk: Micro-Frontends', date: 'Feb 28, 2026', duration: '52:10', viewers: '456', status: 'Processing' },
                    { title: 'Community Town Hall', date: 'Feb 20, 2026', duration: '38:45', viewers: '678', status: 'Published' },
                    { title: 'Engineering Sprint Demo', date: 'Feb 14, 2026', duration: '25:00', viewers: '234', status: 'Published' },
                ].map((item, i) => (
                    <div key={i} className="broadcast-card" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                            <div style={{
                                width: '48px', height: '48px', borderRadius: '10px',
                                background: 'rgba(16, 185, 129, 0.08)',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                fontSize: '20px',
                            }}>
                                🎬
                            </div>
                            <div>
                                <div style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '4px' }}>{item.title}</div>
                                <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{item.date} · {item.duration} · {item.viewers} views</div>
                            </div>
                        </div>
                        <span style={{
                            fontSize: '11px', fontWeight: 600, padding: '4px 12px', borderRadius: '20px',
                            background: item.status === 'Published' ? 'rgba(74, 222, 128, 0.1)' : 'rgba(251, 191, 36, 0.1)',
                            color: item.status === 'Published' ? '#4ade80' : '#fbbf24',
                        }}>
                            {item.status}
                        </span>
                    </div>
                ))}
            </div>
        </div>
    );
}
