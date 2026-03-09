export default function SettingsPage() {
    return (
        <div className="fade-in">
            <div className="page-header">
                <h1 className="page-title">Settings</h1>
                <p className="page-subtitle">Platform configuration and preferences</p>
            </div>
            <div className="page-content">
                <div className="card">
                    <div className="card-inner">
                        <h3 style={{ fontSize: '16px', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '24px' }}>
                            Platform Settings
                        </h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                            {[
                                { label: 'Theme', value: 'Dark Mode', icon: '🎨' },
                                { label: 'Language', value: 'English (US)', icon: '🌐' },
                                { label: 'Notifications', value: 'Enabled', icon: '🔔' },
                                { label: 'SSO Provider', value: 'Keycloak', icon: '🔐' },
                                { label: 'API Gateway', value: 'http://localhost:4000', icon: '🚀' },
                                { label: 'Module Federation', value: 'Enabled', icon: '🔗' },
                            ].map((setting) => (
                                <div key={setting.label} style={{
                                    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                                    padding: '16px 20px', borderRadius: 'var(--radius-sm)',
                                    background: 'rgba(255, 255, 255, 0.02)',
                                    border: '1px solid var(--border-default)',
                                }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                                        <span style={{ fontSize: '20px' }}>{setting.icon}</span>
                                        <span style={{ fontSize: '14px', fontWeight: 500, color: 'var(--text-primary)' }}>{setting.label}</span>
                                    </div>
                                    <span style={{ fontSize: '13px', color: 'var(--text-muted)', fontWeight: 500 }}>{setting.value}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
