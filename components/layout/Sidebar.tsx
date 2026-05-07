'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/format';
import { Logo } from '@/components/ui/Logo';
import {
  LayoutDashboard,
  ShoppingCart,
  FileText,
  Package,
  Receipt,
  Boxes,
  Tag,
  Landmark,
  BarChart3,
  Users,
  Settings,
  UserCircle,
  Store,
  ChevronDown,
  X,
} from 'lucide-react';

const menuItems = [
  { label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { label: 'Penjualan', href: '/penjualan', icon: ShoppingCart },
  { label: 'Invoice', href: '/invoice', icon: FileText },
  { label: 'Pembelian', href: '/pembelian', icon: Package },
  { label: 'Pengeluaran', href: '/pengeluaran', icon: Receipt },
  { label: 'Stok', href: '/stok', icon: Boxes },
  { label: 'Produk', href: '/produk', icon: Tag },
  { label: 'Kas & Bank', href: '/kas-bank', icon: Landmark },
  { label: 'Laporan', href: '/laporan', icon: BarChart3 },
  { label: 'Kontak', href: '/kontak', icon: UserCircle },
  { label: 'Pengguna', href: '/pengguna', icon: Users },
  { label: 'Pengaturan', href: '/pengaturan', icon: Settings },
];

interface SidebarProps {
  mobileOpen?: boolean;
  onClose?: () => void;
}

export function Sidebar({ mobileOpen = false, onClose }: SidebarProps) {
  const pathname = usePathname();

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="flex items-center justify-between px-4 h-16 border-b border-slate-100 flex-shrink-0">
        <Logo />
        {/* Close button on mobile */}
        {onClose && (
          <button
            onClick={onClose}
            className="lg:hidden p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100"
            aria-label="Tutup menu"
          >
            <X size={18} />
          </button>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto py-3 px-2.5">
        <ul className="space-y-0.5" role="list">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href || pathname.startsWith(item.href + '/');
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={onClose}
                  className={cn(
                    'flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150',
                    isActive
                      ? 'bg-green-50 text-green-700 border border-green-100'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-slate-800'
                  )}
                  aria-current={isActive ? 'page' : undefined}
                >
                  <Icon
                    size={17}
                    className={cn(
                      'flex-shrink-0 transition-colors',
                      isActive ? 'text-green-600' : 'text-slate-400'
                    )}
                  />
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Business Card */}
      <div className="p-3 flex-shrink-0">
        <div className="bg-slate-50 border border-slate-100 rounded-xl p-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <Store size={15} className="text-green-600" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-semibold text-slate-800 truncate">Toko Makmur Jaya</p>
                <p className="text-[10px] text-slate-500">Full Access</p>
              </div>
            </div>
            <button className="text-slate-400 hover:text-slate-600 transition-colors flex-shrink-0" aria-label="Ganti bisnis">
              <ChevronDown size={14} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden lg:flex flex-col w-56 bg-white border-r border-slate-100 fixed inset-y-0 left-0 z-30">
        <SidebarContent />
      </aside>

      {/* Mobile drawer */}
      <>
        {/* Overlay */}
        {mobileOpen && (
          <div
            className="lg:hidden fixed inset-0 z-40 bg-slate-900/40 backdrop-blur-sm"
            onClick={onClose}
            aria-hidden="true"
          />
        )}

        {/* Drawer */}
        <aside
          className={cn(
            'lg:hidden fixed inset-y-0 left-0 z-50 w-64 bg-white border-r border-slate-100 shadow-xl transition-transform duration-300',
            mobileOpen ? 'translate-x-0' : '-translate-x-full'
          )}
        >
          <SidebarContent />
        </aside>
      </>
    </>
  );
}
