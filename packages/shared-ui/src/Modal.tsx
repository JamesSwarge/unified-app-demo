'use client';

import React, { useEffect, useCallback, ReactNode } from 'react';

export interface ModalProps {
    isOpen: boolean;
    onClose: () => void;
    title?: string;
    children: ReactNode;
    size?: 'sm' | 'md' | 'lg';
}

export function Modal({ isOpen, onClose, title, children, size = 'md' }: ModalProps) {
    const handleKeyDown = useCallback(
        (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose();
        },
        [onClose]
    );

    useEffect(() => {
        if (isOpen) {
            document.addEventListener('keydown', handleKeyDown);
            document.body.style.overflow = 'hidden';
        }
        return () => {
            document.removeEventListener('keydown', handleKeyDown);
            document.body.style.overflow = '';
        };
    }, [isOpen, handleKeyDown]);

    if (!isOpen) return null;

    const sizeWidths: Record<string, string> = {
        sm: '400px',
        md: '560px',
        lg: '720px',
    };

    const overlayStyle: React.CSSProperties = {
        position: 'fixed',
        inset: 0,
        background: 'rgba(0, 0, 0, 0.6)',
        backdropFilter: 'blur(8px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 9999,
        animation: 'fadeIn 0.2s ease',
    };

    const modalStyle: React.CSSProperties = {
        background: 'linear-gradient(145deg, #1e1b4b, #1a1a2e)',
        borderRadius: '16px',
        border: '1px solid rgba(255, 255, 255, 0.1)',
        width: sizeWidths[size],
        maxWidth: '90vw',
        maxHeight: '85vh',
        overflow: 'auto',
        boxShadow: '0 24px 48px rgba(0, 0, 0, 0.4)',
        animation: 'slideUp 0.3s ease',
    };

    const headerStyle: React.CSSProperties = {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '20px 24px',
        borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
    };

    const titleStyle: React.CSSProperties = {
        fontSize: '18px',
        fontWeight: 700,
        color: '#f1f5f9',
        letterSpacing: '-0.02em',
    };

    const closeBtnStyle: React.CSSProperties = {
        background: 'rgba(255, 255, 255, 0.06)',
        border: 'none',
        color: '#94a3b8',
        width: '32px',
        height: '32px',
        borderRadius: '8px',
        cursor: 'pointer',
        fontSize: '18px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
    };

    const bodyStyle: React.CSSProperties = {
        padding: '24px',
        color: '#cbd5e1',
    };

    return React.createElement(
        'div',
        { style: overlayStyle, onClick: onClose },
        React.createElement(
            'div',
            { style: modalStyle, onClick: (e: React.MouseEvent) => e.stopPropagation() },
            title
                ? React.createElement(
                    'div',
                    { style: headerStyle },
                    React.createElement('h2', { style: titleStyle }, title),
                    React.createElement('button', { style: closeBtnStyle, onClick: onClose }, '×')
                )
                : null,
            React.createElement('div', { style: bodyStyle }, children)
        )
    );
}
