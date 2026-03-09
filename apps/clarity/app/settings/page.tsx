export default function ClaritySettings() {
    return (
        <div className="fade-in">
            <h1 style={{ fontSize: '28px', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '8px', letterSpacing: '-0.03em' }}>
                Settings
            </h1>
            <p style={{ fontSize: '14px', color: 'var(--text-muted)', marginBottom: '32px' }}>
                Configure Clarity application preferences
            </p>

            <div className="clarity-card">
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    {[
                        { label: 'Auto-refresh Dashboard', value: 'Every 30 seconds', icon: '🔄' },
                        { label: 'Default View', value: 'Grid Layout', icon: '📊' },
                        { label: 'Notification Alerts', value: 'Enabled', icon: '🔔' },
                        { label: 'Data Retention', value: '90 days', icon: '📁' },
                        { label: 'Export Format', value: 'CSV, PDF', icon: '📤' },
                    ].map((setting) => (
                        <div key={setting.label} style={{
                            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                            padding: '14px 16px', borderRadius: '10px',
                            background: 'rgba(255, 255, 255, 0.02)',
                            border: '1px solid var(--border-default)',
                        }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                <span style={{ fontSize: '18px' }}>{setting.icon}</span>
                                <span style={{ fontSize: '14px', fontWeight: 500, color: 'var(--text-primary)' }}>{setting.label}</span>
                            </div>
                            <span style={{ fontSize: '13px', color: 'var(--text-muted)' }}>{setting.value}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
