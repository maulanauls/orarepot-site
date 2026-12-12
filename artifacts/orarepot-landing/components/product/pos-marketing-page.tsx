'use client';

import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Coffee,
  Scissors,
  ShoppingBag,
  UtensilsCrossed,
} from 'lucide-react';
import { PosFrame } from '@/components/product/pos-frame';
import { KASIR_APP_URL } from '@/lib/kasir-app';
import { ORDER_APP_URL } from '@/lib/order-app';

const SLIDES = [
  {
    title: 'Satu kasir untuk semua kebutuhan outlet',
    body: 'Tagihan, meja, stok, dan laporan harian ada di satu tempat. Tamu memesan dari tautan meja.',
  },
  {
    title: 'Pantau stok, promo, dan laporan dari satu sistem',
    body: 'Lihat menu yang laku, porsi yang menipis, dan tagihan yang sudah tutup tanpa buku kas terpisah.',
  },
  {
    title: 'Tamu memesan sendiri dari tautan di meja',
    body: 'Tidak perlu aplikasi. Pelanggan membuka menu, mengisi catatan, lalu memilih cara bayar.',
  },
];

const BANDS = [
  {
    id: 'kasir',
    kicker: 'Ora Repot Point of Sale',
    title: 'Kelola usaha di konter dengan kasir Ora Repot',
    body: 'Pilih menu, catat pilihan dan catatan, lalu kirim pesanan. Statusnya diikuti dari daftar pesanan.',
    points: ['Ambil pesanan dari menu', 'Ikuti status pesanan', 'Lihat meja yang sedang terisi'],
    mock: 'bill' as const,
  },
  {
    id: 'tamu',
    kicker: 'Menu tamu',
    title: 'Pesanan dari meja, tanpa antre di kasir',
    body: 'Setiap meja punya tautan. Tamu memilih menu, mengisi catatan, dan memilih cara bayar yang outlet nyalakan.',
    points: ['Menu per kategori', 'Catatan dan jumlah', 'Cara bayar yang outlet nyalakan'],
    mock: 'phone' as const,
  },
  {
    id: 'laporan',
    kicker: 'Laporan',
    title: 'Angka hari ini, langsung terbaca',
    body: 'Laporan menampilkan tagihan yang sudah tutup dan menu yang paling laku. Stok porsi dicatat per menu.',
    points: ['Tagihan yang sudah tutup', 'Menu yang paling laku', 'Pajak dan layanan outlet'],
    mock: 'report' as const,
  },
];

const PLACES = [
  { title: 'Kedai kopi', body: 'Antrian pendek, opsi minuman, meja yang cepat berganti.', icon: Coffee },
  { title: 'Rumah makan', body: 'Pesanan dari kasir atau dari tautan di meja.', icon: UtensilsCrossed },
  { title: 'Toko', body: 'Stok porsi dicatat per menu, sampai habis.', icon: ShoppingBag },
  { title: 'Salon', body: 'Tagihan layanan dicatat di kasir yang sama.', icon: Scissors },
];

const STEPS = [
  { n: '01', title: 'Buka kasir', body: 'Masuk ke kasir outlet dan pilih menu yang dijual hari ini.' },
  { n: '02', title: 'Atur meja', body: 'Beri tiap meja tautan supaya tamu bisa memesan sendiri.' },
  { n: '03', title: 'Terima pesanan', body: 'Kasir mencatat tagihan di konter. Tamu memesan dari tautan mejanya.' },
  { n: '04', title: 'Baca laporan', body: 'Tutup hari dengan tagihan lunas dan menu yang paling laku.' },
];

const FAQS = [
  {
    q: 'Apa itu Ora Repot POS?',
    a: 'Kasir untuk outlet: buka tagihan, atur meja, catat stok, dan baca laporan hari ini. Tamu memesan lewat tautan meja, tanpa memasang aplikasi.',
  },
  {
    q: 'Bagaimana cara mulai?',
    a: 'Buka kasir, susun menu dan kategori, lalu bagikan tautan meja. Menu tamu bisa dicoba di browser yang sama.',
  },
  {
    q: 'Apakah tamu perlu akun?',
    a: 'Tidak. Tamu membuka tautan meja, memilih menu, mengisi catatan, dan memilih cara bayar yang outlet nyalakan.',
  },
  {
    q: 'Apa yang bisa diatur di outlet?',
    a: 'Nama outlet, pajak, layanan, stok porsi, catatan promo, dan cara bayar. Laporan memilah tagihan yang sudah tutup.',
  },
];

