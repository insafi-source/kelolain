'use client';

import { useState } from 'react';
import { AppLayout } from '@/components/layout/AppLayout';
import { PageHeader, StatCard, SectionCard } from '@/components/ui/Cards';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { Button } from '@/components/ui/Button';
import { Tabs } from '@/components/ui/Tabs';
import { Modal } from '@/components/ui/Modal';
import { formatRupiah, formatTanggal } from '@/lib/format';
import {
  Plus, Search, ShoppingCart, TrendingUp,
  Banknote, RefreshCcw, X, Send, Download, Edit,
} from 'lucide-react';

const penjualanData = [
  { id: '1', nomor: 'SO-2024-0078', pelanggan: 'Sari Indah', tanggal: '2024-05-31', status: 'diproses' as const, total: 3750000 },
  { id: '2', nomor: 'SO-2024-0077', pelanggan: 'Budi Santoso', tanggal: '2024-05-30', status: 'selesai' as const, total: 12500000 },
  { id: '3', nomor: 'SO-2024-0076', pelanggan: 'Toko Sejahtera', tanggal: '2024-05-29', status: 'selesai' as const, total: 5800000 },
  { id: '4', nomor: 'SO-2024-0075', pelanggan: 'Mitra Abadi', tanggal: '2024-05-28', status: 'draft' as const, total: 2200000 },
  { id: '5', nomor: 'SO-2024-0074', pelanggan: 'Nusantara Mart', tanggal: '2024-05-27', status: 'dibatalkan' as const, total: 4500000 },
  { id: '6', nomor: 'SO-2024-0073', pelanggan: 'CV Sejahtera', tanggal: '2024-05-25', status: 'selesai' as const, total: 8900000 },
];

const tabs = [
  { id: 'semua', label: 'Semua' },
  { id: 'draft', label: 'Draft' },
  { id: 'diproses', label: 'Diproses' },
  { id: 'selesai', label: 'Selesai' },
  { id: 'dibatalkan', label: 'Dibatalkan' },
];

