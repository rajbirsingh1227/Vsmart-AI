import React from 'react';
import type { Metadata } from 'next';
import '../styles/globals.css';

export const metadata: Metadata = {
  title: 'VSmart AI - World\'s Most Beautiful AI Workspace',
  description: 'Production-grade AI workspace featuring unified multi-model routing, BYOK key vault, deep research mode, and visual artifact canvas.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body class="bg-[#070709] text-slate-100 font-sans antialiased overflow-hidden">
        {children}
      </body>
    </html>
  );
}
