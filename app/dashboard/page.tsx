'use client';

import { AppLayout } from '@/components/layout/AppLayout';
import { PageHeader, StatCard, ChartCard, SectionCard } from '@/components/ui/Cards';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { formatRupiah } from '@/lib/format';
import {
  salesTrendDataFixed,
  kategoriPenjualan,
  aktivitasTerbaru,
  produkTerlaris,
  tagihanJatuhTempo,
} from '@/data/dashboard';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
  Legend,
} from 'recharts';
import {
  TrendingUp,
  TrendingDown,
  FileText,
  AlertCircle,
  Package,
  Wallet,
  ArrowUpRight,
  ArrowDownRight,
} from 'lucide-react';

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

export default function DashboardPage() {
  // Sampled data for chart (every 5 days)
  const chartData = salesTrendDataFixed.filter((_, i) => i % 3 === 0 || i === 30);

  return (
    <AppLayout>
      <PageHeader
        title="Dashboard"
        subtitle="Pantau kondisi bisnis Anda dalam satu tempat."
      />

      {/* Summary Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-3 mb-6">
        <StatCard
          label="Penjualan Bulan Ini"
          value="Rp 125,7 Jt"
          trend="+18,6% vs April"
          trendPositive
          icon={<TrendingUp size={16} />}
          iconColor="#16A34A"
        />
        <StatCard
          label="Laba Bersih"
          value="Rp 32,4 Jt"
          trend="+16,3% vs April"
          trendPositive
          icon={<TrendingUp size={16} />}
          iconColor="#2563EB"
        />
        <StatCard
          label="Invoice Belum Dibayar"
          value="Rp 28,7 Jt"
          subtitle="8 invoice"
          icon={<FileText size={16} />}
          iconColor="#F59E0B"
        />
        <StatCard
          label="Pengeluaran"
          value="Rp 45,2 Jt"
          trend="-5,2% vs April"
          trendPositive={false}
          icon={<TrendingDown size={16} />}
          iconColor="#EF4444"
        />
        <StatCard
          label="Piutang"
          value="Rp 28,7 Jt"
          subtitle="2 invoice"
          icon={<AlertCircle size={16} />}
          iconColor="#7C3AED"
        />
        <StatCard
          label="Stok Menipis"
          value="12 Produk"
          link={{ label: 'Lihat detail' }}
          icon={<Package size={16} />}
          iconColor="#F97316"
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4 mb-4">
        {/* Sales Trend */}
        <ChartCard
          title="Tren Penjualan"
          subtitle="1 – 31 Mei 2024"
          className="xl:col-span-2"
          action={
            <div className="flex items-center gap-3 text-[10px] text-slate-500">
              <span className="flex items-center gap-1">
                <span className="inline-block w-6 h-0.5 bg-green-500 rounded" />
                Mei 2024
              </span>
              <span className="flex items-center gap-1">
                <span className="inline-block w-6 border-t-2 border-dashed border-slate-300" />
                April 2024
              </span>
            </div>
          }
        >
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={chartData} margin={{ top: 5, right: 5, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" vertical={false} />
              <XAxis
                dataKey="label"
                tick={{ fontSize: 10, fill: '#94A3B8' }}
                tickLine={false}
                axisLine={false}
              />
              <YAxis
                tick={{ fontSize: 10, fill: '#94A3B8' }}
                tickLine={false}
                axisLine={false}
                tickFormatter={(v) => `${(v / 1000000).toFixed(0)}jt`}
                width={38}
              />
              <Tooltip content={<CustomTooltip />} />
              <Line
                type="monotone"
                dataKey="penjualan"
                name="Mei 2024"
                stroke="#16A34A"
                strokeWidth={2.5}
                dot={false}
                activeDot={{ r: 5, fill: '#16A34A' }}
              />
              <Line
                type="monotone"
                dataKey="sebelumnya"
                name="April 2024"
                stroke="#CBD5E1"
                strokeWidth={1.5}
                strokeDasharray="4 3"
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
          <div className="grid grid-cols-2 gap-3 mt-4 pt-4 border-t border-slate-50">
            <div>
              <p className="text-xs text-slate-500">Total Penjualan</p>
              <p className="text-lg font-bold text-slate-900">Rp 125.750.000</p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Rata-rata / Hari</p>
              <p className="text-lg font-bold text-slate-900">Rp 4.056.452</p>
            </div>
          </div>
        </ChartCard>

        {/* Category Pie */}
        <ChartCard title="Kategori Penjualan" subtitle="Distribusi Mei 2024">
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie
                data={kategoriPenjualan}
                cx="50%"
                cy="50%"
                innerRadius={55}
                outerRadius={80}
                paddingAngle={3}
                dataKey="value"
              >
                {kategoriPenjualan.map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip formatter={(v) => `${v}%`} />
            </PieChart>
          </ResponsiveContainer>
          <div className="mt-2 space-y-1.5">
            {kategoriPenjualan.map((k) => (
              <div key={k.name} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: k.color }} />
                  <span className="text-slate-600">{k.name}</span>
                </div>
                <span className="font-semibold text-slate-800">{k.value}%</span>
              </div>
            ))}
          </div>
        </ChartCard>
      </div>

      {/* Kas Summary */}
      <div className="mb-4">
        <SectionCard
          title="Ringkasan Kas"
          action={
            <a href="/kas-bank" className="text-xs text-green-600 hover:text-green-700 font-medium">
              Lihat detail →
            </a>
          }
        >
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl">
              <div className="w-9 h-9 bg-green-100 rounded-xl flex items-center justify-center flex-shrink-0">
                <Wallet size={16} className="text-green-600" />
              </div>
              <div>
                <p className="text-xs text-slate-500">Saldo Kas</p>
                <p className="text-base font-bold text-slate-900">Rp 12.450.000</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl">
              <div className="w-9 h-9 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
                <Wallet size={16} className="text-blue-600" />
              </div>
              <div>
                <p className="text-xs text-slate-500">Saldo Bank</p>
                <p className="text-base font-bold text-slate-900">Rp 78.650.000</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 bg-green-50 rounded-xl border border-green-100">
              <div className="w-9 h-9 bg-green-200 rounded-xl flex items-center justify-center flex-shrink-0">
                <Wallet size={16} className="text-green-700" />
              </div>
              <div>
                <p className="text-xs text-green-600">Total Saldo</p>
                <p className="text-base font-bold text-green-700">Rp 91.100.000</p>
              </div>
            </div>
          </div>
        </SectionCard>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        {/* Aktivitas Terbaru */}
        <SectionCard title="Aktivitas Terbaru" className="xl:col-span-1">
          <div className="space-y-3">
            {aktivitasTerbaru.map((item) => (
              <div key={item.id} className="flex items-start gap-3">
                <div
                  className={`w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5 ${
                    item.isPositive ? 'bg-green-50' : 'bg-red-50'
                  }`}
                >
                  {item.isPositive ? (
                    <ArrowUpRight size={14} className="text-green-600" />
                  ) : (
                    <ArrowDownRight size={14} className="text-red-500" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-slate-700 leading-snug line-clamp-2">{item.deskripsi}</p>
                  <div className="flex items-center justify-between mt-0.5">
                    <span
                      className={`text-xs font-semibold ${item.isPositive ? 'text-green-600' : 'text-red-500'}`}
                    >
                      {item.isPositive ? '+' : '-'}{formatRupiah(item.nominal)}
                    </span>
                    <span className="text-[10px] text-slate-400">{item.waktu}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </SectionCard>

        {/* Produk Terlaris */}
        <SectionCard title="Produk Terlaris" subtitle="Mei 2024" className="xl:col-span-1">
          <div className="space-y-2.5">
            {produkTerlaris.map((p) => (
              <div key={p.rank} className="flex items-center gap-3">
                <span
                  className={`w-6 h-6 rounded-lg flex items-center justify-center text-xs font-bold flex-shrink-0 ${
                    p.rank === 1
                      ? 'bg-amber-100 text-amber-700'
                      : p.rank === 2
                      ? 'bg-slate-100 text-slate-600'
                      : 'bg-slate-50 text-slate-500'
                  }`}
                >
                  {p.rank}
                </span>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-medium text-slate-800 truncate">{p.nama}</p>
                  <p className="text-[10px] text-slate-400">{p.unit} unit</p>
                </div>
                <p className="text-xs font-semibold text-slate-700 flex-shrink-0">{formatRupiah(p.total)}</p>
              </div>
            ))}
          </div>
        </SectionCard>

        {/* Tagihan Jatuh Tempo */}
        <SectionCard title="Tagihan Jatuh Tempo" className="xl:col-span-1">
          <div className="space-y-2.5">
            {tagihanJatuhTempo.map((t) => (
              <div key={t.nomor} className="flex items-center gap-3">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5 mb-0.5">
                    <p className="text-xs font-semibold text-slate-700">{t.nomor}</p>
                    <StatusBadge status={t.status} size="sm" />
                  </div>
                  <p className="text-[10px] text-slate-400 truncate">{t.pelanggan} · {t.keterangan}</p>
                </div>
                <p className="text-xs font-bold text-slate-800 flex-shrink-0">{formatRupiah(t.total)}</p>
              </div>
            ))}
          </div>
        </SectionCard>
      </div>
    </AppLayout>
  );
}
