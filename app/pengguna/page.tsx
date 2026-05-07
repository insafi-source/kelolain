'use client';

import { useState } from 'react';
import { AppLayout } from '@/components/layout/AppLayout';
import { PageHeader, StatCard, SectionCard } from '@/components/ui/Cards';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { users } from '@/data/contacts';
import { Users, UserCheck, ShieldCheck, Edit, Trash2, Mail, Plus, CheckCircle2 } from 'lucide-react';

const roleCards = [
  { role: 'Owner', count: 1, color: '#16A34A', desc: 'Akses penuh', bg: 'bg-green-50', text: 'text-green-700' },
  { role: 'Admin', count: 1, color: '#2563EB', desc: 'Hampir semua fitur', bg: 'bg-blue-50', text: 'text-blue-700' },
  { role: 'Staff Penjualan', count: 1, color: '#F59E0B', desc: 'Penjualan & invoice', bg: 'bg-amber-50', text: 'text-amber-700' },
  { role: 'Staff Gudang', count: 1, color: '#7C3AED', desc: 'Stok & produk', bg: 'bg-violet-50', text: 'text-violet-700' },
  { role: 'Akuntan', count: 1, color: '#0891B2', desc: 'Laporan keuangan', bg: 'bg-cyan-50', text: 'text-cyan-700' },
];

export default function PenggunaPage() {
  const [modalOpen, setModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  return (
    <AppLayout>
      <PageHeader
        title="Pengguna"
        subtitle="Kelola anggota tim yang dapat mengakses bisnis Anda."
        action={
          <div className="flex gap-2">
            <Button icon={<Plus size={14} />} onClick={() => setModalOpen(true)}>
              Tambah Pengguna
            </Button>
            <Button variant="outline" icon={<Mail size={14} />}>
              Undang Tim
            </Button>
          </div>
        }
      />

      {/* Summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
        <StatCard label="Total Pengguna" value={String(users.length)} icon={<Users size={16} />} iconColor="#2563EB" />
        <StatCard label="Pengguna Aktif" value={String(users.filter(u => u.status === 'aktif').length)} icon={<UserCheck size={16} />} iconColor="#16A34A" />
        <StatCard label="Pengguna Nonaktif" value={String(users.filter(u => u.status === 'nonaktif').length)} icon={<Users size={16} />} iconColor="#94A3B8" />
        <StatCard label="Total Role" value="5 Role" icon={<ShieldCheck size={16} />} iconColor="#7C3AED" />
      </div>

      {/* Role Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 mb-6">
        {roleCards.map((r) => (
          <div key={r.role} className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4 text-center">
            <div className={`w-10 h-10 ${r.bg} rounded-xl flex items-center justify-center mx-auto mb-2`}>
              <ShieldCheck size={18} style={{ color: r.color }} />
            </div>
            <p className="text-sm font-bold text-slate-900">{r.count}</p>
            <p className="text-xs font-semibold text-slate-700 mt-0.5">{r.role}</p>
            <p className={`text-[10px] mt-0.5 ${r.text}`}>{r.desc}</p>
          </div>
        ))}
      </div>

      {/* Table */}
      <SectionCard title="Daftar Pengguna" noPadding>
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
                    <span className="inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">
                      <CheckCircle2 size={10} className="text-green-500" />
                      {u.role}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <StatusBadge status={u.status} size="sm" />
                  </td>
                  <td className="px-4 py-3 text-xs text-slate-400">{u.terakhirAktif}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1">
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

      {/* Modal */}
      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Tambah Pengguna"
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
          {['Nama Lengkap', 'Alamat Email'].map((f) => (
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
            <label className="block text-xs font-medium text-slate-700 mb-1.5">Role</label>
            <select className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-xl bg-slate-50 focus:outline-none focus:ring-2 focus:ring-green-500/30" aria-label="Role pengguna">
              {['Owner', 'Admin', 'Staff Penjualan', 'Staff Gudang', 'Akuntan'].map((r) => (
                <option key={r}>{r}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1.5">Status Awal</label>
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
