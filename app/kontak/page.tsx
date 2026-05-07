'use client';

import { useState } from 'react';
import { AppLayout } from '@/components/layout/AppLayout';
import { PageHeader, StatCard, SectionCard } from '@/components/ui/Cards';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { Button } from '@/components/ui/Button';
import { Tabs } from '@/components/ui/Tabs';
import { Modal } from '@/components/ui/Modal';
import { DataTable, type Column } from '@/components/tables/DataTable';
import { formatRupiah } from '@/lib/format';
import { contacts } from '@/data/contacts';
import type { Contact } from '@/types';
import {
  Plus, Search, Users, UserCheck, Truck,
  TrendingUp, TrendingDown, X, Phone, Mail,
  MapPin, FileText, ShoppingCart, Edit, Trash2,
} from 'lucide-react';

const tabs = [
  { id: 'semua', label: 'Semua' },
  { id: 'pelanggan', label: 'Pelanggan' },
  { id: 'supplier', label: 'Supplier' },
];

export default function KontakPage() {
  const [activeTab, setActiveTab] = useState('semua');
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState<Contact | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const filtered = contacts.filter((c) => {
    const matchTab =
      activeTab === 'semua' ||
      (activeTab === 'pelanggan' && c.tipe === 'Pelanggan') ||
      (activeTab === 'supplier' && c.tipe === 'Supplier');
    const matchSearch =
      !search ||
      c.nama.toLowerCase().includes(search.toLowerCase()) ||
      c.email.toLowerCase().includes(search.toLowerCase());
    return matchTab && matchSearch;
  });

  const totalPiutang = contacts.reduce((s, c) => s + c.piutang, 0);
  const totalUtang = contacts.reduce((s, c) => s + c.utang, 0);
  const jumlahPelanggan = contacts.filter((c) => c.tipe === 'Pelanggan').length;
  const jumlahSupplier = contacts.filter((c) => c.tipe === 'Supplier').length;

  const columns: Column<Contact>[] = [
    {
      key: 'nama',
      label: 'Nama',
      render: (row) => (
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-slate-200 to-slate-300 flex items-center justify-center text-xs font-bold text-slate-600 flex-shrink-0">
            {row.nama.charAt(0)}
          </div>
          <div>
            <p className="text-xs font-semibold text-slate-800">{row.nama}</p>
            <p className="text-[10px] text-slate-400">{row.email}</p>
          </div>
        </div>
      ),
    },
    {
      key: 'tipe',
      label: 'Tipe',
      render: (row) => (
        <span className={`inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full ${
          row.tipe === 'Pelanggan'
            ? 'bg-blue-50 text-blue-700'
            : 'bg-purple-50 text-purple-700'
        }`}>
          {row.tipe === 'Pelanggan' ? <UserCheck size={10} /> : <Truck size={10} />}
          {row.tipe}
        </span>
      ),
    },
    {
      key: 'telepon',
      label: 'Telepon',
      render: (row) => <span className="text-xs text-slate-500">{row.telepon}</span>,
      hideOnMobile: true,
    },
    {
      key: 'piutang',
      label: 'Piutang',
      render: (row) => (
        <span className={`text-xs font-semibold ${row.piutang > 0 ? 'text-amber-600' : 'text-slate-400'}`}>
          {row.piutang > 0 ? formatRupiah(row.piutang) : '–'}
        </span>
      ),
      hideOnMobile: true,
    },
    {
      key: 'utang',
      label: 'Utang',
      render: (row) => (
        <span className={`text-xs font-semibold ${row.utang > 0 ? 'text-red-500' : 'text-slate-400'}`}>
          {row.utang > 0 ? formatRupiah(row.utang) : '–'}
        </span>
      ),
      hideOnMobile: true,
    },
    {
      key: 'totalTransaksi',
      label: 'Total Transaksi',
      render: (row) => <span className="text-xs font-medium text-slate-700">{formatRupiah(row.totalTransaksi)}</span>,
      hideOnMobile: true,
    },
    {
      key: 'aksi',
      label: 'Aksi',
      render: () => (
        <div className="flex items-center gap-1">
          <button className="p-1.5 text-slate-400 hover:text-blue-500 hover:bg-blue-50 rounded-lg transition-colors" aria-label="Edit kontak">
            <Edit size={13} />
          </button>
          <button className="p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors" aria-label="Hapus kontak">
            <Trash2 size={13} />
          </button>
        </div>
      ),
    },
  ];

  return (
    <AppLayout>
      <PageHeader
        title="Kontak"
        subtitle="Kelola data pelanggan dan supplier dalam satu tempat."
        action={
          <Button icon={<Plus size={15} />} onClick={() => setModalOpen(true)}>
            Tambah Kontak
          </Button>
        }
      />

      {/* Summary */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-6">
        <StatCard label="Total Kontak" value={String(contacts.length)} icon={<Users size={16} />} iconColor="#2563EB" />
        <StatCard label="Pelanggan" value={String(jumlahPelanggan)} icon={<UserCheck size={16} />} iconColor="#16A34A" />
        <StatCard label="Supplier" value={String(jumlahSupplier)} icon={<Truck size={16} />} iconColor="#7C3AED" />
        <StatCard label="Piutang Kontak" value={formatRupiah(totalPiutang)} icon={<TrendingUp size={16} />} iconColor="#F59E0B" />
        <StatCard label="Utang Kontak" value={formatRupiah(totalUtang)} icon={<TrendingDown size={16} />} iconColor="#EF4444" />
      </div>

      <div className="flex gap-4">
        {/* Table */}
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
                  placeholder="Cari nama, email kontak..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full pl-8 pr-4 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500/30 focus:border-green-400"
                  aria-label="Cari kontak"
                />
              </div>
            </div>
            <DataTable
              columns={columns}
              data={filtered as unknown as Record<string, unknown>[]}
              onRowClick={(row) => setSelected(row as unknown as Contact)}
              selectedId={selected?.id}
              getRowId={(row) => String((row as Record<string, unknown>).id)}
              emptyMessage="Tidak ada kontak ditemukan."
            />
          </SectionCard>
        </div>

        {/* Detail Panel */}
        {selected && (
          <div className="w-full lg:w-80 xl:w-96 flex-shrink-0">
            <div className="bg-white rounded-2xl border border-slate-100 shadow-sm sticky top-20">
              {/* Header */}
              <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center text-white font-bold text-sm">
                    {selected.nama.charAt(0)}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-900">{selected.nama}</p>
                    <span className={`inline-flex items-center gap-1 text-[10px] font-medium px-1.5 py-0.5 rounded-full ${
                      selected.tipe === 'Pelanggan' ? 'bg-blue-50 text-blue-700' : 'bg-purple-50 text-purple-700'
                    }`}>
                      {selected.tipe}
                    </span>
                  </div>
                </div>
                <button
                  onClick={() => setSelected(null)}
                  className="text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg p-1.5"
                  aria-label="Tutup detail"
                >
                  <X size={16} />
                </button>
              </div>

              {/* Info */}
              <div className="p-5 space-y-3">
                {[
                  { icon: <Mail size={13} />, label: 'Email', value: selected.email },
                  { icon: <Phone size={13} />, label: 'Telepon', value: selected.telepon },
                  { icon: <MapPin size={13} />, label: 'Alamat', value: selected.alamat ?? '-' },
                ].map((info) => (
                  <div key={info.label} className="flex items-start gap-2.5">
                    <span className="text-slate-400 mt-0.5 flex-shrink-0">{info.icon}</span>
                    <div>
                      <p className="text-[10px] text-slate-400">{info.label}</p>
                      <p className="text-xs text-slate-700">{info.value}</p>
                    </div>
                  </div>
                ))}

                {/* Financials */}
                <div className="grid grid-cols-2 gap-3 pt-2 border-t border-slate-50">
                  <div className="bg-amber-50 rounded-xl p-3">
                    <p className="text-[10px] text-amber-600">Piutang</p>
                    <p className="text-sm font-bold text-amber-700">{formatRupiah(selected.piutang)}</p>
                  </div>
                  <div className="bg-red-50 rounded-xl p-3">
                    <p className="text-[10px] text-red-600">Utang</p>
                    <p className="text-sm font-bold text-red-700">{formatRupiah(selected.utang)}</p>
                  </div>
                </div>
                <div className="bg-slate-50 rounded-xl p-3">
                  <p className="text-[10px] text-slate-500">Total Transaksi</p>
                  <p className="text-sm font-bold text-slate-800">{formatRupiah(selected.totalTransaksi)}</p>
                </div>
              </div>

              {/* Actions */}
              <div className="px-5 pb-5 grid grid-cols-2 gap-2">
                <Button size="sm" icon={<FileText size={13} />} className="w-full">
                  Buat Invoice
                </Button>
                <Button size="sm" variant="outline" icon={<ShoppingCart size={13} />} className="w-full">
                  Buat Pembelian
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Modal */}
      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Tambah Kontak"
        size="sm"
        footer={
          <>
            <Button variant="outline" onClick={() => setModalOpen(false)}>Batal</Button>
            <Button
              onClick={() => { setLoading(true); setTimeout(() => { setLoading(false); setModalOpen(false); }, 1000); }}
              loading={loading}
            >
              Simpan
            </Button>
          </>
        }
      >
        <div className="space-y-4">
          {['Nama', 'Email', 'Telepon'].map((f) => (
            <div key={f}>
              <label className="block text-xs font-medium text-slate-700 mb-1.5">{f}</label>
              <input
                placeholder={f}
                className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-xl bg-slate-50 focus:outline-none focus:ring-2 focus:ring-green-500/30"
                aria-label={f}
              />
            </div>
          ))}
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1.5">Tipe Kontak</label>
            <div className="flex gap-2">
              {['Pelanggan', 'Supplier'].map((t) => (
                <label key={t} className="flex-1 flex items-center gap-2 p-3 border border-slate-200 rounded-xl cursor-pointer hover:bg-slate-50">
                  <input type="radio" name="tipe" value={t} className="accent-green-600" defaultChecked={t === 'Pelanggan'} />
                  <span className="text-sm text-slate-700">{t}</span>
                </label>
              ))}
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1.5">Alamat</label>
            <textarea
              placeholder="Alamat lengkap"
              rows={3}
              className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-xl bg-slate-50 focus:outline-none focus:ring-2 focus:ring-green-500/30 resize-none"
              aria-label="Alamat kontak"
            />
          </div>
        </div>
      </Modal>
    </AppLayout>
  );
}
