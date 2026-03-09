export default function BroadcastChannels() {
    return (
        <div className="fade-in">
            <h1 style={{ fontSize: '28px', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '8px', letterSpacing: '-0.03em' }}>
                Channels
            </h1>
            <p style={{ fontSize: '14px', color: 'var(--text-muted)', marginBottom: '32px' }}>
                Manage your broadcast channels
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px' }}>
                {[
                    { name: 'Main Stage', status: 'Live', viewers: '1,200', color: '#ef4444' },
                    { name: 'Tech Talk', status: 'Live', viewers: '456', color: '#ef4444' },
                    { name: 'Community', status: 'Live', viewers: '744', color: '#ef4444' },
                    { name: 'Training', status: 'Scheduled', viewers: '-', color: '#fbbf24' },
                    { name: 'Events', status: 'Offline', viewers: '-', color: '#64748b' },
                    { name: 'Internal', status: 'Offline', viewers: '-', color: '#64748b' },
                ].map((channel, i) => (
                    <div key={i} className="broadcast-card" style={{ cursor: 'pointer' }}>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
                            <div style={{
                                width: '40px', height: '40px', borderRadius: '10px',
                                background: 'rgba(16, 185, 129, 0.1)',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                fontSize: '18px',
                            }}>
                                📺
                            </div>
                            <span style={{
                                fontSize: '10px', fontWeight: 700, padding: '3px 10px', borderRadius: '20px',
                                background: `${channel.color}20`,
                                color: channel.color,
                                textTransform: 'uppercase',
                                letterSpacing: '0.05em',
                            }}>
                                {channel.status === 'Live' && <span style={{ display: 'inline-block', width: '5px', height: '5px', borderRadius: '50%', background: channel.color, marginRight: '5px', verticalAlign: 'middle' }} />}
                                {channel.status}
                            </span>
                        </div>
                        <h3 style={{ fontSize: '16px', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '4px' }}>{channel.name}</h3>
                        <p style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                            {channel.viewers !== '-' ? `${channel.viewers} viewers` : 'No active viewers'}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
}
