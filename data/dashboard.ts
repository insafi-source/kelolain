export const salesTrendData = Array.from({ length: 31 }, (_, i) => ({
  day: i + 1,
  label: `${i + 1} Mei`,
  penjualan: Math.floor(Math.random() * 6000000) + 2000000,
  sebelumnya: Math.floor(Math.random() * 5000000) + 1500000,
}));

// Make it deterministic
export const salesTrendDataFixed = [
  { day: 1, label: '1 Mei', penjualan: 3200000, sebelumnya: 2800000 },
  { day: 2, label: '2 Mei', penjualan: 4100000, sebelumnya: 3100000 },
  { day: 3, label: '3 Mei', penjualan: 2800000, sebelumnya: 2400000 },
  { day: 4, label: '4 Mei', penjualan: 5200000, sebelumnya: 3800000 },
  { day: 5, label: '5 Mei', penjualan: 4800000, sebelumnya: 4200000 },
  { day: 6, label: '6 Mei', penjualan: 6100000, sebelumnya: 5100000 },
  { day: 7, label: '7 Mei', penjualan: 3900000, sebelumnya: 3400000 },
  { day: 8, label: '8 Mei', penjualan: 5400000, sebelumnya: 4100000 },
  { day: 9, label: '9 Mei', penjualan: 4200000, sebelumnya: 3700000 },
  { day: 10, label: '10 Mei', penjualan: 7100000, sebelumnya: 5900000 },
  { day: 11, label: '11 Mei', penjualan: 3600000, sebelumnya: 2900000 },
  { day: 12, label: '12 Mei', penjualan: 4900000, sebelumnya: 4300000 },
  { day: 13, label: '13 Mei', penjualan: 5800000, sebelumnya: 4800000 },
  { day: 14, label: '14 Mei', penjualan: 4300000, sebelumnya: 3600000 },
  { day: 15, label: '15 Mei', penjualan: 6700000, sebelumnya: 5200000 },
  { day: 16, label: '16 Mei', penjualan: 3100000, sebelumnya: 2700000 },
  { day: 17, label: '17 Mei', penjualan: 5500000, sebelumnya: 4400000 },
  { day: 18, label: '18 Mei', penjualan: 4700000, sebelumnya: 3900000 },
  { day: 19, label: '19 Mei', penjualan: 6200000, sebelumnya: 5300000 },
  { day: 20, label: '20 Mei', penjualan: 3800000, sebelumnya: 3200000 },
  { day: 21, label: '21 Mei', penjualan: 5100000, sebelumnya: 4500000 },
  { day: 22, label: '22 Mei', penjualan: 4400000, sebelumnya: 3800000 },
  { day: 23, label: '23 Mei', penjualan: 7300000, sebelumnya: 6100000 },
  { day: 24, label: '24 Mei', penjualan: 3300000, sebelumnya: 2600000 },
  { day: 25, label: '25 Mei', penjualan: 5700000, sebelumnya: 4700000 },
  { day: 26, label: '26 Mei', penjualan: 4600000, sebelumnya: 3900000 },
  { day: 27, label: '27 Mei', penjualan: 6400000, sebelumnya: 5400000 },
  { day: 28, label: '28 Mei', penjualan: 5000000, sebelumnya: 4200000 },
  { day: 29, label: '29 Mei', penjualan: 4100000, sebelumnya: 3500000 },
  { day: 30, label: '30 Mei', penjualan: 3700000, sebelumnya: 3100000 },
  { day: 31, label: '31 Mei', penjualan: 5900000, sebelumnya: 4800000 },
];

export const kategoriPenjualan = [
  { name: 'Elektronik', value: 42, color: '#16A34A' },
  { name: 'Perlengkapan Rumah', value: 28, color: '#2563EB' },
  { name: 'Fashion', value: 15, color: '#F59E0B' },
  { name: 'Kecantikan', value: 8, color: '#EC4899' },
  { name: 'Lainnya', value: 7, color: '#94A3B8' },
];

export const aktivitasTerbaru = [
  {
    id: 1,
    tipe: 'pembayaran',
    deskripsi: 'Invoice INV-2024-0056 dibayar sebagian oleh Budi Santoso',
    nominal: 5000000,
    isPositive: true,
    waktu: '10 menit lalu',
  },
  {
    id: 2,
    tipe: 'penjualan',
    deskripsi: 'Pesanan Penjualan SO-2024-0078 dibuat untuk Sari Indah',
    nominal: 3750000,
    isPositive: true,
    waktu: '45 menit lalu',
  },
  {
    id: 3,
    tipe: 'pembelian',
    deskripsi: 'Pembelian PO-2024-0102 diterima dari CV Sejahtera Abadi',
    nominal: 8450000,
    isPositive: false,
    waktu: '2 jam lalu',
  },
  {
    id: 4,
    tipe: 'pengeluaran',
    deskripsi: 'Pengeluaran untuk Biaya Listrik dibayarkan',
    nominal: 1250000,
    isPositive: false,
    waktu: '3 jam lalu',
  },
  {
    id: 5,
    tipe: 'penjualan',
    deskripsi: 'Penjualan tunai #INV-2024-0057',
    nominal: 450000,
    isPositive: true,
    waktu: '5 jam lalu',
  },
];

export const produkTerlaris = [
  { rank: 1, nama: 'Kipas Angin Miyako 16"', unit: 120, total: 18960000 },
  { rank: 2, nama: 'Rice Cooker Cosmos 1.8L', unit: 95, total: 14250000 },
  { rank: 3, nama: 'Blender Philips HR2115', unit: 80, total: 11960000 },
  { rank: 4, nama: 'Set Panci Stainless 5pcs', unit: 65, total: 9750000 },
  { rank: 5, nama: 'TV LED Samsung 32"', unit: 40, total: 8800000 },
];

export const tagihanJatuhTempo = [
  { nomor: 'INV-2024-0045', pelanggan: 'Budi Santoso', total: 12500000, keterangan: 'Terlambat 5 hari', status: 'terlambat' as const },
  { nomor: 'INV-2024-0051', pelanggan: 'Sari Indah', total: 8750000, keterangan: 'Terlambat 2 hari', status: 'terlambat' as const },
  { nomor: 'INV-2024-0054', pelanggan: 'Toko Sejahtera', total: 7500000, keterangan: 'Jatuh tempo hari ini', status: 'jatuh-tempo' as const },
  { nomor: 'INV-2024-0058', pelanggan: 'Mitra Abadi', total: 6000000, keterangan: '1 hari lagi', status: 'jatuh-tempo' as const },
  { nomor: 'INV-2024-0060', pelanggan: 'Nusantara Mart', total: 5250000, keterangan: '3 hari lagi', status: 'terkirim' as const },
];
