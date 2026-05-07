'use client';

import { useState } from 'react';
import { AppLayout } from '@/components/layout/AppLayout';
import { PageHeader, StatCard, ChartCard, SectionCard } from '@/components/ui/Cards';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { formatRupiah, formatTanggal } from '@/lib/format';
import { Plus, Search, Receipt, Users, Megaphone, Wrench, Edit, Trash2, Paperclip } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';

const pengeluaranData = [
  { id: '1', tanggal: '2024-05-31', kategori: 'Operasional', deskripsi: 'Biaya Listrik Mei 2024', akun: 'BCA Operasional', jumlah: 1250000, bukti: true },
  { id: '2', tanggal: '2024-05-27', kategori: 'Gaji & Upah', deskripsi: 'Gaji Karyawan Mei 2024', akun: 'Mandiri Bisnis', jumlah: 18500000, bukti: true },
  { id: '3', tanggal: '2024-05-25', kategori: 'Pemasaran', deskripsi: 'Iklan Media Sosial', akun: 'BCA Operasional', jumlah: 800000, bukti: false },
  { id: '4', tanggal: '2024-05-22', kategori: 'Operasional', deskripsi: 'Pembelian Alat Tulis Kantor', akun: 'Kas Utama', jumlah: 350000, bukti: true },
  { id: '5', tanggal: '2024-05-20', kategori: 'Operasional', deskripsi: 'Biaya Telekomunikasi', akun: 'BCA Operasional', jumlah: 450000, bukti: false },
  { id: '6', tanggal: '2024-05-15', kategori: 'Persediaan', deskripsi: 'Pembelian Kemasan & Packing', akun: 'Kas Utama', jumlah: 2200000, bukti: true },
  { id: '7', tanggal: '2024-05-10', kategori: 'Pemasaran', deskripsi: 'Cetak Brosur Promosi', akun: 'Kas Utama', jumlah: 650000, bukti: false },
  { id: '8', tanggal: '2024-05-05', kategori: 'Operasional', deskripsi: 'Servis AC Toko', akun: 'BCA Operasional', jumlah: 750000, bukti: true },
];

const distribusiPengeluaran = [
  { name: 'Gaji & Upah', value: 18500000, color: '#16A34A' },
  { name: 'Persediaan', value: 2200000, color: '#2563EB' },
  { name: 'Operasional', value: 2800000, color: '#7C3AED' },
  { name: 'Pemasaran', value: 1450000, color: '#F59E0B' },
];

const kategoriIcon: Record<string, React.ReactNode> = {
  'Operasional': <Wrench size={12} />,
  'Gaji & Upah': <Users size={12} />,
  'Pemasaran': <Megaphone size={12} />,
  'Persediaan': <Receipt size={12} />,
};

const kategoriColor: Record<string, string> = {
  'Operasional': 'bg-violet-50 text-violet-700',
  'Gaji & Upah': 'bg-green-50 text-green-700',
  'Pemasaran': 'bg-amber-50 text-amber-700',
  'Persediaan': 'bg-blue-50 text-blue-700',
};

