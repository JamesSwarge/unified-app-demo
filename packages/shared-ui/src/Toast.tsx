'use client';

import React, { useEffect, useState } from 'react';

export interface ToastProps {
    message: string;
    severity?: 'info' | 'success' | 'warning' | 'error';
    duration?: number;
    onClose?: () => void;
}

const severityConfig = {
    info: { bg: 'rgba(99, 102, 241, 0.15)', border: 'rgba(99, 102, 241, 0.3)', icon: 'ℹ️', color: '#818cf8' },
    success: { bg: 'rgba(34, 197, 94, 0.15)', border: 'rgba(34, 197, 94, 0.3)', icon: '✓', color: '#4ade80' },
    warning: { bg: 'rgba(245, 158, 11, 0.15)', border: 'rgba(245, 158, 11, 0.3)', icon: '⚠', color: '#fbbf24' },
    error: { bg: 'rgba(239, 68, 68, 0.15)', border: 'rgba(239, 68, 68, 0.3)', icon: '✕', color: '#f87171' },
};

export function Toast({ message, severity = 'info', duration = 4000, onClose }: ToastProps) {
    const [visible, setVisible] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => {
            setVisible(false);
            setTimeout(() => onClose?.(), 300);
        }, duration);
        return () => clearTimeout(timer);
    }, [duration, onClose]);

    const config = severityConfig[severity];

    const style: React.CSSProperties = {
        position: 'fixed',
        bottom: '24px',
        right: '24px',
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        padding: '14px 20px',
        background: config.bg,
        border: `1px solid ${config.border}`,
        borderRadius: '12px',
        backdropFilter: 'blur(20px)',
        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3)',
        zIndex: 10000,
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(20px)',
        transition: 'all 0.3s ease',
        color: '#e2e8f0',
        fontSize: '14px',
        fontWeight: 500,
        maxWidth: '400px',
    };

    const iconStyle: React.CSSProperties = {
        color: config.color,
        fontSize: '16px',
        fontWeight: 700,
    };

    return React.createElement(
        'div',
        { style },
        React.createElement('span', { style: iconStyle }, config.icon),
        React.createElement('span', null, message),
        React.createElement(
            'button',
            {
                onClick: () => {
                    setVisible(false);
                    setTimeout(() => onClose?.(), 300);
                },
                style: {
                    background: 'none',
                    border: 'none',
                    color: '#64748b',
                    cursor: 'pointer',
                    marginLeft: '8px',
                    fontSize: '16px',
                },
            },
            '×'
        )
    );
}
