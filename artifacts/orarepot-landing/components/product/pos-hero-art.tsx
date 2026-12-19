'use client';

import { Check, Minus, Plus, Search } from 'lucide-react';
import { DeviceFrame, HudCard } from '@/components/home/home-art';

const MENU = [
  { src: '/pos/kopi.jpg', name: 'Es kopi susu', price: 'Rp28.000', tag: 'Kopi' },
  { src: '/pos/roti.jpg', name: 'Roti bakar', price: 'Rp22.000', tag: 'Makanan' },
  { src: '/pos/pisang.jpg', name: 'Pisang goreng', price: 'Rp18.000', tag: 'Camilan' },
  { src: '/pos/teh.jpg', name: 'Teh tarik', price: 'Rp15.000', tag: 'Teh' },
];

function CashierScreen() {
  return (
    <div className="posx">
      <div className="posx-bar">
        <strong>Kasir</strong>
        <span className="posx-search">
          <Search size={10} /> Cari menu
        </span>
        <span className="posx-chip">Meja A3</span>
      </div>
      <div className="posx-body">
        <div className="posx-menu">
          <div className="posx-cats">
            <span className="on">Semua</span>
            <span>Kopi</span>
            <span>Makanan</span>
            <span>Camilan</span>
          </div>
          <div className="posx-grid">
            {MENU.map((item, i) => (
              <article key={item.name} className={i < 2 ? 'picked' : undefined}>
                <img src={item.src} alt="" />
                <b>{item.name}</b>
                <small>{item.price}</small>
              </article>
            ))}
          </div>
        </div>
        <aside className="posx-ticket">
          <p className="posx-ticket-head">
            <b>Pesanan #101</b>
            <span>Meja A3</span>
          </p>
          <p><span>1× Es kopi susu</span><span>28.000</span></p>
          <p><span>1× Roti bakar</span><span>22.000</span></p>
          <p className="posx-muted"><span>Pajak 10%</span><span>5.000</span></p>
          <p className="posx-total"><span>Total</span><span>Rp55.000</span></p>
          <div className="posx-pay">
            <span>Tunai</span>
            <span className="on">QRIS</span>
          </div>
          <span className="posx-cta">Bayar</span>
        </aside>
      </div>
    </div>
  );
}

function ReportScreen() {
  const bars = [38, 52, 44, 70, 92, 64, 48];
  return (
    <div className="posx">
      <div className="posx-bar">
        <strong>Laporan hari ini</strong>
        <span className="posx-chip">19 Des</span>
      </div>
      <div className="posx-kpis">
        <p><small>Penjualan</small><b>Rp612.400</b></p>
        <p><small>Tagihan</small><b>12</b></p>
        <p><small>Rata-rata</small><b>Rp51.000</b></p>
      </div>
      <div className="posx-report">
        <div className="posx-chart">
          <small>Per jam</small>
          <div>
            {bars.map((h, i) => (
              <i key={i} style={{ height: `${h}%` }} className={i === 4 ? 'peak' : undefined} />
            ))}
          </div>
        </div>
        <div className="posx-top">
          <small>Menu terlaris</small>
          {MENU.slice(0, 3).map((item, i) => (
            <p key={item.name}>
              <img src={item.src} alt="" />
              <span>{item.name}</span>
              <i style={{ width: `${86 - i * 22}%` }} />
            </p>
          ))}
        </div>
      </div>
      <p className="posx-alert">Roti bakar sisa 4 porsi</p>
    </div>
  );
}

