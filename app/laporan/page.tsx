'use client';

import { useState } from 'react';
import { AppLayout } from '@/components/layout/AppLayout';
import { PageHeader, ChartCard, SectionCard, MetricTrend } from '@/components/ui/Cards';
import { Button } from '@/components/ui/Button';
import { formatRupiah } from '@/lib/format';
import { reportCards, performaKeuangan, distribusiPengeluaran } from '@/data/reports';
import {
  TrendingUp, ArrowLeftRight, Scale, ShoppingCart, Package,
  Clock, AlertCircle, Boxes, Download, FileSpreadsheet,
  CalendarDays, ChevronRight, Eye,
} from 'lucide-react';
import {
  LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer,
  CartesianGrid, PieChart, Pie, Cell, Legend,
} from 'recharts';

const iconMap: Record<string, React.ReactNode> = {
  TrendingUp: <TrendingUp size={18} />,
  ArrowLeftRight: <ArrowLeftRight size={18} />,
  Scale: <Scale size={18} />,
  ShoppingCart: <ShoppingCart size={18} />,
  Package: <Package size={18} />,
  Clock: <Clock size={18} />,
  AlertCircle: <AlertCircle size={18} />,
  Boxes: <Boxes size={18} />,
};

const colorMap: Record<string, string> = {
  '#16A34A': 'bg-green-50',
  '#2563EB': 'bg-blue-50',
  '#7C3AED': 'bg-violet-50',
  '#F59E0B': 'bg-amber-50',
  '#EC4899': 'bg-pink-50',
  '#EF4444': 'bg-red-50',
  '#F97316': 'bg-orange-50',
  '#0891B2': 'bg-cyan-50',
};

