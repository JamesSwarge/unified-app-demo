"use client";

import { useAuth } from '@helo/auth-sdk';
import Sidebar from './Sidebar';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function Shell({ children }: { children: React.ReactNode }) {
    const { isAuthenticated, isLoading } = useAuth();
    const pathname = usePathname();
    const router = useRouter();

    useEffect(() => {
        // Redirect unauthenticated users to /login
        if (!isLoading && !isAuthenticated && pathname !== '/login') {
            router.push('/login');
        }
        // Redirect authenticated users away from /login
        else if (!isLoading && isAuthenticated && pathname === '/login') {
            router.push('/');
        }
    }, [isLoading, isAuthenticated, pathname, router]);

    if (isLoading) {
        return (
            <div style={{ height: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: 'var(--bg-primary)' }}>
                <div style={{
                    width: '40px', height: '40px', borderRadius: '50%',
                    border: '3px solid rgba(59, 130, 246, 0.2)',
                    borderTopColor: '#3b82f6',
                    animation: 'spin 1s linear infinite'
                }} />
                <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
            </div>
        );
    }

    // Not authenticated? Only render children if we are on the login page
    if (!isAuthenticated) {
        if (pathname === '/login') {
            return <>{children}</>;
        }
        return null;
    }

    // Fully authenticated layout
    return (
        <div className="layout-wrapper">
            <Sidebar />
            <main className="main-content">
                {children}
            </main>
        </div>
    );
}
