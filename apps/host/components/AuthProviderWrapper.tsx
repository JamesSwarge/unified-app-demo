"use client";

import React from 'react';
import { AuthProvider } from '@helo/auth-sdk';

export default function AuthProviderWrapper({ children }: { children: React.ReactNode }) {
    // We set autoLogin={false} so we can demonstrate the login page
    return <AuthProvider autoLogin={false}>{children}</AuthProvider>;
}
