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
  Plus, Search, Package, Truck, Clock, CheckCircle, X, Download, CreditCard, Edit,
} from 'lucide-react';

const pembelianData = [
  { id: '1', nomor: 'PO-2024-0102', supplier: 'CV Sejahtera Abadi', tanggal: '2024-05-30', status: 'diterima' as const, statusBayar: 'dibayar' as const, total: 8450000 },
  { id: '2', nomor: 'PO-2024-0101', supplier: 'PT Nusantara Supplier', tanggal: '2024-05-28', status: 'diproses' as const, statusBayar: 'draft' as const, total: 15700000 },
  { id: '3', nomor: 'PO-2024-0100', supplier: 'CV Sejahtera Abadi', tanggal: '2024-05-25', status: 'diterima' as const, statusBayar: 'jatuh-tempo' as const, total: 6200000 },
  { id: '4', nomor: 'PO-2024-0099', supplier: 'UD Maju Makmur', tanggal: '2024-05-22', status: 'selesai' as const, statusBayar: 'dibayar' as const, total: 3800000 },
  { id: '5', nomor: 'PO-2024-0098', supplier: 'PT Nusantara Supplier', tanggal: '2024-05-20', status: 'draft' as const, statusBayar: 'draft' as const, total: 22100000 },
];

const tabs = [
  { id: 'semua', label: 'Semua' },
  { id: 'draft', label: 'Draft' },
  { id: 'diproses', label: 'Diproses' },
  { id: 'diterima', label: 'Diterima' },
  { id: 'selesai', label: 'Selesai' },
];

