"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';

interface MenuItem {
    id: string;
    label: string;
    icon: string;
    path?: string;
    badge?: string;
    section?: string;
    children?: { label: string; path: string }[];
}

const menuItems: MenuItem[] = [
    { id: 'home', label: 'Dashboard', icon: '◆', path: '/', section: 'PLATFORM' },
    { id: 'clarity', label: 'Clarity', icon: '◈', path: '/clarity', badge: 'App', section: 'APPLICATIONS' },
    {
        id: 'clarity-sub',
        label: 'Clarity Pages',
        icon: '',
        children: [
            { label: 'Dashboard', path: '/clarity' },
            { label: 'Reports', path: '/clarity/reports' },
            { label: 'Settings', path: '/clarity/settings' },
        ],
    },
    { id: 'broadcast', label: 'Broadcast', icon: '◉', path: '/broadcast', badge: 'App' },
    {
        id: 'broadcast-sub',
        label: 'Broadcast Pages',
        icon: '',
        children: [
            { label: 'Dashboard', path: '/broadcast' },
            { label: 'Archive', path: '/broadcast/archive' },
            { label: 'Channels', path: '/broadcast/channels' },
        ],
    },
    { id: 'settings', label: 'Settings', icon: '⚙', path: '/settings', section: 'SYSTEM' },
];

import { useAuth } from '@helo/auth-sdk';

export default function Sidebar() {
    const pathname = usePathname();
    const { user, logout } = useAuth();
    const [expanded, setExpanded] = useState<string | null>(null);

    let currentSection = '';

    return (
        <aside className="sidebar">
            {/* Header */}
            <div className="sidebar-header">
                <div className="workspace-badge">
                    <div className="workspace-icon">H</div>
                    <div className="workspace-info">
                        <div className="workspace-name">Helo Platform</div>
                        <div className="workspace-plan">Enterprise</div>
                    </div>
                    <span className="chevron">⌄</span>
                </div>
            </div>

            {/* Navigation */}
            <nav className="nav-section">
                {menuItems.map((item) => {
                    const showSection = item.section && item.section !== currentSection;
                    if (item.section) currentSection = item.section;

                    // Sub-menu items
                    if (item.children) {
                        const isParentActive = item.children.some(c => pathname === c.path || pathname.startsWith(c.path + '/'));
                        return (
                            <div key={item.id}>
                                <div
                                    className="nav-item"
                                    onClick={() => setExpanded(expanded === item.id ? null : item.id)}
                                    style={{ paddingLeft: '44px', fontSize: '12px', color: 'var(--text-muted)' }}
                                >
                                    <span className="nav-item-label" style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                                        Pages
                                    </span>
                                    <span className={`chevron-icon ${expanded === item.id || isParentActive ? 'expanded' : ''}`}>›</span>
                                </div>
                                {(expanded === item.id || isParentActive) && (
                                    <div className="sub-menu">
                                        {item.children.map((child) => (
                                            <Link key={child.path} href={child.path} className={`sub-item ${pathname === child.path ? 'active' : ''}`}>
                                                {child.label}
                                            </Link>
                                        ))}
                                    </div>
                                )}
                            </div>
                        );
                    }

                    const isActive = item.path === '/'
                        ? pathname === '/'
                        : pathname === item.path || pathname.startsWith(item.path + '/');

                    return (
                        <div key={item.id}>
                            {showSection && <div className="nav-label">{item.section}</div>}
                            <Link
                                href={item.path || '#'}
                                className={`nav-item ${isActive ? 'active' : ''}`}
                            >
                                <span className="nav-item-icon">{item.icon}</span>
                                <span className="nav-item-label">{item.label}</span>
                                {item.badge && <span className="nav-item-badge">{item.badge}</span>}
                            </Link>
                        </div>
                    );
                })}
            </nav>

            {/* Footer */}
            <div className="sidebar-footer">
                <div className="user-profile" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', overflow: 'hidden' }}>
                        <div className="user-avatar">{user?.firstName?.[0] || 'U'}{user?.lastName?.[0] || ''}</div>
                        <div className="user-details" style={{ overflow: 'hidden' }}>
                            <div className="user-name" style={{ whiteSpace: 'nowrap', textOverflow: 'ellipsis', overflow: 'hidden' }}>{user?.name || 'Loading...'}</div>
                            <div className="user-email" style={{ whiteSpace: 'nowrap', textOverflow: 'ellipsis', overflow: 'hidden' }}>{user?.email || ''}</div>
                        </div>
                    </div>
                    <button
                        onClick={logout}
                        style={{
                            background: 'transparent', border: 'none', color: 'var(--text-muted)',
                            cursor: 'pointer', padding: '6px', borderRadius: '4px',
                            display: 'flex', alignItems: 'center', justifyContent: 'center'
                        }}
                        title="Log out"
                        onMouseEnter={(e) => { e.currentTarget.style.color = '#ef4444'; e.currentTarget.style.background = 'rgba(239, 68, 68, 0.1)'; }}
                        onMouseLeave={(e) => { e.currentTarget.style.color = 'var(--text-muted)'; e.currentTarget.style.background = 'transparent'; }}
                    >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
                            <polyline points="16 17 21 12 16 7"></polyline>
                            <line x1="21" y1="12" x2="9" y2="12"></line>
                        </svg>
                    </button>
                </div>
            </div>
        </aside>
    );
}
