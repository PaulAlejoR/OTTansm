'use client';

import type { Metadata, Viewport } from 'next';
import './globals.css';
import Header from '@/components/layout/Header/Header';
import Footer from '@/components/layout/Footer';
import { AppProviders } from '@/providers';
import { usePathname } from 'next/navigation';

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const pathname = usePathname();
  const isAdminRoute = pathname?.includes('/admin') || false;

  return (
    <html lang="es" suppressHydrationWarning>
      <head>
        <meta name="theme-color" content="#2563eb" />
        <link rel="manifest" href="/manifest.json" />
      </head>
      <body className="flex min-h-screen flex-col bg-black text-white antialiased">
        <AppProviders>
          {!isAdminRoute && <Header />}
          <main className="flex-1">{children}</main>
          {!isAdminRoute && <Footer />}
        </AppProviders>
      </body>
    </html>
  );
}
