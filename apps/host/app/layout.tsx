import type { Metadata } from "next";
import "./globals.css";
import AuthProviderWrapper from "../components/AuthProviderWrapper";
import Shell from "../components/Shell";

export const metadata: Metadata = {
  title: "Helo Platform — Unified Micro-Frontend Shell",
  description: "Production-grade micro-frontend platform with SSO, API Gateway, and Module Federation. Part of the Helo Ecosystem.",
  keywords: ["micro-frontend", "platform", "helo", "module-federation", "sso"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>
        <AuthProviderWrapper>
          <Shell>
            {children}
          </Shell>
        </AuthProviderWrapper>
      </body>
    </html>
  );
}
