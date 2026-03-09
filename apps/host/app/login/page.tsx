"use client";

import { useAuth } from '@helo/auth-sdk';
import { useState } from 'react';

export default function LoginPage() {
    const { login, isLoading, error } = useAuth();
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        login(username, password);
    };

    return (
        <div style={{
            height: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'var(--bg-primary)',
            color: 'var(--text-primary)',
            position: 'relative',
            overflow: 'hidden'
        }}>
            {/* Background decoration */}
            <div style={{
                position: 'absolute', top: -200, left: -200, width: '600px', height: '600px',
                background: 'var(--gradient)', opacity: 0.1, filter: 'blur(100px)', borderRadius: '50%'
            }} />
            <div style={{
                position: 'absolute', bottom: -200, right: -200, width: '600px', height: '600px',
                background: 'linear-gradient(135deg, #8b5cf6, #3b82f6)', opacity: 0.1, filter: 'blur(100px)', borderRadius: '50%'
            }} />

            {/* Login Card */}
            <div className="card card-glow" style={{
                width: '100%', maxWidth: '420px', padding: '48px',
                textAlign: 'center', position: 'relative', zIndex: 1,
                backdropFilter: 'blur(20px)', background: 'rgba(15, 23, 42, 0.6)'
            }}>
                <div style={{
                    width: '72px', height: '72px', borderRadius: '20px',
                    background: 'var(--gradient)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '32px', fontWeight: '800', margin: '0 auto 32px',
                    color: '#fff', boxShadow: '0 8px 32px rgba(59, 130, 246, 0.4)'
                }}>
                    H
                </div>

                <h1 style={{ fontSize: '28px', fontWeight: 800, marginBottom: '12px', letterSpacing: '-0.03em' }}>
                    Helo Platform
                </h1>
                <p style={{ fontSize: '15px', color: 'var(--text-muted)', marginBottom: '32px', lineHeight: '1.6' }}>
                    Welcome back. Sign in to your unified enterprise workspace.
                </p>

                {error && (
                    <div style={{
                        padding: '12px', marginBottom: '24px', borderRadius: '8px',
                        background: 'rgba(239, 68, 68, 0.1)', color: '#ef4444',
                        fontSize: '14px', fontWeight: 500, border: '1px solid rgba(239, 68, 68, 0.2)'
                    }}>
                        {error}
                    </div>
                )}

                <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    <div style={{ textAlign: 'left' }}>
                        <label className="text-sm font-medium" style={{ display: 'block', marginBottom: '8px', color: 'var(--text-muted)', fontSize: '13px' }}>
                            Username
                        </label>
                        <input
                            type="text"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            placeholder="admin"
                            disabled={isLoading}
                            style={{
                                width: '100%', padding: '12px 16px', borderRadius: '8px',
                                background: 'rgba(255, 255, 255, 0.05)', border: '1px solid var(--border-default)',
                                color: 'var(--text-primary)', outline: 'none', fontSize: '15px'
                            }}
                        />
                    </div>

                    <div style={{ textAlign: 'left' }}>
                        <label className="text-sm font-medium" style={{ display: 'block', marginBottom: '8px', color: 'var(--text-muted)', fontSize: '13px' }}>
                            Password
                        </label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="•••••"
                            disabled={isLoading}
                            style={{
                                width: '100%', padding: '12px 16px', borderRadius: '8px',
                                background: 'rgba(255, 255, 255, 0.05)', border: '1px solid var(--border-default)',
                                color: 'var(--text-primary)', outline: 'none', fontSize: '15px'
                            }}
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={isLoading || (!username && !password)}
                        style={{
                            width: '100%',
                            padding: '14px',
                            marginTop: '16px',
                            borderRadius: '10px',
                            background: 'var(--text-primary)',
                            color: 'var(--bg-primary)',
                            border: 'none',
                            fontSize: '15px',
                            fontWeight: 700,
                            cursor: (isLoading || (!username && !password)) ? 'not-allowed' : 'pointer',
                            opacity: (isLoading || (!username && !password)) ? 0.8 : 1,
                            transition: 'all 0.2s ease',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '10px'
                        }}
                    >
                        {isLoading ? (
                            <>
                                <div style={{
                                    width: '18px', height: '18px', borderRadius: '50%',
                                    border: '2px solid rgba(10, 15, 30, 0.2)', borderTopColor: 'var(--bg-primary)',
                                    animation: 'spin 1s linear infinite'
                                }} />
                                Authenticating...
                            </>
                        ) : (
                            <>
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                                    <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                                </svg>
                                Sign In
                            </>
                        )}
                    </button>

                    {/* SSO Alternative that delegates to mock direct login */}
                    <button
                        type="button"
                        onClick={() => login()}
                        disabled={isLoading}
                        style={{
                            width: '100%',
                            padding: '12px',
                            borderRadius: '10px',
                            background: 'transparent',
                            color: 'var(--text-muted)',
                            border: '1px solid var(--border-default)',
                            fontSize: '14px',
                            fontWeight: 600,
                            cursor: isLoading ? 'not-allowed' : 'pointer',
                            transition: 'all 0.2s ease'
                        }}
                    >
                        Use Single Sign-On (SSO) Instead
                    </button>
                </form>

                <div style={{ marginTop: '32px', fontSize: '13px', color: 'var(--text-muted)' }}>
                    Protected by Enterprise Grade Security
                </div>
            </div>
            <style>{`@keyframes spin { to { transform: rotate(360deg); } }
            input:focus {
                border-color: #3b82f6 !important;
                box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.2);
            }
            `}</style>
        </div>
    );
}
