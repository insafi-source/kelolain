export type StatusBadgeType =
  | 'dibayar'
  | 'terkirim'
  | 'draft'
  | 'jatuh-tempo'
  | 'terlambat'
  | 'aman'
  | 'hampir-habis'
  | 'out-of-stock'
  | 'aktif'
  | 'nonaktif'
  | 'diproses'
  | 'selesai'
  | 'dibatalkan'
  | 'diterima';

export type UserRole = 'Owner' | 'Admin' | 'Staff Penjualan' | 'Staff Gudang' | 'Akuntan';

export interface Invoice {
  id: string;
  nomor: string;
  pelanggan: string;
  tanggal: string;
  jatuhTempo: string;
  status: StatusBadgeType;
  total: number;
  sisaTagihan: number;
  sales?: string;
  items?: InvoiceItem[];
  catatan?: string;
}

export interface InvoiceItem {
  nama: string;
  qty: number;
  harga: number;
  total: number;
}

export interface Product {
  id: string;
  nama: string;
  sku: string;
  kategori: string;
  stok: number;
  satuan: string;
  hargaBeli: number;
  hargaJual: number;
  gudang: string;
  status: StatusBadgeType;
}

export interface Transaction {
  id: string;
  tanggal: string;
  akun: string;
  deskripsi: string;
  kategori: string;
  referensi: string;
  masuk: number;
  keluar: number;
  saldo: number;
}

export interface Contact {
  id: string;
  nama: string;
  tipe: 'Pelanggan' | 'Supplier';
  email: string;
  telepon: string;
  piutang: number;
  utang: number;
  totalTransaksi: number;
  alamat?: string;
}

export interface User {
  id: string;
  nama: string;
  email: string;
  role: UserRole;
  status: StatusBadgeType;
  terakhirAktif: string;
  avatar?: string;
}

export interface StockMovement {
  id: string;
  tanggal: string;
  produk: string;
  jenis: 'Masuk' | 'Keluar';
  gudang: string;
  jumlah: number;
  referensi: string;
  sisaStok: number;
}

export interface ReportCard {
  id: string;
  judul: string;
  deskripsi: string;
  icon: string;
  periode: string;
  status: string;
  terakhirDibuat: string;
}