export default function PengeluaranPage() {
  const [search, setSearch] = useState('');
  const [filterKat, setFilterKat] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const kategoriList = Array.from(new Set(pengeluaranData.map(p => p.kategori)));

  const filtered = pengeluaranData.filter((p) => {
    const matchSearch = !search || p.deskripsi.toLowerCase().includes(search.toLowerCase()) || p.kategori.toLowerCase().includes(search.toLowerCase());
    const matchKat = !filterKat || p.kategori === filterKat;
    return matchSearch && matchKat;
  });

  const totalPengeluaran = pengeluaranData.reduce((s, p) => s + p.jumlah, 0);
  const totalOps = pengeluaranData.filter(p => p.kategori === 'Operasional').reduce((s, p) => s + p.jumlah, 0);
  const totalGaji = pengeluaranData.filter(p => p.kategori === 'Gaji & Upah').reduce((s, p) => s + p.jumlah, 0);
  const totalPemasaran = pengeluaranData.filter(p => p.kategori === 'Pemasaran').reduce((s, p) => s + p.jumlah, 0);

  return (
    <AppLayout>
      <PageHeader
        title="Pengeluaran"
        subtitle="Catat dan pantau biaya operasional bisnis Anda."
        action={
          <Button icon={<Plus size={15} />} onClick={() => setModalOpen(true)}>
            Catat Pengeluaran
          </Button>
        }
      />

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
        <StatCard label="Pengeluaran Bulan Ini" value={formatRupiah(totalPengeluaran)} trend="-5,2% vs April" trendPositive icon={<Receipt size={16} />} iconColor="#EF4444" />
        <StatCard label="Operasional" value={formatRupiah(totalOps)} icon={<Wrench size={16} />} iconColor="#7C3AED" />
        <StatCard label="Gaji & Upah" value={formatRupiah(totalGaji)} icon={<Users size={16} />} iconColor="#16A34A" />
        <StatCard label="Pemasaran" value={formatRupiah(totalPemasaran)} icon={<Megaphone size={16} />} iconColor="#F59E0B" />
      </div>

      {/* Chart */}
      <ChartCard title="Distribusi Pengeluaran" subtitle="Mei 2024" className="mb-4">
        <div className="flex flex-col sm:flex-row items-center gap-4">
          <ResponsiveContainer width="100%" height={180} className="sm:max-w-[280px]">
            <PieChart>
              <Pie data={distribusiPengeluaran} cx="50%" cy="50%" innerRadius={50} outerRadius={75} paddingAngle={3} dataKey="value">
                {distribusiPengeluaran.map((e, i) => <Cell key={i} fill={e.color} />)}
              </Pie>
              <Tooltip formatter={(v: number) => formatRupiah(v)} />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex-1 w-full space-y-2">
            {distribusiPengeluaran.map((d) => (
              <div key={d.name} className="flex items-center gap-3">
                <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: d.color }} />
                <span className="text-xs text-slate-600 flex-1">{d.name}</span>
                <span className="text-xs font-semibold text-slate-800">{formatRupiah(d.value)}</span>
                <span className="text-[10px] text-slate-400 w-10 text-right">
                  {Math.round((d.value / totalPengeluaran) * 100)}%
                </span>
              </div>
            ))}
          </div>
        </div>
      </ChartCard>

      {/* Table */}
      <SectionCard noPadding>
        <div className="p-4 border-b border-slate-50 flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
            <input type="search" placeholder="Cari pengeluaran..." value={search} onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-8 pr-4 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500/30"
              aria-label="Cari pengeluaran" />
          </div>
          <select value={filterKat} onChange={(e) => setFilterKat(e.target.value)}
            className="px-3 py-2 text-sm border border-slate-200 rounded-lg bg-slate-50 focus:outline-none focus:ring-2 focus:ring-green-500/30 text-slate-600"
            aria-label="Filter kategori">
            <option value="">Semua Kategori</option>
            {kategoriList.map((k) => <option key={k}>{k}</option>)}
          </select>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead>
              <tr className="border-b border-slate-100">
                {['Tanggal', 'Kategori', 'Deskripsi', 'Akun', 'Jumlah', 'Bukti', 'Aksi'].map((h) => (
                  <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filtered.map((row) => (
                <tr key={row.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="px-4 py-3 text-xs text-slate-500 whitespace-nowrap">{formatTanggal(row.tanggal)}</td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full ${kategoriColor[row.kategori] ?? 'bg-slate-100 text-slate-600'}`}>
                      {kategoriIcon[row.kategori]} {row.kategori}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-xs text-slate-700 max-w-[200px] truncate">{row.deskripsi}</td>
                  <td className="px-4 py-3 text-xs text-slate-500 whitespace-nowrap">{row.akun}</td>
                  <td className="px-4 py-3 text-xs font-semibold text-red-500 whitespace-nowrap">-{formatRupiah(row.jumlah)}</td>
                  <td className="px-4 py-3">
                    {row.bukti ? (
                      <button className="flex items-center gap-1 text-xs text-blue-600 hover:text-blue-700 font-medium" aria-label="Lihat bukti">
                        <Paperclip size={12} /> Lihat
                      </button>
                    ) : (
                      <span className="text-xs text-slate-300">–</span>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex gap-1">
                      <button className="p-1.5 text-slate-400 hover:text-blue-500 hover:bg-blue-50 rounded-lg transition-colors" aria-label="Edit pengeluaran"><Edit size={13} /></button>
                      <button className="p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors" aria-label="Hapus pengeluaran"><Trash2 size={13} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SectionCard>

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Catat Pengeluaran" size="sm"
        footer={
          <>
            <Button variant="outline" onClick={() => setModalOpen(false)}>Batal</Button>
            <Button onClick={() => { setLoading(true); setTimeout(() => { setLoading(false); setModalOpen(false); }, 1000); }} loading={loading}>Simpan</Button>
          </>
        }
      >
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1.5">Tanggal</label>
            <input type="date" className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-xl bg-slate-50 focus:outline-none focus:ring-2 focus:ring-green-500/30" aria-label="Tanggal pengeluaran" />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1.5">Kategori</label>
            <select className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-xl bg-slate-50 focus:outline-none focus:ring-2 focus:ring-green-500/30" aria-label="Kategori pengeluaran">
              {['Operasional', 'Gaji & Upah', 'Pemasaran', 'Persediaan', 'Lainnya'].map(k => <option key={k}>{k}</option>)}
            </select>
          </div>
          {['Deskripsi', 'Nominal'].map((f) => (
            <div key={f}>
              <label className="block text-xs font-medium text-slate-700 mb-1.5">{f}</label>
              <input placeholder={f} type={f === 'Nominal' ? 'number' : 'text'}
                className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-xl bg-slate-50 focus:outline-none focus:ring-2 focus:ring-green-500/30"
                aria-label={f} />
            </div>
          ))}
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1.5">Akun</label>
            <select className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-xl bg-slate-50 focus:outline-none focus:ring-2 focus:ring-green-500/30" aria-label="Akun pembayaran">
              {['Kas Utama', 'BCA Operasional', 'Mandiri Bisnis'].map(a => <option key={a}>{a}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1.5">Upload Bukti (opsional)</label>
            <div className="border-2 border-dashed border-slate-200 rounded-xl p-4 text-center hover:border-green-300 transition-colors cursor-pointer">
              <Paperclip size={18} className="text-slate-300 mx-auto mb-1" />
              <p className="text-xs text-slate-400">Klik untuk upload foto/file bukti</p>
            </div>
          </div>
        </div>
      </Modal>
    </AppLayout>
  );
}
