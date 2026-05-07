'use client';

import { useState } from 'react';
import { AppLayout } from '@/components/layout/AppLayout';
import { PageHeader, StatCard, SectionCard } from '@/components/ui/Cards';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { Button } from '@/components/ui/Button';
import { Tabs } from '@/components/ui/Tabs';
import { Modal } from '@/components/ui/Modal';
import { DataTable, type Column } from '@/components/tables/DataTable';
import { formatRupiah, formatTanggal } from '@/lib/format';
import { invoices, invoiceSummary } from '@/data/invoices';
import type { Invoice } from '@/types';
import {
  Plus,
  Search,
  FileText,
  CheckCircle,
  Clock,
  AlertTriangle,
  Send,
  Download,
  X,
  Printer,
} from 'lucide-react';

const tabs = [
  { id: 'semua', label: 'Semua' },
  { id: 'draft', label: 'Draft' },
  { id: 'terkirim', label: 'Terkirim' },
  { id: 'dibayar', label: 'Dibayar' },
  { id: 'jatuh-tempo', label: 'Jatuh Tempo' },
  { id: 'terlambat', label: 'Terlambat' },
];

export default function InvoicePage() {
  const [activeTab, setActiveTab] = useState('semua');
  const [search, setSearch] = useState('');
  const [selectedInvoice, setSelectedInvoice] = useState<Invoice | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const filteredInvoices = invoices.filter((inv) => {
    const matchTab = activeTab === 'semua' || inv.status === activeTab;
    const matchSearch =
      !search ||
      inv.nomor.toLowerCase().includes(search.toLowerCase()) ||
      inv.pelanggan.toLowerCase().includes(search.toLowerCase());
    return matchTab && matchSearch;
  });

  const columns: Column<Invoice>[] = [
    {
      key: 'nomor',
      label: 'No. Invoice',
      render: (row) => (
        <span className="font-semibold text-slate-800 text-xs">{row.nomor}</span>
      ),
    },
    {
      key: 'pelanggan',
      label: 'Pelanggan',
      render: (row) => <span className="text-xs">{row.pelanggan}</span>,
    },
    {
      key: 'tanggal',
      label: 'Tanggal',
      render: (row) => <span className="text-xs text-slate-500">{formatTanggal(row.tanggal)}</span>,
      hideOnMobile: true,
    },
    {
      key: 'jatuhTempo',
      label: 'Jatuh Tempo',
      render: (row) => <span className="text-xs text-slate-500">{formatTanggal(row.jatuhTempo)}</span>,
      hideOnMobile: true,
    },
    {
      key: 'status',
      label: 'Status',
      render: (row) => <StatusBadge status={row.status} size="sm" />,
    },
    {
      key: 'total',
      label: 'Total',
      render: (row) => <span className="text-xs font-semibold text-slate-800">{formatRupiah(row.total)}</span>,
    },
    {
      key: 'sisaTagihan',
      label: 'Sisa',
      render: (row) => (
        <span className={`text-xs font-medium ${row.sisaTagihan > 0 ? 'text-red-500' : 'text-green-600'}`}>
          {formatRupiah(row.sisaTagihan)}
        </span>
      ),
      hideOnMobile: true,
    },
  ];

  const handleSubmitModal = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setModalOpen(false);
    }, 1200);
  };

  return (
    <AppLayout>
      <PageHeader
        title="Invoice"
        subtitle="Kelola invoice dan pembayaran pelanggan Anda."
        action={
          <Button icon={<Plus size={15} />} onClick={() => setModalOpen(true)}>
            Buat Invoice
          </Button>
        }
      />

      {/* Summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
        <StatCard
          label="Total Invoice"
          value={String(invoiceSummary.total)}
          subtitle="invoice aktif"
          icon={<FileText size={16} />}
          iconColor="#2563EB"
        />
        <StatCard
          label="Invoice Dibayar"
          value={formatRupiah(invoiceSummary.nilaiDibayar)}
          subtitle={`${invoiceSummary.dibayar} invoice`}
          icon={<CheckCircle size={16} />}
          iconColor="#16A34A"
        />
        <StatCard
          label="Belum Dibayar"
          value={formatRupiah(invoiceSummary.nilaiBelumDibayar)}
          subtitle={`${invoiceSummary.belumDibayar} invoice`}
          icon={<Clock size={16} />}
          iconColor="#F59E0B"
        />
        <StatCard
          label="Piutang Jatuh Tempo"
          value={formatRupiah(invoiceSummary.nilaiPiutangJatuhTempo)}
          subtitle={`${invoiceSummary.piutangJatuhTempo} invoice`}
          icon={<AlertTriangle size={16} />}
          iconColor="#EF4444"
        />
      </div>

      <div className="flex gap-4">
        {/* Table Panel */}
        <div className={`flex-1 min-w-0 ${selectedInvoice ? 'hidden lg:block' : ''}`}>
          <SectionCard noPadding>
            {/* Filters */}
            <div className="p-4 border-b border-slate-50 space-y-3">
              <div className="overflow-x-auto">
                <Tabs tabs={tabs} activeTab={activeTab} onChange={setActiveTab} />
              </div>
              <div className="relative">
                <Search
                  size={14}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
                />
                <input
                  type="search"
                  placeholder="Cari invoice, pelanggan..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full pl-8 pr-4 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500/30 focus:border-green-400 transition-all"
                  aria-label="Cari invoice atau pelanggan"
                />
              </div>
            </div>

            <DataTable
              columns={columns}
              data={filteredInvoices as unknown as Record<string, unknown>[]}
              onRowClick={(row) => setSelectedInvoice(row as unknown as Invoice)}
              selectedId={selectedInvoice?.id}
              getRowId={(row) => String((row as Record<string, unknown>).id)}
            />
          </SectionCard>
        </div>

        {/* Detail Panel */}
        {selectedInvoice && (
          <div className="w-full lg:w-80 xl:w-96 flex-shrink-0">
            <div className="bg-white rounded-2xl border border-slate-100 shadow-sm sticky top-20">
              {/* Header */}
              <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
                <div>
                  <p className="text-sm font-bold text-slate-900">{selectedInvoice.nomor}</p>
                  <StatusBadge status={selectedInvoice.status} size="sm" />
                </div>
                <button
                  onClick={() => setSelectedInvoice(null)}
                  className="text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg p-1.5 transition-colors"
                  aria-label="Tutup detail"
                >
                  <X size={16} />
                </button>
              </div>

              {/* Details */}
              <div className="p-5 space-y-4 max-h-[70vh] overflow-y-auto">
                <dl className="space-y-2.5">
                  {[
                    { label: 'Pelanggan', value: selectedInvoice.pelanggan },
                    { label: 'Tanggal Invoice', value: formatTanggal(selectedInvoice.tanggal) },
                    { label: 'Jatuh Tempo', value: formatTanggal(selectedInvoice.jatuhTempo) },
                    { label: 'Sales', value: selectedInvoice.sales || '-' },
                    { label: 'Mata Uang', value: 'Rupiah (IDR)' },
                  ].map((d) => (
                    <div key={d.label} className="flex justify-between gap-2">
                      <dt className="text-xs text-slate-500 flex-shrink-0">{d.label}</dt>
                      <dd className="text-xs font-medium text-slate-800 text-right">{d.value}</dd>
                    </div>
                  ))}
                </dl>

                {/* Items */}
                {selectedInvoice.items && selectedInvoice.items.length > 0 && (
                  <div>
                    <p className="text-xs font-semibold text-slate-700 mb-2">Rincian Item</p>
                    <div className="bg-slate-50 rounded-xl p-3 space-y-2">
                      {selectedInvoice.items.map((item, i) => (
                        <div key={i} className="flex justify-between gap-2">
                          <div className="flex-1 min-w-0">
                            <p className="text-xs text-slate-700 truncate">{item.nama}</p>
                            <p className="text-[10px] text-slate-400">
                              {item.qty} × {formatRupiah(item.harga)}
                            </p>
                          </div>
                          <p className="text-xs font-semibold text-slate-800 flex-shrink-0">
                            {formatRupiah(item.total)}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Totals */}
                <div className="border-t border-slate-100 pt-3 space-y-1.5">
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-500">Subtotal</span>
                    <span className="font-medium text-slate-700">{formatRupiah(selectedInvoice.total * 0.9)}</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-500">PPN 11%</span>
                    <span className="font-medium text-slate-700">{formatRupiah(selectedInvoice.total * 0.1)}</span>
                  </div>
                  <div className="flex justify-between text-sm font-bold border-t border-slate-100 pt-1.5 mt-1.5">
                    <span className="text-slate-800">Total</span>
                    <span className="text-slate-900">{formatRupiah(selectedInvoice.total)}</span>
                  </div>
                  {selectedInvoice.sisaTagihan > 0 && (
                    <div className="flex justify-between text-xs">
                      <span className="text-red-500 font-medium">Sisa Tagihan</span>
                      <span className="font-semibold text-red-500">{formatRupiah(selectedInvoice.sisaTagihan)}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Actions */}
              <div className="p-4 border-t border-slate-100 flex flex-col gap-2">
                {selectedInvoice.status !== 'dibayar' && (
                  <Button className="w-full" icon={<Send size={14} />} size="sm">
                    Kirim Invoice
                  </Button>
                )}
                <div className="grid grid-cols-2 gap-2">
                  <Button variant="outline" icon={<Download size={13} />} size="sm">
                    Unduh PDF
                  </Button>
                  {selectedInvoice.sisaTagihan > 0 && (
                    <Button variant="outline" icon={<Printer size={13} />} size="sm">
                      Catat Bayar
                    </Button>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Modal Buat Invoice */}
      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Buat Invoice Baru"
        size="md"
        footer={
          <>
            <Button variant="outline" onClick={() => setModalOpen(false)}>
              Batal
            </Button>
            <Button variant="secondary" onClick={handleSubmitModal} loading={loading}>
              Simpan Draft
            </Button>
            <Button onClick={handleSubmitModal} loading={loading}>
              Buat Invoice
            </Button>
          </>
        }
      >
        <div className="space-y-4">
          {[
            { label: 'Pelanggan', type: 'text', placeholder: 'Pilih atau ketik nama pelanggan' },
            { label: 'Tanggal Invoice', type: 'date' },
            { label: 'Jatuh Tempo', type: 'date' },
          ].map((field) => (
            <div key={field.label}>
              <label className="block text-xs font-medium text-slate-700 mb-1.5">{field.label}</label>
              <input
                type={field.type}
                placeholder={field.placeholder}
                className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500/30 focus:border-green-400 transition-all bg-slate-50"
                aria-label={field.label}
              />
            </div>
          ))}

          <div>
            <p className="text-xs font-medium text-slate-700 mb-2">Produk / Layanan</p>
            <div className="bg-slate-50 rounded-xl p-3 space-y-2">
              <div className="grid grid-cols-12 gap-2">
                <input
                  placeholder="Nama produk"
                  className="col-span-5 px-3 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500/30 bg-white"
                  aria-label="Nama produk"
                />
                <input
                  placeholder="Qty"
                  type="number"
                  className="col-span-2 px-3 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500/30 bg-white"
                  aria-label="Kuantitas"
                />
                <input
                  placeholder="Harga"
                  type="number"
                  className="col-span-4 px-3 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500/30 bg-white"
                  aria-label="Harga satuan"
                />
                <button className="col-span-1 flex items-center justify-center text-slate-400 hover:text-red-400">
                  <X size={14} />
                </button>
              </div>
              <button className="text-xs text-green-600 hover:text-green-700 font-medium transition-colors flex items-center gap-1">
                <Plus size={12} /> Tambah item
              </button>
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1.5">Catatan</label>
            <textarea
              placeholder="Catatan untuk pelanggan (opsional)"
              rows={3}
              className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500/30 focus:border-green-400 resize-none bg-slate-50"
              aria-label="Catatan invoice"
            />
          </div>
        </div>
      </Modal>
    </AppLayout>
  );
}
