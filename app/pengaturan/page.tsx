'use client';

import { useState } from 'react';
import { AppLayout } from '@/components/layout/AppLayout';
import { PageHeader, SectionCard } from '@/components/ui/Cards';
import { Button } from '@/components/ui/Button';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { ToggleSwitch } from '@/components/ui/Cards';
import { Modal } from '@/components/ui/Modal';
import { users } from '@/data/contacts';
import { formatRupiah } from '@/lib/format';
import {
  Building2, Users, Shield, FileText, Receipt,
  Bell, Save, Edit, Trash2, Plus, CheckCircle2,
} from 'lucide-react';

const settingsTabs = [
  { id: 'profil', label: 'Profil Bisnis', icon: <Building2 size={14} /> },
  { id: 'pengguna', label: 'Pengguna', icon: <Users size={14} /> },
  { id: 'hak-akses', label: 'Hak Akses', icon: <Shield size={14} /> },
  { id: 'invoice', label: 'Preferensi Invoice', icon: <FileText size={14} /> },
  { id: 'pajak', label: 'Pajak', icon: <Receipt size={14} /> },
  { id: 'notifikasi', label: 'Notifikasi', icon: <Bell size={14} /> },
];

const roleCards = [
  {
    role: 'Owner',
    desc: 'Akses penuh ke semua fitur dan pengaturan bisnis.',
    color: '#16A34A',
    access: ['Dashboard', 'Semua Transaksi', 'Laporan', 'Pengaturan', 'Pengguna', 'Hak Akses'],
  },
  {
    role: 'Admin',
    desc: 'Akses hampir semua fitur, kecuali pengaturan bisnis kritis.',
    color: '#2563EB',
    access: ['Dashboard', 'Semua Transaksi', 'Laporan', 'Pengguna'],
  },
  {
    role: 'Staff Penjualan',
    desc: 'Akses ke penjualan, invoice, dan kontak pelanggan.',
    color: '#F59E0B',
    access: ['Penjualan', 'Invoice', 'Kontak'],
  },
  {
    role: 'Staff Gudang',
    desc: 'Akses ke stok, produk, dan pembelian.',
    color: '#7C3AED',
    access: ['Stok', 'Produk', 'Pembelian'],
  },
  {
    role: 'Akuntan',
    desc: 'Akses ke laporan keuangan, kas & bank, dan pengeluaran.',
    color: '#0891B2',
    access: ['Laporan', 'Kas & Bank', 'Pengeluaran'],
  },
];

