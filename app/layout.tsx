import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Kelolaa – Akuntansi & Manajemen Usaha UMKM',
  description: 'Platform akuntansi online dan manajemen usaha untuk UMKM Indonesia.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