export default function LaporanPage() {
  const [jenis, setJenis] = useState('');

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white border border-slate-100 rounded-xl shadow-lg p-3 text-xs">
          <p className="font-semibold text-slate-700 mb-1">{label}</p>
          {payload.map((p: any) => (
            <p key={p.dataKey} style={{ color: p.color }}>
              {p.name}: {formatRupiah(p.value)}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <AppLayout>
      <PageHeader
        title="Laporan"
        subtitle="Pusat laporan keuangan dan insight bisnis Anda."
        action={
          <div className="flex gap-2 flex-wrap">
            <Button variant="outline" icon={<Download size={14} />} size="sm">
              Export PDF
            </Button>
            <Button variant="outline" icon={<FileSpreadsheet size={14} />} size="sm">
              Export Excel
            </Button>
          </div>
        }
      />

      {/* Filter bar */}
      <div className="flex flex-wrap gap-3 mb-6 p-4 bg-white rounded-2xl border border-slate-100 shadow-sm">
        <div className="flex items-center gap-2 flex-1 min-w-[180px]">
          <CalendarDays size={15} className="text-slate-400 flex-shrink-0" />
          <div className="flex gap-2 flex-1">
            <input type="date" defaultValue="2024-05-01"
              className="flex-1 px-3 py-2 text-sm border border-slate-200 rounded-xl bg-slate-50 focus:outline-none focus:ring-2 focus:ring-green-500/30"
              aria-label="Tanggal mulai" />
            <span className="self-center text-slate-400 text-xs">–</span>
            <input type="date" defaultValue="2024-05-31"
              className="flex-1 px-3 py-2 text-sm border border-slate-200 rounded-xl bg-slate-50 focus:outline-none focus:ring-2 focus:ring-green-500/30"
              aria-label="Tanggal akhir" />
          </div>
        </div>
        <select
          value={jenis}
          onChange={(e) => setJenis(e.target.value)}
          className="px-3 py-2 text-sm border border-slate-200 rounded-xl bg-slate-50 focus:outline-none focus:ring-2 focus:ring-green-500/30 text-slate-600"
          aria-label="Jenis laporan"
        >
          <option value="">Semua Laporan</option>
          {reportCards.map((r) => <option key={r.id} value={r.id}>{r.judul}</option>)}
        </select>
      </div>

      {/* Report Cards Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-3 mb-6">
        {reportCards.map((r) => (
          <button
            key={r.id}
            className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4 text-left hover:shadow-md hover:border-green-100 transition-all group"
          >
            <div className="flex items-start justify-between mb-3">
              <div
                className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 ${colorMap[r.color] ?? 'bg-slate-50'}`}
                style={{ color: r.color }}
              >
                {iconMap[r.icon]}
              </div>
              <ChevronRight size={14} className="text-slate-300 group-hover:text-green-500 group-hover:translate-x-0.5 transition-all" />
            </div>
            <p className="text-sm font-semibold text-slate-800 mb-1">{r.judul}</p>
            <p className="text-[11px] text-slate-400 leading-relaxed line-clamp-2">{r.deskripsi}</p>
            <p className="text-[10px] text-slate-400 mt-2 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 inline-block" />
              {r.periode}
            </p>
          </button>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4 mb-4">
        {/* Performa Keuangan */}
        <ChartCard
          title="Ringkasan Performa Keuangan"
          subtitle="Jan – Mei 2024"
          className="xl:col-span-2"
        >
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={performaKeuangan}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" vertical={false} />
              <XAxis dataKey="bulan" tick={{ fontSize: 11, fill: '#94A3B8' }} tickLine={false} axisLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#94A3B8' }} tickLine={false} axisLine={false}
                tickFormatter={(v) => `${(v / 1000000).toFixed(0)}jt`} width={38} />
              <Tooltip content={<CustomTooltip />} />
              <Legend wrapperStyle={{ fontSize: 11 }} />
              <Line type="monotone" dataKey="pendapatan" name="Pendapatan" stroke="#16A34A"
                strokeWidth={2.5} dot={{ r: 4, fill: '#16A34A' }} activeDot={{ r: 6 }} />
              <Line type="monotone" dataKey="labaBersih" name="Laba Bersih" stroke="#2563EB"
                strokeWidth={2} strokeDasharray="5 3" dot={{ r: 3, fill: '#2563EB' }} />
            </LineChart>
          </ResponsiveContainer>
          <div className="grid grid-cols-3 gap-4 mt-4 pt-4 border-t border-slate-50">
            <MetricTrend label="Total Pendapatan" value="Rp 125,7 Jt" trend="+18,6% vs April" positive />
            <MetricTrend label="Laba Bersih" value="Rp 32,4 Jt" trend="+16,3% vs April" positive />
            <MetricTrend label="Margin Laba" value="25,8%" trend="+0,7% vs April" positive />
          </div>
        </ChartCard>

        {/* Distribusi Pengeluaran */}
        <div className="space-y-4">
          <ChartCard title="Distribusi Pengeluaran" subtitle="Mei 2024">
            <ResponsiveContainer width="100%" height={160}>
              <PieChart>
                <Pie data={distribusiPengeluaran} cx="50%" cy="50%"
                  innerRadius={45} outerRadius={70} paddingAngle={3} dataKey="value">
                  {distribusiPengeluaran.map((e, i) => <Cell key={i} fill={e.color} />)}
                </Pie>
                <Tooltip formatter={(v) => `${v}%`} />
              </PieChart>
            </ResponsiveContainer>
            <div className="mt-2 space-y-1.5">
              {distribusiPengeluaran.map((d) => (
                <div key={d.name} className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full" style={{ backgroundColor: d.color }} />
                    <span className="text-slate-600">{d.name}</span>
                  </div>
                  <span className="font-semibold text-slate-800">{d.value}%</span>
                </div>
              ))}
            </div>
          </ChartCard>

          {/* Insight mini cards */}
          <div className="grid grid-cols-2 gap-2">
            {[
              { label: 'Laba Bersih', value: 'Rp 32,4 Jt', color: 'text-green-600' },
              { label: 'Margin', value: '25,8%', color: 'text-blue-600' },
              { label: 'Pengeluaran Ops', value: 'Rp 7,7 Jt', color: 'text-slate-700' },
              { label: 'Pertumbuhan', value: '+18,6%', color: 'text-green-600' },
            ].map((m) => (
              <div key={m.label} className="bg-white border border-slate-100 rounded-xl p-3">
                <p className="text-[10px] text-slate-500 mb-0.5">{m.label}</p>
                <p className={`text-sm font-bold ${m.color}`}>{m.value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Report Table */}
      <SectionCard title="Ringkasan Laporan" noPadding>
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead>
              <tr className="border-b border-slate-100">
                {['Laporan', 'Periode', 'Status', 'Terakhir Dibuat', 'Aksi'].map((h) => (
                  <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider whitespace-nowrap">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {reportCards.map((r) => (
                <tr key={r.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2.5">
                      <div
                        className={`w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 ${colorMap[r.color] ?? 'bg-slate-50'}`}
                        style={{ color: r.color }}
                      >
                        <span className="[&>*]:w-3.5 [&>*]:h-3.5">{iconMap[r.icon]}</span>
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-slate-800">{r.judul}</p>
                        <p className="text-[10px] text-slate-400 line-clamp-1 max-w-[180px]">{r.deskripsi}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-xs text-slate-500 whitespace-nowrap">{r.periode}</td>
                  <td className="px-4 py-3">
                    <span className="inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full bg-green-50 text-green-700">
                      <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
                      {r.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-xs text-slate-500 whitespace-nowrap">{r.terakhirDibuat}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1">
                      <button className="flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                        <Eye size={12} /> Lihat
                      </button>
                      <button className="flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-slate-500 hover:bg-slate-100 rounded-lg transition-colors">
                        <Download size={12} /> Unduh
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SectionCard>
    </AppLayout>
  );
}