function Mock({ kind }: { kind: 'bill' | 'phone' | 'report' }) {
  if (kind === 'phone') {
    return (
      <div className="mpos-phone" aria-hidden="true">
        <div className="mpos-phone-bar">Meja A3</div>
        <div className="mpos-phone-row">
          <span>Es kopi susu</span>
          <strong>28</strong>
        </div>
        <div className="mpos-phone-row">
          <span>Roti bakar</span>
          <strong>22</strong>
        </div>
        <div className="mpos-phone-total">
          <span>Total</span>
          <strong>50</strong>
        </div>
      </div>
    );
  }
  if (kind === 'report') {
    return (
      <div className="mpos-report" aria-hidden="true">
        <p>Hari ini</p>
        <strong>12 tagihan tutup</strong>
        <div className="mpos-bars">
          <i style={{ height: '46%' }} />
          <i style={{ height: '72%' }} />
          <i style={{ height: '58%' }} />
          <i style={{ height: '90%' }} />
          <i style={{ height: '64%' }} />
        </div>
      </div>
    );
  }
  return (
    <div className="mpos-bill" aria-hidden="true">
      <p>Tagihan · Meja A3</p>
      <div>
        <span>Es kopi susu</span>
        <span>1</span>
      </div>
      <div>
        <span>Roti bakar</span>
        <span>1</span>
      </div>
      <div className="mpos-bill-foot">
        <span>Kirim pesanan</span>
      </div>
    </div>
  );
}

export function PosMarketingPage() {
  const [slide, setSlide] = useState(0);
  const current = SLIDES[slide];

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSlide((value) => (value + 1) % SLIDES.length);
    }, 7000);
    return () => window.clearInterval(timer);
  }, []);

  function go(next: number) {
    setSlide((next + SLIDES.length) % SLIDES.length);
  }

  return (
    <PosFrame overlay>
      <section className="mpos-hero" aria-roledescription="carousel" aria-label="Pengenalan kasir">
        <div className="mpos-wrap mpos-hero-copy">
          <h1>{current.title}</h1>
          <p>{current.body}</p>
          <div className="mpos-hero-actions">
            <a className="mpos-pill mpos-pill-cyan" href={`${KASIR_APP_URL}/dashboard/pos`}>
              Buka kasir
            </a>
            <a className="mpos-pill mpos-pill-ghost" href={ORDER_APP_URL}>
              Menu tamu
            </a>
          </div>
          <div className="mpos-hero-nav">
            <button type="button" aria-label="Slide sebelumnya" onClick={() => go(slide - 1)}>
              <ArrowLeft size={18} />
            </button>
            <div className="mpos-dots" role="tablist" aria-label="Slide">
              {SLIDES.map((item, index) => (
                <button
                  key={item.title}
                  type="button"
                  role="tab"
                  aria-selected={index === slide}
                  aria-label={`Slide ${index + 1}`}
                  className={index === slide ? 'is-on' : undefined}
                  onClick={() => setSlide(index)}
                />
              ))}
            </div>
            <button type="button" aria-label="Slide berikutnya" onClick={() => go(slide + 1)}>
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </section>

      {BANDS.map((band, index) => (
        <section
          key={band.id}
          id={band.id}
          className={index % 2 === 0 ? 'mpos-band' : 'mpos-band mpos-band-paper'}
        >
          <div className={`mpos-wrap mpos-split ${index % 2 === 1 ? 'is-flip' : ''}`}>
            <div>
              <p className="mpos-kicker">{band.kicker}</p>
              <h2>{band.title}</h2>
              <p className="mpos-lead">{band.body}</p>
              <ul>
                {band.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
            <Mock kind={band.mock} />
          </div>
        </section>
      ))}

      <section className="mpos-places" id="usaha">
        <div className="mpos-wrap">
          <h2>Untuk berbagai jenis usaha</h2>
          <div className="mpos-place-grid">
            {PLACES.map((place) => {
              const Icon = place.icon;
              return (
                <article key={place.title}>
                  <span>
                    <Icon size={22} />
                  </span>
                  <h3>{place.title}</h3>
                  <p>{place.body}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="mpos-steps" id="mulai">
        <div className="mpos-wrap">
          <h2>Mulai dari kasir yang sudah bisa dibuka</h2>
          <div className="mpos-step-grid">
            {STEPS.map((step) => (
              <article key={step.n}>
                <strong>{step.n}</strong>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mpos-faq" id="faq">
        <div className="mpos-wrap mpos-faq-grid">
          <h2>FAQ</h2>
          <div>
            {FAQS.map((item) => (
              <details key={item.q}>
                <summary>{item.q}</summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="mpos-close">
        <div className="mpos-wrap">
          <h2>Coba kasirnya sekarang</h2>
          <p>Kasir dan menu tamu bisa dibuka langsung, tanpa akun.</p>
          <div className="mpos-hero-actions">
            <a className="mpos-pill mpos-pill-cyan" href={`${KASIR_APP_URL}/dashboard/pos`}>
              Buka kasir
            </a>
            <a className="mpos-pill mpos-pill-ghost" href={ORDER_APP_URL}>
              Menu tamu
            </a>
          </div>
        </div>
      </section>

    </PosFrame>
  );
}
