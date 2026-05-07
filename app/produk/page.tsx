'use client';

import { useState } from 'react';
import { AppLayout } from '@/components/layout/AppLayout';
import { PageHeader, StatCard, ChartCard, SectionCard } from '@/components/ui/Cards';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { DataTable, type Column } from '@/components/tables/DataTable';
import { formatRupiah } from '@/lib/format';
import { products, stokPerKategori, pergerakanStokMingguan } from '@/data/products';
import type { Product } from '@/types';
import { Plus, Search, Package, Warehouse, AlertTriangle, DollarSign, BarChart2, Edit, Trash2 } from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
} from 'recharts';

export default function ProdukPage() {
  const [search, setSearch] = useState('');
  const [filterKategori, setFilterKategori] = useState('');
  const [filterGudang, setFilterGudang] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [selected, setSelected] = useState<Product | null>(null);

  const kategoriList = Array.from(new Set(products.map((p) => p.kategori)));
  const gudangList = Array.from(new Set(products.map((p) => p.gudang)));

  const filtered = products.filter((p) => {
    const matchSearch =
      !search ||
      p.nama.toLowerCase().includes(search.toLowerCase()) ||
      p.sku.toLowerCase().includes(search.toLowerCase());
    const matchKat = !filterKategori || p.kategori === filterKategori;
    const matchGud = !filterGudang || p.gudang === filterGudang;
    return matchSearch && matchKat && matchGud;
  });

  const totalNilai = products.reduce((acc, p) => acc + p.stok * p.hargaBeli, 0);
  const stokMenipis = products.filter((p) => p.status === 'hampir-habis').length;
  const outOfStock = products.filter((p) => p.status === 'out-of-stock').length;

  const columns: Column<Product>[] = [
    {
      key: 'nama',
      label: 'Produk',
      render: (row) => (
        <div>
          <p className="text-xs font-semibold text-slate-800">{row.nama}</p>
          <p className="text-[10px] text-slate-400">{row.sku}</p>
        </div>
      ),
    },
    {
      key: 'kategori',
      label: 'Kategori',
      render: (row) => <span className="text-xs text-slate-600">{row.kategori}</span>,
      hideOnMobile: true,
    },
    {
      key: 'stok',
      label: 'Stok',
      render: (row) => (
        <span className={`text-xs font-semibold ${row.stok === 0 ? 'text-red-500' : row.stok <= 20 ? 'text-amber-600' : 'text-slate-800'}`}>
          {row.stok} {row.satuan}
        </span>
      ),
    },
    {
      key: 'hargaBeli',
      label: 'Harga Beli',
      render: (row) => <span className="text-xs text-slate-600">{formatRupiah(row.hargaBeli)}</span>,
      hideOnMobile: true,
    },
    {
      key: 'hargaJual',
      label: 'Harga Jual',
      render: (row) => <span className="text-xs font-medium text-slate-800">{formatRupiah(row.hargaJual)}</span>,
      hideOnMobile: true,
    },
    {
      key: 'gudang',
      label: 'Gudang',
      render: (row) => <span className="text-xs text-slate-500">{row.gudang}</span>,
      hideOnMobile: true,
    },
    {
      key: 'status',
      label: 'Status',
      render: (row) => <StatusBadge status={row.status} size="sm" />,
    },
    {
      key: 'aksi',
      label: 'Aksi',
      render: () => (
        <div className="flex items-center gap-1">
          <button className="p-1.5 text-slate-400 hover:text-blue-500 hover:bg-blue-50 rounded-lg transition-colors" aria-label="Edit produk">
            <Edit size={13} />
          </button>
          <button className="p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors" aria-label="Hapus produk">
            <Trash2 size={13} />
          </button>
        </div>
      ),
    },
  ];

  return (
    <AppLayout>
      <PageHeader
        title="Produk"
        subtitle="Kelola daftar produk, harga, SKU, dan kategori."
        action={
          <Button icon={<Plus size={15} />} onClick={() => setModalOpen(true)}>
            Tambah Produk
          </Button>
        }
      />

      {/* Summary */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-6">
        <StatCard
          label="Total Produk"
          value="128 Produk"
          icon={<Package size={16} />}
          iconColor="#2563EB"
        />
        <StatCard
          label="Nilai Inventori"
          value={`Rp ${(totalNilai / 1000000).toFixed(1)} Jt`}
          icon={<DollarSign size={16} />}
          iconColor="#16A34A"
        />
        <StatCard
          label="Stok Menipis"
          value={`${stokMenipis} Produk`}
          icon={<AlertTriangle size={16} />}
          iconColor="#F59E0B"
        />
        <StatCard
          label="Gudang Aktif"
          value="3 Gudang"
          icon={<Warehouse size={16} />}
          iconColor="#7C3AED"
        />
        <StatCard
          label="Out of Stock"
          value={`${outOfStock} Produk`}
          icon={<BarChart2 size={16} />}
          iconColor="#EF4444"
        />
      </div>

      {/* Table */}
      <SectionCard noPadding className="mb-4">
        <div className="p-4 border-b border-slate-50 flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
            <input
              type="search"
              placeholder="Cari produk atau SKU..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-8 pr-4 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500/30 focus:border-green-400 transition-all"
              aria-label="Cari produk atau SKU"
            />
          </div>
          <div className="flex gap-2">
            <select
              value={filterKategori}
              onChange={(e) => setFilterKategori(e.target.value)}
              className="px-3 py-2 text-sm border border-slate-200 rounded-lg bg-slate-50 focus:outline-none focus:ring-2 focus:ring-green-500/30 text-slate-600"
              aria-label="Filter kategori"
            >
              <option value="">Semua Kategori</option>
              {kategoriList.map((k) => <option key={k} value={k}>{k}</option>)}
            </select>
            <select
              value={filterGudang}
              onChange={(e) => setFilterGudang(e.target.value)}
              className="px-3 py-2 text-sm border border-slate-200 rounded-lg bg-slate-50 focus:outline-none focus:ring-2 focus:ring-green-500/30 text-slate-600"
              aria-label="Filter gudang"
            >
              <option value="">Semua Gudang</option>
              {gudangList.map((g) => <option key={g} value={g}>{g}</option>)}
            </select>
          </div>
        </div>
        <DataTable
          columns={columns}
          data={filtered as unknown as Record<string, unknown>[]}
          onRowClick={(row) => setSelected(row as unknown as Product)}
          selectedId={selected?.id}
          getRowId={(row) => String((row as Record<string, unknown>).id)}
        />
      </SectionCard>

      {/* Bottom Charts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <ChartCard title="Pergerakan Stok Mingguan" subtitle="Masuk vs Keluar">
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={pergerakanStokMingguan} barGap={4}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" vertical={false} />
              <XAxis dataKey="minggu" tick={{ fontSize: 11, fill: '#94A3B8' }} tickLine={false} axisLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#94A3B8' }} tickLine={false} axisLine={false} />
              <Tooltip
                contentStyle={{ borderRadius: 12, border: '1px solid #F1F5F9', fontSize: 12 }}
              />
              <Bar dataKey="masuk" name="Stok Masuk" fill="#16A34A" radius={[4, 4, 0, 0]} />
              <Bar dataKey="keluar" name="Stok Keluar" fill="#F59E0B" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Distribusi Stok per Kategori">
          <div className="flex items-center gap-4">
            <ResponsiveContainer width="40%" height={150}>
              <PieChart>
                <Pie data={stokPerKategori} cx="50%" cy="50%" innerRadius={40} outerRadius={60} paddingAngle={3} dataKey="value">
                  {stokPerKategori.map((e, i) => <Cell key={i} fill={e.color} />)}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="flex-1 space-y-2">
              {stokPerKategori.map((k) => (
                <div key={k.name} className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full" style={{ backgroundColor: k.color }} />
                    <span className="text-slate-600">{k.name}</span>
                  </div>
                  <span className="font-semibold text-slate-800">{k.value} pcs</span>
                </div>
              ))}
            </div>
          </div>
        </ChartCard>
      </div>

      {/* Modal Tambah Produk */}
      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Tambah Produk"
        size="md"
        footer={
          <>
            <Button variant="outline" onClick={() => setModalOpen(false)}>Batal</Button>
            <Button onClick={() => { setLoading(true); setTimeout(() => { setLoading(false); setModalOpen(false); }, 1000); }} loading={loading}>
              Simpan Produk
            </Button>
          </>
        }
      >
        <div className="grid grid-cols-2 gap-4">
          {[
            { label: 'Nama Produk', span: 2, placeholder: 'Contoh: Kipas Angin Miyako 16"' },
            { label: 'SKU', span: 1, placeholder: 'Contoh: KIP-MY16' },
            { label: 'Kategori', span: 1, placeholder: 'Pilih kategori' },
            { label: 'Harga Beli', span: 1, placeholder: 'Rp 0' },
            { label: 'Harga Jual', span: 1, placeholder: 'Rp 0' },
            { label: 'Stok Awal', span: 1, placeholder: '0' },
            { label: 'Gudang', span: 1, placeholder: 'Pilih gudang' },
          ].map((f) => (
            <div key={f.label} className={f.span === 2 ? 'col-span-2' : 'col-span-1'}>
              <label className="block text-xs font-medium text-slate-700 mb-1.5">{f.label}</label>
              <input
                placeholder={f.placeholder}
                className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-xl bg-slate-50 focus:outline-none focus:ring-2 focus:ring-green-500/30 focus:border-green-400 transition-all"
                aria-label={f.label}
              />
            </div>
          ))}
        </div>
      </Modal>
    </AppLayout>
  );
}
