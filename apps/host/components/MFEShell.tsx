"use client";

import { useEffect, useState, Component, ReactNode } from 'react';

interface MFEShellProps {
    url: string;
    appName: string;
}

// ── Error Boundary ──────────────────────────────────────────────────────
interface ErrorBoundaryProps {
    children: ReactNode;
    appName: string;
    onRetry: () => void;
}

interface ErrorBoundaryState {
    hasError: boolean;
    error: Error | null;
}

class MFEErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
    constructor(props: ErrorBoundaryProps) {
        super(props);
        this.state = { hasError: false, error: null };
    }

    static getDerivedStateFromError(error: Error): ErrorBoundaryState {
        return { hasError: true, error };
    }

    componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
        console.error(`[MFE Error] ${this.props.appName}:`, error, errorInfo);
    }

    render() {
        if (this.state.hasError) {
            return (
                <div className="mfe-error">
                    <div style={{ fontSize: '48px', marginBottom: '8px' }}>⚠️</div>
                    <h3>Failed to load {this.props.appName}</h3>
                    <p>
                        The remote application is currently unavailable. This could be due to a
                        network issue or the service being down.
                    </p>
                    <button
                        onClick={() => {
                            this.setState({ hasError: false, error: null });
                            this.props.onRetry();
                        }}
                        style={{
                            background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                            color: '#fff',
                            border: 'none',
                            padding: '10px 24px',
                            borderRadius: '10px',
                            cursor: 'pointer',
                            fontWeight: 600,
                            fontSize: '14px',
                            marginTop: '8px',
                        }}
                    >
                        Retry
                    </button>
                </div>
            );
        }

        return this.props.children;
    }
}

// ── MFE Shell Component ─────────────────────────────────────────────────
export default function MFEShell({ url, appName }: MFEShellProps) {
    const [mounted, setMounted] = useState(false);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);
    const [retryKey, setRetryKey] = useState(0);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) {
        return (
            <div className="mfe-loading">
                <div className="spinner" />
                <span>Initializing {appName}...</span>
            </div>
        );
    }

    const mfeUrl = new URL(url);

    // If running on a different hostname, adjust
    if (typeof window !== 'undefined' && window.location.hostname !== 'localhost') {
        mfeUrl.hostname = window.location.hostname;
    }

    mfeUrl.searchParams.set('embedded', 'true');

    return (
        <MFEErrorBoundary
            appName={appName}
            onRetry={() => setRetryKey((k) => k + 1)}
        >
            <div className="mfe-shell slide-up">
                {loading && (
                    <div className="mfe-loading" style={{ position: 'absolute', inset: 0, zIndex: 10 }}>
                        <div className="spinner" />
                        <span>Loading {appName}...</span>
                    </div>
                )}
                {error && (
                    <div className="mfe-error">
                        <div style={{ fontSize: '48px', marginBottom: '8px' }}>📡</div>
                        <h3>{appName} is unavailable</h3>
                        <p>Make sure the {appName} service is running on its designated port.</p>
                        <button
                            onClick={() => {
                                setError(false);
                                setLoading(true);
                                setRetryKey((k) => k + 1);
                            }}
                            style={{
                                background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                                color: '#fff',
                                border: 'none',
                                padding: '10px 24px',
                                borderRadius: '10px',
                                cursor: 'pointer',
                                fontWeight: 600,
                                fontSize: '14px',
                                marginTop: '8px',
                            }}
                        >
                            Retry Connection
                        </button>
                    </div>
                )}
                <iframe
                    key={retryKey}
                    src={mfeUrl.toString()}
                    title={`${appName} Micro-Frontend`}
                    style={{
                        width: '100%',
                        height: '100%',
                        border: 'none',
                        display: error ? 'none' : 'block',
                    }}
                    onLoad={() => setLoading(false)}
                    onError={() => {
                        setLoading(false);
                        setError(true);
                    }}
                />
            </div>
        </MFEErrorBoundary>
    );
}
