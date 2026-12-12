import type { Metadata } from 'next';
import { PosHargaPage } from '@/components/product/pos-harga-page';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'Harga kasir Ora Repot POS',
  description:
    'Paket kasir Ora Repot per outlet: Dasar, Pro, dan Lengkap. Bandingkan menu tamu, meja, stok, dan laporan.',
  path: '/ora-repot-pos/harga',
});

export default function Page() {
  return <PosHargaPage />;
}
