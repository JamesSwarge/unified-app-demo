"use client";

import { useSearchParams, usePathname } from 'next/navigation';
import { Suspense } from 'react';
import "./globals.css";

const Content = ({ children }: { children: React.ReactNode }) => {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const isEmbedded = searchParams.get('embedded') === 'true';

  return (
    <div className={`mfe-container ${isEmbedded ? 'embedded' : 'standalone'}`}>
      {!isEmbedded && (
        <aside className="mfe-sidebar">
          <h3>◈ Clarity</h3>
          <nav>
            <ul>
              <li>
                <a href="/" className={pathname === '/' ? 'active' : ''}>
                  📊 Dashboard
                </a>
              </li>
              <li>
                <a href="/reports" className={pathname === '/reports' ? 'active' : ''}>
                  📈 Reports
                </a>
              </li>
              <li>
                <a href="/settings" className={pathname.startsWith('/settings') ? 'active' : ''}>
                  ⚙️ Settings
                </a>
              </li>
            </ul>
          </nav>
        </aside>
      )}
      <main className="mfe-content">
        {children}
      </main>
    </div>
  );
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Suspense fallback={<div style={{ padding: '40px', color: '#94a3b8' }}>Loading Clarity...</div>}>
          <Content>{children}</Content>
        </Suspense>
      </body>
    </html>
  );
}
