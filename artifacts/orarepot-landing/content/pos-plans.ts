export type PosPlanId = 'dasar' | 'pro' | 'lengkap';

export type PosPlan = {
  id: PosPlanId;
  name: string;
  priceLabel: string;
  period: string;
  summary: string;
  popular?: boolean;
};

export const POS_PLANS: PosPlan[] = [
  {
    id: 'dasar',
    name: 'Dasar',
    priceLabel: '199.000',
    period: 'Per outlet / bulan',
    summary: 'Kasir untuk satu outlet yang baru pindah dari buku catatan.',
  },
  {
    id: 'pro',
    name: 'Pro',
    priceLabel: '349.000',
    period: 'Per outlet / bulan',
    summary: 'Menu tamu, meja, dan stok untuk outlet yang sudah ramai.',
    popular: true,
  },
  {
    id: 'lengkap',
    name: 'Lengkap',
    priceLabel: '549.000',
    period: 'Per outlet / bulan',
    summary: 'Beberapa outlet dalam satu laporan, dengan pendampingan.',
  },
];

export type Cell = string | boolean;

export const POS_COMPARE: { group?: string; label?: string; cells?: Cell[] }[] = [
  { group: 'Kasir' },
  { label: 'Tagihan dan status pesanan', cells: [true, true, true] },
  { label: 'Menu dan kategori', cells: [true, true, true] },
  { label: 'Pajak dan layanan', cells: [true, true, true] },
  { group: 'Meja dan tamu' },
  { label: 'Tautan menu tamu', cells: [false, true, true] },
  { label: 'Denah meja', cells: [false, true, true] },
  { label: 'Catatan promo', cells: [false, true, true] },
  { group: 'Stok dan laporan' },
  { label: 'Stok porsi', cells: [false, true, true] },
  { label: 'Laporan', cells: ['Hari ini', 'Rentang hari', 'Rentang hari'] },
  { label: 'Jumlah outlet', cells: ['1', 'Hingga 3', 'Tidak dibatasi'] },
  { group: 'Bantuan' },
  { label: 'Coba kasir di browser', cells: [true, true, true] },
  { label: 'Pendampingan saat mulai', cells: [false, false, true] },
];
