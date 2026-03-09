'use client';

import React, { ButtonHTMLAttributes, forwardRef } from 'react';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
    size?: 'sm' | 'md' | 'lg';
    loading?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
    ({ variant = 'primary', size = 'md', loading, children, disabled, style, ...props }, ref) => {
        const baseStyles: React.CSSProperties = {
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            borderRadius: '10px',
            fontWeight: 600,
            cursor: disabled || loading ? 'not-allowed' : 'pointer',
            transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
            border: 'none',
            outline: 'none',
            opacity: disabled || loading ? 0.6 : 1,
            fontFamily: 'inherit',
            letterSpacing: '-0.01em',
        };

        const sizeStyles: Record<string, React.CSSProperties> = {
            sm: { padding: '8px 16px', fontSize: '13px', height: '32px' },
            md: { padding: '10px 20px', fontSize: '14px', height: '40px' },
            lg: { padding: '12px 28px', fontSize: '16px', height: '48px' },
        };

        const variantStyles: Record<string, React.CSSProperties> = {
            primary: {
                background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                color: '#fff',
                boxShadow: '0 2px 12px rgba(99, 102, 241, 0.4)',
            },
            secondary: {
                background: 'rgba(255, 255, 255, 0.08)',
                color: '#e2e8f0',
                border: '1px solid rgba(255, 255, 255, 0.12)',
                backdropFilter: 'blur(10px)',
            },
            ghost: {
                background: 'transparent',
                color: '#94a3b8',
            },
            danger: {
                background: 'linear-gradient(135deg, #ef4444, #dc2626)',
                color: '#fff',
                boxShadow: '0 2px 12px rgba(239, 68, 68, 0.4)',
            },
        };

        return React.createElement(
            'button',
            {
                ref,
                disabled: disabled || loading,
                style: { ...baseStyles, ...sizeStyles[size], ...variantStyles[variant], ...style },
                ...props,
            },
            loading ? '⟳' : null,
            children
        );
    }
);

Button.displayName = 'Button';
