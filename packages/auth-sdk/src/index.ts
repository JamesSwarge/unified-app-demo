'use client';

import React, { createContext, useContext, useEffect, useState, useCallback, ReactNode } from 'react';

// ── Keycloak Configuration ──────────────────────────────────────────────
export interface KeycloakConfig {
    url: string;
    realm: string;
    clientId: string;
}

// ── Auth State ──────────────────────────────────────────────────────────
export interface AuthState {
    isAuthenticated: boolean;
    isLoading: boolean;
    user: AuthUser | null;
    token: string | null;
    error: string | null;
}

export interface AuthUser {
    id: string;
    email: string;
    name: string;
    firstName: string;
    lastName: string;
    roles: string[];
    avatar?: string;
}

// ── Auth Context ────────────────────────────────────────────────────────
interface AuthContextValue extends AuthState {
    login: (username?: string, password?: string) => Promise<boolean> | void;
    logout: () => void;
    getToken: () => string | null;
    refreshToken: () => Promise<boolean>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

// ── Demo / POC Auth Provider ────────────────────────────────────────────
// In production, this would connect to a real Keycloak instance.
// For this POC, we simulate the full auth flow with a demo user.

const DEMO_USER: AuthUser = {
    id: 'user-001',
    email: 'admin@helo.com',
    name: 'John Henderson',
    firstName: 'John',
    lastName: 'Henderson',
    roles: ['admin', 'platform-user'],
    avatar: undefined,
};

const DEMO_TOKEN = 'eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9.demo-token-helo-platform';

interface AuthProviderProps {
    children: ReactNode;
    config?: KeycloakConfig;
    autoLogin?: boolean;
}

export function AuthProvider({ children, config, autoLogin = true }: AuthProviderProps) {
    const [state, setState] = useState<AuthState>({
        isAuthenticated: false,
        isLoading: true,
        user: null,
        token: null,
        error: null,
    });

    useEffect(() => {
        // Simulate Keycloak initialization
        const timer = setTimeout(() => {
            if (autoLogin) {
                setState({
                    isAuthenticated: true,
                    isLoading: false,
                    user: DEMO_USER,
                    token: DEMO_TOKEN,
                    error: null,
                });
            } else {
                setState((prev) => ({ ...prev, isLoading: false }));
            }
        }, 500);

        return () => clearTimeout(timer);
    }, [autoLogin]);

    const login = useCallback(async (username?: string, password?: string) => {
        setState((prev) => ({ ...prev, isLoading: true, error: null }));
        // In production: keycloak.login()

        return new Promise<boolean>((resolve) => {
            setTimeout(() => {
                // For SSO redirect where username/password aren't provided directly
                if (username === undefined && password === undefined) {
                    setState({
                        isAuthenticated: true,
                        isLoading: false,
                        user: DEMO_USER,
                        token: DEMO_TOKEN,
                        error: null,
                    });
                    resolve(true);
                    return;
                }

                // Form-based auth
                if (username === 'admin' && password === 'admin') {
                    setState({
                        isAuthenticated: true,
                        isLoading: false,
                        user: DEMO_USER,
                        token: DEMO_TOKEN,
                        error: null,
                    });
                    resolve(true);
                } else {
                    setState((prev) => ({
                        ...prev,
                        isLoading: false,
                        error: 'Invalid credentials. Try admin / admin.',
                    }));
                    resolve(false);
                }
            }, 600);
        });
    }, []);

    const logout = useCallback(() => {
        // In production: keycloak.logout()
        setState({
            isAuthenticated: false,
            isLoading: false,
            user: null,
            token: null,
            error: null,
        });
    }, []);

    const getToken = useCallback(() => {
        return state.token;
    }, [state.token]);

    const refreshToken = useCallback(async () => {
        // In production: keycloak.updateToken(30)
        return true;
    }, []);

    const value: AuthContextValue = {
        ...state,
        login,
        logout,
        getToken,
        refreshToken,
    };

    return React.createElement(AuthContext.Provider, { value }, children);
}

// ── Hook ────────────────────────────────────────────────────────────────
export function useAuth(): AuthContextValue {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}

// ── Utility Exports ─────────────────────────────────────────────────────
export function getToken(): string | null {
    // For use outside of React components – reads from session storage
    if (typeof window !== 'undefined') {
        return sessionStorage.getItem('helo_auth_token') || DEMO_TOKEN;
    }
    return null;
}