function GuestScreen() {
  return (
    <div className="posx posx-guest">
      <div className="posx-guest-head">
        <strong>Kedai Halaman</strong>
        <small>Meja A3 · pesan dari meja</small>
      </div>
      <div className="posx-cats">
        <span className="on">Kopi</span>
        <span>Makanan</span>
        <span>Camilan</span>
      </div>
      <div className="posx-guest-list">
        {MENU.slice(0, 3).map((item, i) => (
          <p key={item.name}>
            <img src={item.src} alt="" />
            <span>
              <b>{item.name}</b>
              <small>{item.price}</small>
            </span>
            <span className="posx-qty">
              <Minus size={9} />
              <b>{i < 2 ? 1 : 0}</b>
              <Plus size={9} />
            </span>
          </p>
        ))}
      </div>
      <div className="posx-guest-cart">
        <span>
          <b>2 item</b>
          <small>Rp50.000</small>
        </span>
        <em>Pesan</em>
      </div>
    </div>
  );
}

/** A deterministic QR-like pattern; decorative only. */
function QrMark() {
  const n = 21;
  const cells: [number, number][] = [];
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      const finder = (x < 8 && y < 8) || (x > n - 9 && y < 8) || (x < 8 && y > n - 9);
      if (finder) continue;
      if (((x * 7 + y * 13 + x * y) % 5) < 2) cells.push([x, y]);
    }
  }
  const finderAt = (fx: number, fy: number) => (
    <g key={`${fx}-${fy}`}>
      <rect x={fx} y={fy} width="7" height="7" fill="#0c1413" />
      <rect x={fx + 1} y={fy + 1} width="5" height="5" fill="#fff" />
      <rect x={fx + 2} y={fy + 2} width="3" height="3" fill="#0c1413" />
    </g>
  );
  return (
    <svg viewBox={`0 0 ${n} ${n}`} className="posx-qr" shapeRendering="crispEdges">
      <rect width={n} height={n} fill="#fff" />
      {cells.map(([x, y]) => (
        <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill="#0c1413" />
      ))}
      {finderAt(0, 0)}
      {finderAt(n - 7, 0)}
      {finderAt(0, n - 7)}
    </svg>
  );
}

function Stand() {
  return (
    <div className="posx-stand" aria-hidden="true">
      <span className="posx-stand-neck" />
      <span className="posx-stand-base" />
    </div>
  );
}

/** POS hero illustration: one scene per slide. */
export function PosHeroArt({ slide }: { slide: number }) {
  return (
    <div className={`need-art posx-stage posx-stage-${slide}`} aria-hidden="true" key={slide}>
      <div className="home-hero-glow" />
      {slide === 0 && (
        <>
          <div className="need-dev posx-terminal">
            <DeviceFrame kind="landscape">
              <CashierScreen />
            </DeviceFrame>
            <Stand />
          </div>
          <div className="need-dev posx-printer">
            <span className="posx-paper">
              <b>KEDAI HALAMAN</b>
              <i />
              <span><em>Es kopi susu</em><em>28.000</em></span>
              <span><em>Roti bakar</em><em>22.000</em></span>
              <i />
              <span><em>TOTAL</em><em>55.000</em></span>
              <small>LUNAS · QRIS</small>
            </span>
            <span className="posx-printer-body" />
          </div>
          <HudCard className="posx-hud-a" label="Tagihan // #101" value="Rp55.000" status="Lunas · QRIS" live bar />
        </>
      )}
      {slide === 1 && (
        <>
          <div className="need-dev posx-terminal">
            <DeviceFrame kind="landscape">
              <ReportScreen />
            </DeviceFrame>
            <Stand />
          </div>
          <HudCard className="posx-hud-b" label="Stok // Roti bakar" value="4" unit="porsi" status="Hampir habis" live bar />
        </>
      )}
      {slide === 2 && (
        <>
          <div className="posx-tent">
            <span className="posx-tent-card">
              <small>MEJA</small>
              <b>A3</b>
              <QrMark />
              <em>Pindai untuk pesan</em>
            </span>
          </div>
          <div className="need-dev posx-guest-phone">
            <DeviceFrame kind="phone">
              <GuestScreen />
            </DeviceFrame>
          </div>
          <HudCard className="posx-hud-c" label="Meja // A3" value="2" unit="item" status="Masuk ke dapur" live bar />
          <span className="posx-check"><Check size={14} /> Tanpa aplikasi</span>
        </>
      )}
    </div>
  );
}
