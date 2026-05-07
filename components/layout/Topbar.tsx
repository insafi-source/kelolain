'use client';

import { useState } from 'react';
import { Menu, Search, Bell, ChevronDown, CalendarDays, Command } from 'lucide-react';

interface TopbarProps {
  onMenuClick: () => void;
}

export function Topbar({ onMenuClick }: TopbarProps) {
  const [searchFocused, setSearchFocused] = useState(false);

  return (
    <header className="sticky top-0 z-20 bg-white border-b border-slate-100 h-16 flex items-center px-4 gap-3 shadow-[0_1px_3px_rgba(0,0,0,0.04)]">
      {/* Hamburger */}
      <button
        onClick={onMenuClick}
        className="lg:hidden p-2 rounded-lg text-slate-500 hover:text-slate-700 hover:bg-slate-100 transition-colors flex-shrink-0"
        aria-label="Buka menu navigasi"
      >
        <Menu size={20} />
      </button>

      {/* Search */}
      <div
        className={`relative flex-1 max-w-md transition-all ${
          searchFocused ? 'max-w-lg' : ''
        }`}
      >
        <Search
          size={15}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
        />
        <input
          type="search"
          placeholder="Cari transaksi, invoice, pelanggan..."
          onFocus={() => setSearchFocused(true)}
          onBlur={() => setSearchFocused(false)}
          className="w-full pl-9 pr-16 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-green-500/30 focus:border-green-400 focus:bg-white transition-all"
          aria-label="Cari transaksi, invoice, pelanggan, atau produk"
        />
        <div className="absolute right-2.5 top-1/2 -translate-y-1/2 hidden sm:flex items-center gap-0.5">
          <kbd className="flex items-center gap-0.5 px-1.5 py-0.5 text-[10px] text-slate-400 bg-slate-100 border border-slate-200 rounded font-mono">
            <Command size={8} /> K
          </kbd>
        </div>
      </div>

      {/* Spacer */}
      <div className="flex-1" />

      {/* Date Range — hidden on mobile */}
      <button className="hidden md:flex items-center gap-2 px-3 py-1.5 text-xs font-medium text-slate-600 bg-slate-50 border border-slate-200 rounded-lg hover:bg-slate-100 transition-colors flex-shrink-0">
        <CalendarDays size={14} className="text-slate-400" />
        <span>01 – 31 Mei 2024</span>
      </button>

      {/* Notification */}
      <button
        className="relative p-2 rounded-lg text-slate-500 hover:text-slate-700 hover:bg-slate-100 transition-colors flex-shrink-0"
        aria-label="5 notifikasi baru"
      >
        <Bell size={19} />
        <span
          className="absolute top-1 right-1 w-4 h-4 rounded-full bg-red-500 text-white text-[9px] font-bold flex items-center justify-center"
          aria-hidden="true"
        >
          5
        </span>
      </button>

      {/* User */}
      <button className="flex items-center gap-2 pl-1 pr-2 py-1.5 rounded-xl hover:bg-slate-50 transition-colors flex-shrink-0 group">
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
          A
        </div>
        <div className="hidden sm:block text-left">
          <p className="text-xs font-semibold text-slate-800 leading-tight">Ardiansyah</p>
          <p className="text-[10px] text-slate-400 leading-tight truncate max-w-[110px]">Toko Makmur Jaya</p>
        </div>
        <ChevronDown size={14} className="text-slate-400 hidden sm:block group-hover:text-slate-600 transition-colors" />
      </button>
    </header>
  );
}
