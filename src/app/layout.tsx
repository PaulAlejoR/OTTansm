import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Streaming Platform',
  description: 'Plataforma de streaming de videos',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className="antialiased">{children}</body>
    </html>
  );
}
