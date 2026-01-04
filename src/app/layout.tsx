import type { Metadata, Viewport } from 'next';
import './globals.css';
import Header from '@/components/layout/Header/Header';

export const metadata: Metadata = {
  title: 'Streaming Platform',
  description: 'Plataforma de streaming de videos',
  manifest: '/manifest.json',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'Streaming Platform',
  },
};

export const viewport: Viewport = {
  themeColor: '#2563eb',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <head>
        <meta name="theme-color" content="#2563eb" />
        <link rel="manifest" href="/manifest.json" />
      </head>
      <body className="antialiased bg-black text-white min-h-screen">
        <Header />
        <main>{children}</main>
      </body>
    </html>
  );
}