export default function PengaturanPage() {
  const [activeTab, setActiveTab] = useState('profil');
  const [loading, setLoading] = useState(false);
  const [modalUser, setModalUser] = useState(false);

  const [notifications, setNotifications] = useState({
    invoiceDibuat: true,
    pembayaranDiterima: true,
    stokMenipis: true,
    pengeluaranBaru: false,
    laporanHarian: true,
  });

  const [invoicePrefs, setInvoicePrefs] = useState({
    tampilkanLogo: true,
    tampilkanCap: false,
    tampilkanTtd: true,
  });

  const handleSave = () => {
    setLoading(true);
    setTimeout(() => setLoading(false), 1200);
  };

  return (
    <AppLayout>
      <PageHeader
        title="Pengaturan & Hak Akses"
        subtitle="Kelola profil bisnis, pengguna, peran, preferensi, dan notifikasi."
        action={
          <Button icon={<Save size={14} />} onClick={handleSave} loading={loading}>
            Simpan Perubahan
          </Button>
        }
      />

      <div className="flex flex-col lg:flex-row gap-4">
        {/* Sidebar Tabs */}
        <div className="lg:w-52 flex-shrink-0">
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-2 sticky top-20">
            <nav role="tablist" className="space-y-0.5">
              {settingsTabs.map((tab) => (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={activeTab === tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-medium text-left transition-all ${
                    activeTab === tab.id
                      ? 'bg-green-50 text-green-700 border border-green-100'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-slate-800'
                  }`}
                >
                  <span className={activeTab === tab.id ? 'text-green-600' : 'text-slate-400'}>
                    {tab.icon}
                  </span>
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Tab Content */}
        <div className="flex-1 min-w-0 space-y-4">
          {/* ─── PROFIL BISNIS ─── */}
          {activeTab === 'profil' && (
            <>
              <SectionCard
                title="Profil Bisnis"
                action={<Button variant="outline" icon={<Edit size={13} />} size="sm">Edit Profil</Button>}
              >
                <div className="flex flex-col sm:flex-row gap-6">
                  {/* Logo placeholder */}
                  <div className="flex flex-col items-center gap-2">
                    <div className="w-20 h-20 bg-green-50 border-2 border-dashed border-green-200 rounded-2xl flex items-center justify-center">
                      <span className="text-3xl font-black text-green-600" style={{ fontFamily: 'Georgia, serif' }}>K</span>
                    </div>
                    <Button variant="outline" size="sm">Ganti Logo</Button>
                  </div>

                  {/* Fields */}
                  <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {[
                      { label: 'Nama Bisnis', value: 'Toko Makmur Jaya' },
                      { label: 'Email', value: 'admin@tokomakmurjaya.co.id' },
                      { label: 'Telepon', value: '0812-3456-7890' },
                      { label: 'NPWP', value: '12.345.678.9-012.000' },
                    ].map((f) => (
                      <div key={f.label}>
                        <label className="block text-xs text-slate-500 mb-1">{f.label}</label>
                        <p className="text-sm font-medium text-slate-800">{f.value}</p>
                      </div>
                    ))}
                    <div className="sm:col-span-2">
                      <label className="block text-xs text-slate-500 mb-1">Alamat</label>
                      <p className="text-sm font-medium text-slate-800">Jl. Sudirman No. 123, Jakarta Selatan, DKI Jakarta 12190</p>
                    </div>
                    <div>
                      <label className="block text-xs text-slate-500 mb-1">Status</label>
                      <StatusBadge status="aktif" />
                    </div>
                  </div>
                </div>
              </SectionCard>

              <SectionCard title="Pengaturan Bisnis">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {[
                    { label: 'Mata Uang', value: 'Rupiah (IDR)' },
                    { label: 'Format Tanggal', value: 'DD MMM YYYY' },
                    { label: 'Zona Waktu', value: 'WIB – Jakarta (UTC+7)' },
                    { label: 'Bahasa', value: 'Bahasa Indonesia' },
                    { label: 'Pembulatan Harga', value: '2 Desimal' },
                    { label: 'Format Nomor Invoice', value: 'INV-{YYYY}-{00001}' },
                  ].map((f) => (
                    <div key={f.label} className="flex items-center justify-between py-2 border-b border-slate-50">
                      <span className="text-xs text-slate-500">{f.label}</span>
                      <span className="text-xs font-semibold text-slate-800">{f.value}</span>
                    </div>
                  ))}
                </div>
              </SectionCard>
            </>
          )}

          {/* ─── PENGGUNA ─── */}
          {activeTab === 'pengguna' && (
            <SectionCard
              title="Daftar Pengguna"
              subtitle="Kelola anggota tim yang mengakses bisnis Anda."
              noPadding
              action={
                <Button icon={<Plus size={13} />} size="sm" onClick={() => setModalUser(true)}>
                  Tambah Pengguna
                </Button>
              }
            >
              <div className="overflow-x-auto">
                <table className="min-w-full">
                  <thead>
                    <tr className="border-b border-slate-100">
                      {['Nama', 'Email', 'Role', 'Status', 'Terakhir Aktif', 'Aksi'].map((h) => (
                        <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider whitespace-nowrap">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50">
                    {users.map((u) => (
                      <tr key={u.id} className="hover:bg-slate-50/80 transition-colors">
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2.5">
                            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                              {u.nama.charAt(0)}
                            </div>
                            <p className="text-xs font-semibold text-slate-800">{u.nama}</p>
                          </div>
                        </td>
                        <td className="px-4 py-3 text-xs text-slate-500">{u.email}</td>
                        <td className="px-4 py-3">
                          <span className="inline-flex px-2 py-0.5 text-xs font-medium rounded-full bg-slate-100 text-slate-600">
                            {u.role}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <StatusBadge status={u.status} size="sm" />
                        </td>
                        <td className="px-4 py-3 text-xs text-slate-400">{u.terakhirAktif}</td>
                        <td className="px-4 py-3">
                          <div className="flex gap-1">
                            <button className="p-1.5 text-slate-400 hover:text-blue-500 hover:bg-blue-50 rounded-lg transition-colors" aria-label="Edit pengguna">
                              <Edit size={13} />
                            </button>
                            <button className="p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors" aria-label="Hapus pengguna">
                              <Trash2 size={13} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </SectionCard>
          )}

          {/* ─── HAK AKSES ─── */}
          {activeTab === 'hak-akses' && (
            <div className="space-y-3">
              <p className="text-sm text-slate-500">Kelola hak akses setiap peran pengguna.</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {roleCards.map((r) => (
                  <div key={r.role} className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <p className="text-sm font-bold text-slate-900">{r.role}</p>
                        <p className="text-xs text-slate-400 mt-0.5 leading-relaxed">{r.desc}</p>
                      </div>
                      <Button variant="outline" size="sm">Kelola</Button>
                    </div>
                    <div className="space-y-1.5">
                      {r.access.map((a) => (
                        <div key={a} className="flex items-center gap-2 text-xs text-slate-600">
                          <CheckCircle2 size={13} style={{ color: r.color }} className="flex-shrink-0" />
                          {a}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ─── PREFERENSI INVOICE ─── */}
          {activeTab === 'invoice' && (
            <SectionCard title="Preferensi Invoice">
              <div className="space-y-2">
                <div className="mb-4">
                  <label className="block text-xs font-medium text-slate-700 mb-1.5">Prefix Nomor Invoice</label>
                  <input
                    defaultValue="INV"
                    className="w-full max-w-xs px-3 py-2.5 text-sm border border-slate-200 rounded-xl bg-slate-50 focus:outline-none focus:ring-2 focus:ring-green-500/30"
                    aria-label="Prefix nomor invoice"
                  />
                  <p className="text-[11px] text-slate-400 mt-1">Contoh: INV-2024-00001</p>
                </div>
                <div className="divide-y divide-slate-50">
                  <ToggleSwitch
                    checked={invoicePrefs.tampilkanLogo}
                    onChange={(v) => setInvoicePrefs((p) => ({ ...p, tampilkanLogo: v }))}
                    label="Tampilkan logo di invoice"
                    description="Logo bisnis akan muncul di header invoice"
                  />
                  <ToggleSwitch
                    checked={invoicePrefs.tampilkanCap}
                    onChange={(v) => setInvoicePrefs((p) => ({ ...p, tampilkanCap: v }))}
                    label="Tampilkan cap toko"
                    description="Stempel toko akan muncul di bagian bawah invoice"
                  />
                  <ToggleSwitch
                    checked={invoicePrefs.tampilkanTtd}
                    onChange={(v) => setInvoicePrefs((p) => ({ ...p, tampilkanTtd: v }))}
                    label="Tampilkan tanda tangan"
                    description="Area tanda tangan akan muncul di invoice"
                  />
                </div>
              </div>
            </SectionCard>
          )}

          {/* ─── PAJAK ─── */}
          {activeTab === 'pajak' && (
            <SectionCard title="Pengaturan Pajak">
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
                  <div>
                    <p className="text-sm font-semibold text-slate-800">PPN (Pajak Pertambahan Nilai)</p>
                    <p className="text-xs text-slate-500 mt-0.5">Tarif berlaku: 11%</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <input
                      type="number"
                      defaultValue={11}
                      className="w-20 px-3 py-2 text-sm border border-slate-200 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-green-500/30 text-center"
                      aria-label="Tarif PPN"
                    />
                    <span className="text-sm text-slate-600">%</span>
                  </div>
                </div>
                <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
                  <div>
                    <p className="text-sm font-semibold text-slate-800">PPh Pasal 21</p>
                    <p className="text-xs text-slate-500 mt-0.5">Pajak penghasilan karyawan</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <input
                      type="number"
                      defaultValue={5}
                      className="w-20 px-3 py-2 text-sm border border-slate-200 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-green-500/30 text-center"
                      aria-label="Tarif PPh 21"
                    />
                    <span className="text-sm text-slate-600">%</span>
                  </div>
                </div>
                <div className="p-3 bg-amber-50 border border-amber-100 rounded-xl">
                  <p className="text-xs text-amber-700">
                    <strong>Catatan:</strong> Perubahan tarif pajak akan berlaku untuk transaksi baru. Transaksi lama tidak terpengaruh.
                  </p>
                </div>
              </div>
            </SectionCard>
          )}

          {/* ─── NOTIFIKASI ─── */}
          {activeTab === 'notifikasi' && (
            <SectionCard title="Pengaturan Notifikasi" subtitle="Atur pemberitahuan yang ingin Anda terima.">
              <div className="divide-y divide-slate-50">
                <ToggleSwitch
                  checked={notifications.invoiceDibuat}
                  onChange={(v) => setNotifications((p) => ({ ...p, invoiceDibuat: v }))}
                  label="Invoice dibuat"
                  description="Notifikasi saat invoice baru dibuat"
                />
                <ToggleSwitch
                  checked={notifications.pembayaranDiterima}
                  onChange={(v) => setNotifications((p) => ({ ...p, pembayaranDiterima: v }))}
                  label="Pembayaran diterima"
                  description="Notifikasi saat ada pembayaran masuk"
                />
                <ToggleSwitch
                  checked={notifications.stokMenipis}
                  onChange={(v) => setNotifications((p) => ({ ...p, stokMenipis: v }))}
                  label="Stok menipis"
                  description="Peringatan saat stok produk di bawah batas minimum"
                />
                <ToggleSwitch
                  checked={notifications.pengeluaranBaru}
                  onChange={(v) => setNotifications((p) => ({ ...p, pengeluaranBaru: v }))}
                  label="Pengeluaran baru"
                  description="Notifikasi saat pengeluaran baru dicatat"
                />
                <ToggleSwitch
                  checked={notifications.laporanHarian}
                  onChange={(v) => setNotifications((p) => ({ ...p, laporanHarian: v }))}
                  label="Laporan harian"
                  description="Ringkasan laporan keuangan dikirim setiap hari"
                />
              </div>
            </SectionCard>
          )}
        </div>
      </div>

      {/* Modal Tambah Pengguna */}
      <Modal
        open={modalUser}
        onClose={() => setModalUser(false)}
        title="Tambah Pengguna"
        size="sm"
        footer={
          <>
            <Button variant="outline" onClick={() => setModalUser(false)}>Batal</Button>
            <Button onClick={() => { setLoading(true); setTimeout(() => { setLoading(false); setModalUser(false); }, 1000); }} loading={loading}>
              Simpan
            </Button>
          </>
        }
      >
        <div className="space-y-4">
          {['Nama Lengkap', 'Alamat Email'].map((f) => (
            <div key={f}>
              <label className="block text-xs font-medium text-slate-700 mb-1.5">{f}</label>
              <input placeholder={f} className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-xl bg-slate-50 focus:outline-none focus:ring-2 focus:ring-green-500/30" aria-label={f} />
            </div>
          ))}
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1.5">Role</label>
            <select className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-xl bg-slate-50 focus:outline-none focus:ring-2 focus:ring-green-500/30" aria-label="Role pengguna">
              {['Owner', 'Admin', 'Staff Penjualan', 'Staff Gudang', 'Akuntan'].map((r) => (
                <option key={r}>{r}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1.5">Status</label>
            <div className="flex gap-2">
              {['Aktif', 'Nonaktif'].map((s) => (
                <label key={s} className="flex-1 flex items-center gap-2 p-3 border border-slate-200 rounded-xl cursor-pointer hover:bg-slate-50">
                  <input type="radio" name="status" value={s} className="accent-green-600" defaultChecked={s === 'Aktif'} />
                  <span className="text-sm text-slate-700">{s}</span>
                </label>
              ))}
            </div>
          </div>
        </div>
      </Modal>
    </AppLayout>
  );
}
