import { cn } from '@/lib/format';
import type { StatusBadgeType } from '@/types';

interface StatusBadgeProps {
  status: StatusBadgeType;
  size?: 'sm' | 'md';
}

const statusConfig: Record<StatusBadgeType, { label: string; className: string }> = {
  dibayar: { label: 'Dibayar', className: 'bg-green-50 text-green-700 border border-green-200' },
  terkirim: { label: 'Terkirim', className: 'bg-blue-50 text-blue-700 border border-blue-200' },
  draft: { label: 'Draft', className: 'bg-slate-100 text-slate-600 border border-slate-200' },
  'jatuh-tempo': { label: 'Jatuh Tempo', className: 'bg-amber-50 text-amber-700 border border-amber-200' },
  terlambat: { label: 'Terlambat', className: 'bg-red-50 text-red-700 border border-red-200' },
  aman: { label: 'Aman', className: 'bg-green-50 text-green-700 border border-green-200' },
  'hampir-habis': { label: 'Hampir Habis', className: 'bg-amber-50 text-amber-700 border border-amber-200' },
  'out-of-stock': { label: 'Out of Stock', className: 'bg-red-50 text-red-700 border border-red-200' },
  aktif: { label: 'Aktif', className: 'bg-green-50 text-green-700 border border-green-200' },
  nonaktif: { label: 'Nonaktif', className: 'bg-slate-100 text-slate-500 border border-slate-200' },
  diproses: { label: 'Diproses', className: 'bg-blue-50 text-blue-700 border border-blue-200' },
  selesai: { label: 'Selesai', className: 'bg-green-50 text-green-700 border border-green-200' },
  dibatalkan: { label: 'Dibatalkan', className: 'bg-red-50 text-red-600 border border-red-200' },
  diterima: { label: 'Diterima', className: 'bg-green-50 text-green-700 border border-green-200' },
};

export function StatusBadge({ status, size = 'md' }: StatusBadgeProps) {
  const config = statusConfig[status] ?? { label: status, className: 'bg-slate-100 text-slate-600' };

  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full font-medium',
        size === 'sm' ? 'px-2 py-0.5 text-xs' : 'px-2.5 py-1 text-xs',
        config.className
      )}
    >
      {config.label}
    </span>
  );
}