export default function PembelianPage() {
  const [activeTab, setActiveTab] = useState('semua');
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState<typeof pembelianData[0] | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const filtered = pembelianData.filter((p) => {
    const matchTab = activeTab === 'semua' || p.status === activeTab;
    const matchSearch = !search || p.nomor.toLowerCase().includes(search.toLowerCase()) || p.supplier.toLowerCase().includes(search.toLowerCase());
    return matchTab && matchSearch;
  });

  const totalPembelian = pembelianData.reduce((s, p) => s + p.total, 0);
  const belumDibayar = pembelianData.filter(p => p.statusBayar !== 'dibayar').reduce((s, p) => s + p.total, 0);
  const supplierAktif = new Set(pembelianData.map(p => p.supplier)).size;

  return (
    <AppLayout>
      <PageHeader
        title="Pembelian"
        subtitle="Kelola pembelian barang dan transaksi supplier."
        action={
          <Button icon={<Plus size={15} />} onClick={() => setModalOpen(true)}>
            Buat Pembelian
          </Button>
        }
      />

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
        <StatCard label="Total Pembelian" value={formatRupiah(totalPembelian)} icon={<Package size={16} />} iconColor="#16A34A" />
        <StatCard label="Belum Dibayar" value={formatRupiah(belumDibayar)} icon={<Clock size={16} />} iconColor="#F59E0B" />
        <StatCard label="Supplier Aktif" value={`${supplierAktif} supplier`} icon={<Truck size={16} />} iconColor="#2563EB" />
        <StatCard label="Barang Diterima" value={`${pembelianData.filter(p => p.status === 'diterima').length} PO`} icon={<CheckCircle size={16} />} iconColor="#7C3AED" />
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
                <input type="search" placeholder="Cari nomor PO atau supplier..."
                  value={search} onChange={(e) => setSearch(e.target.value)}
                  className="w-full pl-8 pr-4 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500/30"
                  aria-label="Cari pembelian" />
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="min-w-full">
                <thead>
                  <tr className="border-b border-slate-100">
                    {['No. PO', 'Supplier', 'Tanggal', 'Status', 'Pembayaran', 'Total', 'Aksi'].map((h) => (
                      <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider whitespace-nowrap">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {filtered.map((row) => (
                    <tr key={row.id} onClick={() => setSelected(row)}
                      className={`cursor-pointer transition-colors hover:bg-slate-50/80 ${selected?.id === row.id ? 'bg-green-50/60' : ''}`}>
                      <td className="px-4 py-3 text-xs font-semibold text-slate-800">{row.nomor}</td>
                      <td className="px-4 py-3 text-xs text-slate-700">{row.supplier}</td>
                      <td className="px-4 py-3 text-xs text-slate-500">{formatTanggal(row.tanggal)}</td>
                      <td className="px-4 py-3"><StatusBadge status={row.status} size="sm" /></td>
                      <td className="px-4 py-3"><StatusBadge status={row.statusBayar} size="sm" /></td>
                      <td className="px-4 py-3 text-xs font-semibold text-slate-800">{formatRupiah(row.total)}</td>
                      <td className="px-4 py-3">
                        <button className="p-1.5 text-slate-400 hover:text-blue-500 hover:bg-blue-50 rounded-lg transition-colors" aria-label="Edit pembelian">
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

        {selected && (
          <div className="w-full lg:w-80 flex-shrink-0">
            <div className="bg-white rounded-2xl border border-slate-100 shadow-sm sticky top-20">
              <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
                <div>
                  <p className="text-sm font-bold text-slate-900">{selected.nomor}</p>
                  <div className="flex gap-1 mt-1">
                    <StatusBadge status={selected.status} size="sm" />
                    <StatusBadge status={selected.statusBayar} size="sm" />
                  </div>
                </div>
                <button onClick={() => setSelected(null)} className="text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg p-1.5" aria-label="Tutup">
                  <X size={16} />
                </button>
              </div>
              <div className="p-5 space-y-3">
                <dl className="space-y-2">
                  {[
                    { label: 'Supplier', value: selected.supplier },
                    { label: 'Tanggal PO', value: formatTanggal(selected.tanggal) },
                    { label: 'Status Penerimaan', value: <StatusBadge status={selected.status} size="sm" /> },
                    { label: 'Status Pembayaran', value: <StatusBadge status={selected.statusBayar} size="sm" /> },
                  ].map((d) => (
                    <div key={d.label} className="flex justify-between items-center">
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
                {selected.statusBayar !== 'dibayar' && (
                  <Button size="sm" icon={<CreditCard size={13} />} className="w-full">Catat Pembayaran</Button>
                )}
                <Button variant="outline" size="sm" icon={<Download size={13} />} className="w-full">Unduh PDF</Button>
              </div>
            </div>
          </div>
        )}
      </div>

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Buat Pembelian" size="md"
        footer={
          <>
            <Button variant="outline" onClick={() => setModalOpen(false)}>Batal</Button>
            <Button onClick={() => { setLoading(true); setTimeout(() => { setLoading(false); setModalOpen(false); }, 1000); }} loading={loading}>Buat PO</Button>
          </>
        }
      >
        <div className="space-y-4">
          {['Supplier', 'Tanggal PO'].map((f, i) => (
            <div key={f}>
              <label className="block text-xs font-medium text-slate-700 mb-1.5">{f}</label>
              <input type={i === 1 ? 'date' : 'text'} placeholder={f}
                className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-xl bg-slate-50 focus:outline-none focus:ring-2 focus:ring-green-500/30"
                aria-label={f} />
            </div>
          ))}
          <div>
            <p className="text-xs font-medium text-slate-700 mb-2">Produk yang Dibeli</p>
            <div className="bg-slate-50 rounded-xl p-3 space-y-2">
              <div className="grid grid-cols-12 gap-2">
                <input placeholder="Nama produk" className="col-span-6 px-3 py-2 text-xs border border-slate-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-green-500/30" aria-label="Nama produk" />
                <input placeholder="Qty" type="number" className="col-span-2 px-3 py-2 text-xs border border-slate-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-green-500/30" aria-label="Qty" />
                <input placeholder="Harga" type="number" className="col-span-4 px-3 py-2 text-xs border border-slate-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-green-500/30" aria-label="Harga beli" />
              </div>
              <button className="text-xs text-green-600 hover:text-green-700 font-medium flex items-center gap-1">
                <Plus size={12} /> Tambah item
              </button>
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1.5">Catatan</label>
            <textarea rows={3} placeholder="Catatan pembelian (opsional)"
              className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-xl bg-slate-50 focus:outline-none focus:ring-2 focus:ring-green-500/30 resize-none"
              aria-label="Catatan pembelian" />
          </div>
        </div>
      </Modal>
    </AppLayout>
  );
}