export default function PenjualanPage() {
  const [activeTab, setActiveTab] = useState('semua');
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState<typeof penjualanData[0] | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const filtered = penjualanData.filter((p) => {
    const matchTab = activeTab === 'semua' || p.status === activeTab;
    const matchSearch = !search || p.nomor.toLowerCase().includes(search.toLowerCase()) || p.pelanggan.toLowerCase().includes(search.toLowerCase());
    return matchTab && matchSearch;
  });

  const totalPenjualan = penjualanData.reduce((s, p) => s + p.total, 0);
  const totalSelesai = penjualanData.filter(p => p.status === 'selesai').reduce((s, p) => s + p.total, 0);

  return (
    <AppLayout>
      <PageHeader
        title="Penjualan"
        subtitle="Kelola pesanan penjualan dan transaksi pelanggan Anda."
        action={
          <Button icon={<Plus size={15} />} onClick={() => setModalOpen(true)}>
            Buat Penjualan
          </Button>
        }
      />

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
        <StatCard label="Total Penjualan" value={formatRupiah(totalPenjualan)} trend="+18,6% vs April" trendPositive icon={<ShoppingCart size={16} />} iconColor="#16A34A" />
        <StatCard label="Pesanan Baru" value="3" subtitle="bulan ini" icon={<TrendingUp size={16} />} iconColor="#2563EB" />
        <StatCard label="Penjualan Tunai" value={formatRupiah(totalSelesai)} icon={<Banknote size={16} />} iconColor="#F59E0B" />
        <StatCard label="Retur Penjualan" value="0" subtitle="tidak ada retur" icon={<RefreshCcw size={16} />} iconColor="#94A3B8" />
      </div>

      <div className="flex gap-4">
        <div className={`flex-1 min-w-0 ${selected ? 'hidden lg:block' : ''}`}>
          <SectionCard noPadding>
            <div className="p-4 border-b border-slate-50 space-y-3">
              <div className="overflow-x-auto">
                <Tabs tabs={tabs} activeTab={activeTab} onChange={setActiveTab} />
              </div>
              <div className="relative">
                <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                <input
                  type="search"
                  placeholder="Cari nomor transaksi atau pelanggan..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full pl-8 pr-4 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500/30"
                  aria-label="Cari penjualan"
                />
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="min-w-full">
                <thead>
                  <tr className="border-b border-slate-100">
                    {['No. Transaksi', 'Pelanggan', 'Tanggal', 'Status', 'Total', 'Aksi'].map((h) => (
                      <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider whitespace-nowrap">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {filtered.map((row) => (
                    <tr
                      key={row.id}
                      onClick={() => setSelected(row)}
                      className={`cursor-pointer transition-colors hover:bg-slate-50/80 ${selected?.id === row.id ? 'bg-green-50/60' : ''}`}
                    >
                      <td className="px-4 py-3 text-xs font-semibold text-slate-800">{row.nomor}</td>
                      <td className="px-4 py-3 text-xs text-slate-700">{row.pelanggan}</td>
                      <td className="px-4 py-3 text-xs text-slate-500">{formatTanggal(row.tanggal)}</td>
                      <td className="px-4 py-3"><StatusBadge status={row.status} size="sm" /></td>
                      <td className="px-4 py-3 text-xs font-semibold text-slate-800">{formatRupiah(row.total)}</td>
                      <td className="px-4 py-3">
                        <button className="p-1.5 text-slate-400 hover:text-blue-500 hover:bg-blue-50 rounded-lg transition-colors" aria-label="Edit penjualan">
                          <Edit size={13} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </SectionCard>
        </div>

        {/* Detail Panel */}
        {selected && (
          <div className="w-full lg:w-80 flex-shrink-0">
            <div className="bg-white rounded-2xl border border-slate-100 shadow-sm sticky top-20">
              <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
                <div>
                  <p className="text-sm font-bold text-slate-900">{selected.nomor}</p>
                  <StatusBadge status={selected.status} size="sm" />
                </div>
                <button onClick={() => setSelected(null)} className="text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg p-1.5" aria-label="Tutup">
                  <X size={16} />
                </button>
              </div>
              <div className="p-5 space-y-3">
                <dl className="space-y-2">
                  {[
                    { label: 'Pelanggan', value: selected.pelanggan },
                    { label: 'Tanggal', value: formatTanggal(selected.tanggal) },
                    { label: 'Status', value: <StatusBadge status={selected.status} size="sm" /> },
                  ].map((d) => (
                    <div key={d.label} className="flex justify-between">
                      <dt className="text-xs text-slate-500">{d.label}</dt>
                      <dd className="text-xs font-medium text-slate-800">{d.value}</dd>
                    </div>
                  ))}
                </dl>
                <div className="border-t border-slate-50 pt-3">
                  <div className="flex justify-between text-sm font-bold">
                    <span className="text-slate-700">Total</span>
                    <span className="text-slate-900">{formatRupiah(selected.total)}</span>
                  </div>
                </div>
              </div>
              <div className="px-5 pb-5 flex flex-col gap-2">
                <Button size="sm" icon={<Send size={13} />} className="w-full">Kirim ke Pelanggan</Button>
                <div className="grid grid-cols-2 gap-2">
                  <Button variant="outline" size="sm" icon={<Download size={13} />}>Unduh PDF</Button>
                  <Button variant="outline" size="sm" icon={<Edit size={13} />}>Ubah Status</Button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Modal Buat Penjualan */}
      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Buat Penjualan Baru" size="md"
        footer={
          <>
            <Button variant="outline" onClick={() => setModalOpen(false)}>Batal</Button>
            <Button variant="secondary" onClick={() => { setLoading(true); setTimeout(() => { setLoading(false); setModalOpen(false); }, 1000); }} loading={loading}>Simpan Draft</Button>
            <Button onClick={() => { setLoading(true); setTimeout(() => { setLoading(false); setModalOpen(false); }, 1000); }} loading={loading}>Buat Penjualan</Button>
          </>
        }
      >
        <div className="space-y-4">
          {[
            { label: 'Pelanggan', placeholder: 'Pilih pelanggan' },
            { label: 'Tanggal', type: 'date' },
          ].map((f) => (
            <div key={f.label}>
              <label className="block text-xs font-medium text-slate-700 mb-1.5">{f.label}</label>
              <input type={f.type ?? 'text'} placeholder={f.placeholder}
                className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-xl bg-slate-50 focus:outline-none focus:ring-2 focus:ring-green-500/30"
                aria-label={f.label} />
            </div>
          ))}
          <div>
            <p className="text-xs font-medium text-slate-700 mb-2">Produk</p>
            <div className="bg-slate-50 rounded-xl p-3 space-y-2">
              <div className="grid grid-cols-12 gap-2">
                <input placeholder="Nama produk" className="col-span-6 px-3 py-2 text-xs border border-slate-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-green-500/30" aria-label="Nama produk" />
                <input placeholder="Qty" type="number" className="col-span-2 px-3 py-2 text-xs border border-slate-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-green-500/30" aria-label="Kuantitas" />
                <input placeholder="Harga" type="number" className="col-span-4 px-3 py-2 text-xs border border-slate-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-green-500/30" aria-label="Harga" />
              </div>
              <button className="text-xs text-green-600 hover:text-green-700 font-medium flex items-center gap-1">
                <Plus size={12} /> Tambah item
              </button>
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1.5">Catatan</label>
            <textarea rows={3} placeholder="Catatan penjualan (opsional)"
              className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-xl bg-slate-50 focus:outline-none focus:ring-2 focus:ring-green-500/30 resize-none"
              aria-label="Catatan penjualan" />
          </div>
        </div>
      </Modal>
    </AppLayout>
  );
}
