'use client';

import { useState } from 'react';
import { AppLayout } from '@/components/layout/AppLayout';
import { PageHeader, StatCard, ChartCard, SectionCard } from '@/components/ui/Cards';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { formatRupiah } from '@/lib/format';
import { pergerakanStokMingguan } from '@/data/products';
import { Plus, ArrowUpCircle, ArrowDownCircle, ClipboardList, AlertTriangle, Package } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend } from 'recharts';

const stokPergerakan = [
  { id: '1', tanggal: '31 Mei 2024', produk: 'Kipas Angin Miyako 16"', jenis: 'Masuk', gudang: 'Gudang Utama', jumlah: 50, referensi: 'PO-2024-0098', sisaStok: 120 },
  { id: '2', tanggal: '30 Mei 2024', produk: 'Rice Cooker Cosmos 1.8L', jenis: 'Keluar', gudang: 'Gudang Utama', jumlah: 15, referensi: 'SO-2024-0078', sisaStok: 55 },
  { id: '3', tanggal: '29 Mei 2024', produk: 'Blender Philips HR2115', jenis: 'Keluar', gudang: 'Gudang Utama', jumlah: 10, referensi: 'SO-2024-0075', sisaStok: 40 },
  { id: '4', tanggal: '28 Mei 2024', produk: 'Susu UHT Ultra 1L', jenis: 'Masuk', gudang: 'Gudang Cabang', jumlah: 100, referensi: 'PO-2024-0096', sisaStok: 130 },
  { id: '5', tanggal: '27 Mei 2024', produk: 'Minyak Goreng 2L', jenis: 'Keluar', gudang: 'Gudang Utama', jumlah: 20, referensi: 'SO-2024-0072', sisaStok: 18 },
  { id: '6', tanggal: '26 Mei 2024', produk: 'Teh Celup SariWangi 25s', jenis: 'Keluar', gudang: 'Gudang Cabang', jumlah: 12, referensi: 'SO-2024-0070', sisaStok: 8 },
];

