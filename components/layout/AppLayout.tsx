'use client';

import { useState } from 'react';
import { Sidebar } from './Sidebar';
import { Topbar } from './Topbar';
import type { ReactNode } from 'react';

interface AppLayoutProps {
  children: ReactNode;
}

export function AppLayout({ children }: AppLayoutProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <Sidebar mobileOpen={mobileOpen} onClose={() => setMobileOpen(false)} />

      {/* Main area */}
      <div className="lg:pl-56 flex flex-col min-h-screen">
        <Topbar onMenuClick={() => setMobileOpen(true)} />

        <main className="flex-1 p-4 md:p-6 max-w-[1600px] w-full">
          {children}
        </main>

        {/* Footer */}
        <footer className="px-4 md:px-6 py-3 border-t border-slate-100 bg-white">
          <p className="text-[11px] text-slate-400 text-center">
            © 2024 Kelolaa · Sistem Akuntansi & Manajemen Usaha UMKM
          </p>
        </footer>
      </div>
    </div>
  );
}
