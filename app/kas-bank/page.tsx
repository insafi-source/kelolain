'use client';

import { useState } from 'react';
import { AppLayout } from '@/components/layout/AppLayout';
import { PageHeader, StatCard, ChartCard, SectionCard } from '@/components/ui/Cards';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { formatRupiah, formatTanggal } from '@/lib/format';
import { accounts, transactions, arusKasData, transakseMendatang } from '@/data/cashBank';
import { Plus, ArrowLeftRight, RefreshCw, MoreVertical, Wallet, Building, ArrowUpRight, ArrowDownRight, TrendingUp } from 'lucide-react';
import {
  ComposedChart,
  Bar,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Legend,
} from 'recharts';

export default function KasBankPage() {
  const [modalOpen, setModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const totalSaldo = accounts.reduce((a, acc) => a + acc.saldo, 0);
  const totalKas = accounts.filter((a) => a.tipe === 'kas').reduce((s, a) => s + a.saldo, 0);
  const totalBank = accounts.filter((a) => a.tipe === 'bank').reduce((s, a) => s + a.saldo, 0);

  return (
    <AppLayout>
      <PageHeader
        title="Kas & Bank"
        subtitle="Kelola kas dan rekening untuk memantau arus keuangan bisnis Anda."
        action={
          <div className="flex gap-2 flex-wrap">
            <Button icon={<Plus size={14} />} onClick={() => setModalOpen(true)}>
              Tambah Transaksi
            </Button>
            <Button variant="outline" icon={<ArrowLeftRight size={14} />}>
              Transfer Antar Akun
            </Button>
            <Button variant="ghost" icon={<RefreshCw size={14} />}>
              Rekonsiliasi
            </Button>
          </div>
        }
      />

      {/* Summary */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-6">
        <StatCard label="Total Saldo" value={formatRupiah(totalSaldo)} icon={<Wallet size={16} />} iconColor="#16A34A" className="col-span-2 md:col-span-1" />
        <StatCard label="Saldo Kas" value={formatRupiah(totalKas)} icon={<Wallet size={16} />} iconColor="#2563EB" />
        <StatCard label="Saldo Bank" value={formatRupiah(totalBank)} icon={<Building size={16} />} iconColor="#7C3AED" />
        <StatCard label="Pemasukan Bulan Ini" value="Rp 125,7 Jt" trend="+18,6% vs April" trendPositive icon={<ArrowUpRight size={16} />} iconColor="#16A34A" />
        <StatCard label="Pengeluaran Bulan Ini" value="Rp 45,2 Jt" trend="-5,2% vs April" trendPositive={false} icon={<ArrowDownRight size={16} />} iconColor="#EF4444" />
      </div>

      {/* Akun Cards + Arus Kas */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4 mb-4">
        {/* Akun Cards */}
        <div className="xl:col-span-1 space-y-3">
          <h3 className="text-sm font-semibold text-slate-800 px-0.5">Akun Kas & Bank</h3>
          {accounts.map((acc) => (
            <div key={acc.id} className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-2.5">
                  <div
                    className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: `${acc.color}15` }}
                  >
                    {acc.tipe === 'kas' ? (
                      <Wallet size={16} style={{ color: acc.color }} />
                    ) : (
                      <Building size={16} style={{ color: acc.color }} />
                    )}
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-slate-800">{acc.nama}</p>
                    {acc.tipe === 'bank' && (
                      <p className="text-[10px] text-slate-400">{(acc as any).noRekening}</p>
                    )}
                  </div>
                </div>
                <button className="text-slate-400 hover:text-slate-600 p-1 rounded-lg hover:bg-slate-100 transition-colors" aria-label="Opsi akun">
                  <MoreVertical size={14} />
                </button>
              </div>
              <p className="text-xl font-bold text-slate-900 mb-3">{formatRupiah(acc.saldo)}</p>
              <div className="flex gap-2">
                <Button size="sm" className="flex-1" variant="outline">Transaksi</Button>
                <Button size="sm" className="flex-1" variant="ghost">Transfer</Button>
              </div>
            </div>
          ))}
        </div>

        {/* Arus Kas Chart */}
        <div className="xl:col-span-2 space-y-4">
          <ChartCard title="Arus Kas" subtitle="Jan – Mei 2024">
            <ResponsiveContainer width="100%" height={220}>
              <ComposedChart data={arusKasData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" vertical={false} />
                <XAxis dataKey="bulan" tick={{ fontSize: 11, fill: '#94A3B8' }} tickLine={false} axisLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#94A3B8' }} tickLine={false} axisLine={false} tickFormatter={(v) => `${(v / 1000000).toFixed(0)}jt`} width={38} />
                <Tooltip
                  contentStyle={{ borderRadius: 12, border: '1px solid #F1F5F9', fontSize: 12 }}
                  formatter={(v: number) => formatRupiah(v)}
                />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Bar dataKey="pemasukan" name="Pemasukan" fill="#16A34A" radius={[4, 4, 0, 0]} />
                <Bar dataKey="pengeluaran" name="Pengeluaran" fill="#FCA5A5" radius={[4, 4, 0, 0]} />
                <Line type="monotone" dataKey="saldo" name="Saldo" stroke="#0F172A" strokeWidth={2} dot={{ r: 4, fill: '#0F172A' }} />
              </ComposedChart>
            </ResponsiveContainer>
          </ChartCard>

          {/* Rekonsiliasi + Mendatang */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <SectionCard title="Rekonsiliasi">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-2xl font-bold text-slate-900">87%</p>
                    <p className="text-xs text-slate-500">cocok dari 124 transaksi</p>
                  </div>
                  <div className="w-14 h-14">
                    <svg viewBox="0 0 56 56" className="w-full h-full -rotate-90">
                      <circle cx="28" cy="28" r="22" fill="none" stroke="#F1F5F9" strokeWidth="6" />
                      <circle
                        cx="28" cy="28" r="22"
                        fill="none" stroke="#16A34A" strokeWidth="6"
                        strokeDasharray={`${(87 / 100) * 138.2} 138.2`}
                        strokeLinecap="round"
                      />
                    </svg>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="bg-green-50 rounded-lg p-2">
                    <p className="text-slate-500">Cocok</p>
                    <p className="font-bold text-green-700">108</p>
                  </div>
                  <div className="bg-red-50 rounded-lg p-2">
                    <p className="text-slate-500">Selisih</p>
                    <p className="font-bold text-red-600">Rp 850.000</p>
                  </div>
                </div>
                <Button size="sm" variant="outline" className="w-full">Buka Rekonsiliasi</Button>
              </div>
            </SectionCard>

            <SectionCard title="Transaksi Mendatang">
              <div className="space-y-2.5">
                {transakseMendatang.map((t, i) => (
                  <div key={i} className="flex items-center gap-2.5">
                    <div className="w-7 h-7 bg-red-50 rounded-lg flex items-center justify-center flex-shrink-0">
                      <ArrowDownRight size={13} className="text-red-400" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-medium text-slate-800 truncate">{t.nama}</p>
                      <p className="text-[10px] text-slate-400">{t.tanggal}</p>
                    </div>
                    <p className="text-xs font-semibold text-red-500 flex-shrink-0">-{formatRupiah(t.nominal)}</p>
                  </div>
                ))}
              </div>
            </SectionCard>
          </div>
        </div>
      </div>

      {/* Transaksi Table */}
      <SectionCard title="Transaksi Terbaru" noPadding>
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead>
              <tr className="border-b border-slate-100">
                {['Tanggal', 'Akun', 'Deskripsi', 'Kategori', 'Referensi', 'Masuk', 'Keluar', 'Saldo'].map((h) => (
                  <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {transactions.map((t) => (
                <tr key={t.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="px-4 py-3 text-xs text-slate-500 whitespace-nowrap">{formatTanggal(t.tanggal)}</td>
                  <td className="px-4 py-3 text-xs font-medium text-slate-700 whitespace-nowrap">{t.akun}</td>
                  <td className="px-4 py-3 text-xs text-slate-600 max-w-[200px] truncate">{t.deskripsi}</td>
                  <td className="px-4 py-3 text-xs text-slate-500 whitespace-nowrap">{t.kategori}</td>
                  <td className="px-4 py-3 text-xs text-blue-600 font-medium whitespace-nowrap">{t.referensi}</td>
                  <td className="px-4 py-3 text-xs font-semibold text-green-600 whitespace-nowrap">
                    {t.masuk > 0 ? formatRupiah(t.masuk) : '–'}
                  </td>
                  <td className="px-4 py-3 text-xs font-semibold text-red-500 whitespace-nowrap">
                    {t.keluar > 0 ? formatRupiah(t.keluar) : '–'}
                  </td>
                  <td className="px-4 py-3 text-xs font-bold text-slate-900 whitespace-nowrap">{formatRupiah(t.saldo)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SectionCard>

      {/* Modal Tambah Transaksi */}
      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Tambah Transaksi" size="sm"
        footer={
          <>
            <Button variant="outline" onClick={() => setModalOpen(false)}>Batal</Button>
            <Button onClick={() => { setLoading(true); setTimeout(() => { setLoading(false); setModalOpen(false); }, 1000); }} loading={loading}>
              Simpan
            </Button>
          </>
        }
      >
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1.5">Tanggal</label>
            <input type="date" className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-xl bg-slate-50 focus:outline-none focus:ring-2 focus:ring-green-500/30" aria-label="Tanggal transaksi" />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1.5">Akun</label>
            <select className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-xl bg-slate-50 focus:outline-none focus:ring-2 focus:ring-green-500/30" aria-label="Pilih akun">
              {accounts.map((a) => <option key={a.id}>{a.nama}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1.5">Tipe</label>
            <div className="flex gap-2">
              {['Pemasukan', 'Pengeluaran'].map((t) => (
                <label key={t} className="flex-1 flex items-center gap-2 p-3 border border-slate-200 rounded-xl cursor-pointer hover:bg-slate-50">
                  <input type="radio" name="tipe" value={t} className="accent-green-600" defaultChecked={t === 'Pemasukan'} />
                  <span className="text-sm text-slate-700">{t}</span>
                </label>
              ))}
            </div>
          </div>
          {['Kategori', 'Nominal', 'Deskripsi'].map((f) => (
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