export default function StokPage() {
  const [modalMasuk, setModalMasuk] = useState(false);
  const [modalKeluar, setModalKeluar] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (setOpen: (v: boolean) => void) => {
    setLoading(true);
    setTimeout(() => { setLoading(false); setOpen(false); }, 1000);
  };

  return (
    <AppLayout>
      <PageHeader
        title="Stok"
        subtitle="Pantau pergerakan stok dan ketersediaan barang."
        action={
          <div className="flex gap-2 flex-wrap">
            <Button icon={<ArrowUpCircle size={14} />} onClick={() => setModalMasuk(true)}>
              Stok Masuk
            </Button>
            <Button variant="outline" icon={<ArrowDownCircle size={14} />} onClick={() => setModalKeluar(true)}>
              Stok Keluar
            </Button>
            <Button variant="ghost" icon={<ClipboardList size={14} />}>
              Stok Opname
            </Button>
          </div>
        }
      />

      {/* Summary */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-6">
        <StatCard label="Total Stok" value="358 pcs" icon={<Package size={16} />} iconColor="#2563EB" />
        <StatCard label="Stok Masuk (Mei)" value="150 pcs" trend="+22 vs April" trendPositive icon={<ArrowUpCircle size={16} />} iconColor="#16A34A" />
        <StatCard label="Stok Keluar (Mei)" value="257 pcs" icon={<ArrowDownCircle size={16} />} iconColor="#F59E0B" />
        <StatCard label="Stok Menipis" value="12 Produk" icon={<AlertTriangle size={16} />} iconColor="#EF4444" />
        <StatCard label="Out of Stock" value="1 Produk" icon={<AlertTriangle size={16} />} iconColor="#DC2626" />
      </div>

      {/* Chart */}
      <ChartCard title="Stok Masuk vs Stok Keluar" subtitle="Per Minggu — Mei 2024" className="mb-4">
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={pergerakanStokMingguan} barGap={6}>
            <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" vertical={false} />
            <XAxis dataKey="minggu" tick={{ fontSize: 11, fill: '#94A3B8' }} tickLine={false} axisLine={false} />
            <YAxis tick={{ fontSize: 11, fill: '#94A3B8' }} tickLine={false} axisLine={false} />
            <Tooltip contentStyle={{ borderRadius: 12, border: '1px solid #F1F5F9', fontSize: 12 }} />
            <Legend wrapperStyle={{ fontSize: 11 }} />
            <Bar dataKey="masuk" name="Stok Masuk" fill="#16A34A" radius={[4, 4, 0, 0]} />
            <Bar dataKey="keluar" name="Stok Keluar" fill="#F59E0B" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>

      {/* Table Pergerakan */}
      <SectionCard title="Riwayat Pergerakan Stok" noPadding>
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead>
              <tr className="border-b border-slate-100">
                {['Tanggal', 'Produk', 'Jenis', 'Gudang', 'Jumlah', 'Referensi', 'Sisa Stok'].map((h) => (
                  <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider whitespace-nowrap">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {stokPergerakan.map((row) => (
                <tr key={row.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="px-4 py-3 text-xs text-slate-500 whitespace-nowrap">{row.tanggal}</td>
                  <td className="px-4 py-3 text-xs font-medium text-slate-800 whitespace-nowrap">{row.produk}</td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    <span className={`inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full ${row.jenis === 'Masuk' ? 'bg-green-50 text-green-700' : 'bg-amber-50 text-amber-700'}`}>
                      {row.jenis === 'Masuk' ? <ArrowUpCircle size={11} /> : <ArrowDownCircle size={11} />}
                      {row.jenis}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-xs text-slate-500 whitespace-nowrap">{row.gudang}</td>
                  <td className="px-4 py-3 text-xs font-semibold whitespace-nowrap">
                    <span className={row.jenis === 'Masuk' ? 'text-green-600' : 'text-amber-600'}>
                      {row.jenis === 'Masuk' ? '+' : '-'}{row.jumlah}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-xs text-blue-600 font-medium whitespace-nowrap">{row.referensi}</td>
                  <td className="px-4 py-3 text-xs font-semibold text-slate-800 whitespace-nowrap">{row.sisaStok}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SectionCard>

      {/* Modal Stok Masuk */}
      <Modal open={modalMasuk} onClose={() => setModalMasuk(false)} title="Stok Masuk" size="sm"
        footer={
          <>
            <Button variant="outline" onClick={() => setModalMasuk(false)}>Batal</Button>
            <Button onClick={() => handleSubmit(setModalMasuk)} loading={loading}>Simpan</Button>
          </>
        }
      >
        <div className="space-y-4">
          {['Tanggal', 'Produk', 'Gudang', 'Jumlah', 'Referensi (PO / Manual)', 'Catatan'].map((f) => (
            <div key={f}>
              <label className="block text-xs font-medium text-slate-700 mb-1.5">{f}</label>
              <input placeholder={f} className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-xl bg-slate-50 focus:outline-none focus:ring-2 focus:ring-green-500/30" aria-label={f} />
            </div>
          ))}
        </div>
      </Modal>

      {/* Modal Stok Keluar */}
      <Modal open={modalKeluar} onClose={() => setModalKeluar(false)} title="Stok Keluar" size="sm"
        footer={
          <>
            <Button variant="outline" onClick={() => setModalKeluar(false)}>Batal</Button>
            <Button onClick={() => handleSubmit(setModalKeluar)} loading={loading}>Simpan</Button>
          </>
        }
      >
        <div className="space-y-4">
          {['Tanggal', 'Produk', 'Gudang', 'Jumlah', 'Referensi (SO / Manual)', 'Catatan'].map((f) => (
            <div key={f}>
              <label className="block text-xs font-medium text-slate-700 mb-1.5">{f}</label>
              <input placeholder={f} className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-xl bg-slate-50 focus:outline-none focus:ring-2 focus:ring-green-500/30" aria-label={f} />
            </div>
          ))}
        </div>
      </Modal>
    </AppLayout>
  );
}
