'use client';

import { useEffect, useState, type ReactNode } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import {
  AiScreen,
  BroadcastScreen,
  ChatScreen,
  DeviceFrame,
  DigitalScreen,
  HudCard,
  ListScreen,
  OtpScreen,
} from '@/components/home/home-art';
import type { ProductSlug } from '@/content/products';

const DURATION = 6000;

type Slide = { art: ReactNode };

function phone(screen: ReactNode, cls = 'need-dev need-dev-main') {
  return (
    <div className={cls}>
      <DeviceFrame kind="phone">{screen}</DeviceFrame>
    </div>
  );
}

/** Three slides per product, one per highlight. Copy is Indonesian like the page. */
function slidesFor(slug: ProductSlug): Slide[] {
  if (slug === 'agentic-ai') {
    return [
      {
        art: (
          <>
            {phone(<AiScreen />)}
            <HudCard className="need-float-a" label="AI // Chat" value="Online" status="Balas stok & harga" live bar />
          </>
        ),
      },
      {
        art: (
          <>
            {phone(
              <ChatScreen
                title="Asisten Ora Repot"
                sub="Follow-up otomatis"
                lines={[
                  { dir: 'note', text: 'Kemarin' },
                  { dir: 'out', text: 'Kak Dina, pesanan roti bakarnya sudah sampai? Ada yang bisa kami bantu?' },
                  { dir: 'in', text: 'Sudah, enak banget!' },
                  { dir: 'out', text: 'Terima kasih, Kak. Minggu ini es kopi susu diskon 10%.' },
                ]}
              />,
            )}
            <HudCard className="need-float-b" label="Follow-up // Auto" value="H+1" status="Setelah pembelian" />
          </>
        ),
      },
      {
        art: (
          <>
            {phone(
              <ChatScreen
                title="Asisten Ora Repot"
                sub="Online"
                lines={[
                  { dir: 'in', text: 'Pesanan saya salah kirim, Kak.' },
                  { dir: 'out', text: 'Maaf ya, Kak. Saya teruskan ke tim kami sekarang.' },
                  { dir: 'note', text: 'Admin Rina bergabung' },
                  { dir: 'out', text: 'Halo Kak, saya Rina. Saya bantu tukar pesanannya ya.' },
                ]}
              />,
            )}
            <HudCard className="need-float-a" label="Eskalasi // Tim" value="Admin" status="Diteruskan ke manusia" live bar />
          </>
        ),
      },
    ];
  }
  if (slug === 'waba-messaging') {
    return [
      {
        art: (
          <>
            {phone(
              <ChatScreen
                title="Ora Repot"
                sub="Akun bisnis resmi"
                lines={[
                  { dir: 'note', text: 'Pesan ini dari akun bisnis resmi' },
                  { dir: 'out', text: 'Halo Kak, terima kasih sudah berbelanja di Kedai Halaman.' },
                  { dir: 'in', text: 'Sama-sama!' },
                ]}
              />,
            )}
            <HudCard className="need-float-a" label="Jalur // Meta" value="Official" status="WhatsApp Business API" live bar />
          </>
        ),
      },
      {
        art: (
          <>
            {phone(<BroadcastScreen />)}
            <HudCard className="need-float-b" label="Kampanye // Sore" value="1.240" unit="terkirim" status="Laporan per pesan" live bar />
          </>
        ),
      },
      {
        art: (
          <>
            {phone(<OtpScreen />)}
            <HudCard className="need-float-a" label="Kode // OTP" value="482193" status="Berlaku 5 menit" live bar />
          </>
        ),
      },
    ];
  }
  return [
    {
      art: (
        <>
          {phone(<DigitalScreen />)}
          <HudCard className="need-float-a" label="H2H // Pulsa" value="50.000" status="Sukses · Telkomsel" live bar />
        </>
      ),
    },
    {
      art: (
        <>
          {phone(
            <ListScreen
              balanceLabel="Voucher game"
              balance="MLBB · Free Fire"
              title="Pilih nominal"
              rows={[
                { name: '86 Diamond', tag: 'Mobile Legends', side: 'Rp 24.000' },
                { name: '172 Diamond', tag: 'Mobile Legends', side: 'Rp 47.000' },
                { name: '140 Diamond', tag: 'Free Fire', side: 'Rp 20.000' },
                { name: 'Weekly Pass', tag: 'Mobile Legends', side: 'Rp 28.000' },
              ]}
            />,
          )}
          <HudCard className="need-float-b" label="Voucher // Game" value="86" unit="diamond" status="Masuk ke akun" />
        </>
      ),
    },
    {
      art: (
        <>
          {phone(
            <ListScreen
              balanceLabel="Total bayar"
              balance="Rp 50.500"
              title="Ringkasan"
              rows={[
                { name: 'Pulsa 50.000', tag: '0812-xxxx-1234', side: 'Rp 50.000' },
                { name: 'Biaya layanan', tag: 'Sekali bayar', side: 'Rp 500' },
              ]}
              action="Bayar dengan QRIS"
            />,
          )}
          <HudCard className="need-float-a" label="Bayar // QRIS" value="1" unit="langkah" status="Langsung sukses" live bar />
        </>
      ),
    },
  ];
}

export function ProductSlides({ slug, highlights }: { slug: ProductSlug; highlights: string[] }) {
  const slides = slidesFor(slug);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [still, setStill] = useState(false);

  useEffect(() => {
    setStill(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }, []);

  useEffect(() => {
    if (paused || still) return;
    const timer = window.setTimeout(() => setIndex((i) => (i + 1) % slides.length), DURATION);
    return () => window.clearTimeout(timer);
  }, [index, paused, still, slides.length]);

  const go = (step: number) => setIndex((i) => (i + step + slides.length) % slides.length);

  return (
    <div
      className="pslides"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="need-art pslides-stage" aria-hidden="true" key={index}>
        <div className="home-hero-glow" />
        {slides[index].art}
      </div>
      <div className="pslides-controls">
        <button type="button" className="pslides-arrow" onClick={() => go(-1)} aria-label="Slide sebelumnya">
          <ChevronLeft size={18} />
        </button>
        <div className="pslides-tabs" role="tablist" aria-label="Sorotan produk">
          {highlights.slice(0, slides.length).map((text, i) => (
            <button
              key={text}
              type="button"
              role="tab"
              aria-selected={i === index}
              className={i === index ? 'pslides-tab on' : 'pslides-tab'}
              onClick={() => setIndex(i)}
              style={{ ['--pslides-ms' as string]: `${DURATION}ms` }}
            >
              <span className="pslides-num">0{i + 1}</span>
              <span className="pslides-text">{text}</span>
              <i className={paused || still ? 'pslides-bar paused' : 'pslides-bar'} />
            </button>
          ))}
        </div>
        <button type="button" className="pslides-arrow" onClick={() => go(1)} aria-label="Slide berikutnya">
          <ChevronRight size={18} />
        </button>
      </div>
    </div>
  );
}
