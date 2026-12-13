'use client';

import { useLayoutEffect, useRef } from 'react';

type Pt = [number, number];
type Quad = { tl: Pt; tr: Pt; bl: Pt; br: Pt };

// Screen corners on hero-frame.png, from the PSD. Order is top-left, top-right, bottom-left, bottom-right.
const LAPTOP: Quad = {
  tl: [0.1813, 0.034],
  tr: [0.8337, 0.0332],
  bl: [0.1834, 0.7907],
  br: [0.8315, 0.7912],
};
const TABLET: Quad = {
  tl: [0.685, 0.1873],
  tr: [0.9799, 0.1871],
  bl: [0.6844, 0.9579],
  br: [0.9781, 0.9575],
};
const PHONE: Quad = {
  tl: [0.1178, 0.245],
  tr: [0.2648, 0.2995],
  bl: [0.0045, 0.8952],
  br: [0.1527, 0.9673],
};

const FOOD = [
  { src: '/pos/kopi.jpg', name: 'Es kopi susu', price: '28rb' },
  { src: '/pos/roti.jpg', name: 'Roti bakar', price: '22rb' },
  { src: '/pos/pisang.jpg', name: 'Pisang goreng', price: '18rb' },
  { src: '/pos/teh.jpg', name: 'Teh tarik', price: '15rb' },
];

function adj(m: number[]) {
  return [
    m[4] * m[8] - m[5] * m[7],
    m[2] * m[7] - m[1] * m[8],
    m[1] * m[5] - m[2] * m[4],
    m[5] * m[6] - m[3] * m[8],
    m[0] * m[8] - m[2] * m[6],
    m[2] * m[3] - m[0] * m[5],
    m[3] * m[7] - m[4] * m[6],
    m[1] * m[6] - m[0] * m[7],
    m[0] * m[4] - m[1] * m[3],
  ];
}

function multmm(a: number[], b: number[]) {
  const c = Array(9).fill(0);
  for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 3; j++) {
      let sum = 0;
      for (let k = 0; k < 3; k++) sum += a[3 * i + k] * b[3 * k + j];
      c[3 * i + j] = sum;
    }
  }
  return c;
}

function multmv(m: number[], v: number[]) {
  return [
    m[0] * v[0] + m[1] * v[1] + m[2] * v[2],
    m[3] * v[0] + m[4] * v[1] + m[5] * v[2],
    m[6] * v[0] + m[7] * v[1] + m[8] * v[2],
  ];
}

function basisToPoints(x1: number, y1: number, x2: number, y2: number, x3: number, y3: number, x4: number, y4: number) {
  const m = [x1, x2, x3, y1, y2, y3, 1, 1, 1];
  const v = multmv(adj(m), [x4, y4, 1]);
  return multmm(m, [v[0], 0, 0, 0, v[1], 0, 0, 0, v[2]]);
}

function project(el: HTMLElement, quad: Quad, width: number, height: number) {
  const { tl, tr, bl, br } = quad;
  const s = basisToPoints(0, 0, el.offsetWidth, 0, 0, el.offsetHeight, el.offsetWidth, el.offsetHeight);
  const d = basisToPoints(
    tl[0] * width,
    tl[1] * height,
    tr[0] * width,
    tr[1] * height,
    bl[0] * width,
    bl[1] * height,
    br[0] * width,
    br[1] * height,
  );
  const t = multmm(d, adj(s));
  const n = t[8] || 1;
  for (let i = 0; i < 9; i++) t[i] /= n;
  const m = [t[0], t[3], 0, t[6], t[1], t[4], 0, t[7], 0, 0, 1, 0, t[2], t[5], 0, t[8]];
  el.style.transform = `matrix3d(${m.join(',')})`;
}

function place(el: HTMLElement, quad: Quad, width: number, height: number, scale: number, radius = 0) {
  const tl = [quad.tl[0] * width, quad.tl[1] * height];
  const tr = [quad.tr[0] * width, quad.tr[1] * height];
  const bl = [quad.bl[0] * width, quad.bl[1] * height];
  const edge = Math.hypot(tr[0] - tl[0], tr[1] - tl[1]);
  el.style.width = `${edge}px`;
  el.style.height = `${Math.hypot(bl[0] - tl[0], bl[1] - tl[1])}px`;
  el.style.fontSize = `${edge * scale}px`;
  el.style.borderRadius = radius ? `${edge * radius}px` : '0';
  project(el, quad, width, height);
  el.classList.add('is-fit');
}

export function PosHeroShot() {
  const shot = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLImageElement>(null);
  const laptop = useRef<HTMLDivElement>(null);
  const tablet = useRef<HTMLDivElement>(null);
  const phone = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const root = shot.current;
    const img = frame.current;
    const lap = laptop.current;
    const tab = tablet.current;
    const mob = phone.current;
    if (!root || !img || !lap || !tab || !mob) return;

    const fit = () => {
      const box = img.getBoundingClientRect();
      if (box.width < 8 || box.height < 8) return;
      place(lap, LAPTOP, box.width, box.height, 0.032, 0.016);
      place(tab, TABLET, box.width, box.height, 0.058, 0.03);
      place(mob, PHONE, box.width, box.height, 0.086, 0.17);
    };

    fit();
    img.addEventListener('load', fit);
    const observer = new ResizeObserver(fit);
    observer.observe(root);
    return () => {
      img.removeEventListener('load', fit);
      observer.disconnect();
    };
  }, []);

  return (
    <div className="hero-shot" ref={shot} aria-hidden="true">
      <div className="pos-screen pos-screen-laptop" ref={laptop}>
        <div className="hlap">
          <aside className="hlap-ticket">
            <div className="hlap-order">
              <b>+</b>
              <span>101</span>
            </div>
            <div className="hlap-lines">
              <p>
                <b>Es kopi susu</b>
                <small>1</small>
                <em>Rp28.000</em>
              </p>
              <p>
                <b>Roti bakar</b>
                <small>1</small>
                <em>Rp22.000</em>
              </p>
            </div>
            <div className="hlap-sum">
              <p>
                <span>Total</span>
                <b>Rp50.000</b>
              </p>
            </div>
            <div className="hlap-pad">
              {['1', '2', '3', 'Qty', '4', '5', '6', '⌫'].map((key) => (
                <i key={key} className={key === 'Qty' ? 'is-on' : key === '⌫' ? 'is-del' : undefined}>
                  {key}
                </i>
              ))}
            </div>
            <em>Bayar</em>
          </aside>
          <div className="hlap-catalog">
            <header>
              <label>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <circle cx="11" cy="11" r="6" />
                  <path d="m16 16 4 4" />
                </svg>
                Cari menu
              </label>
              <span>
                <b>A</b>
                Kasir
              </span>
            </header>
            <div className="hlap-grid">
              {[...FOOD, FOOD[0], FOOD[3]].map((item, index) => (
                <article key={`${item.name}-${index}`}>
                  <img src={item.src} alt="" />
                  <b>{item.name}</b>
                  <small>Rp{item.price.replace('rb', '.000')}</small>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="pos-screen pos-screen-phone" ref={phone}>
        <div className="hphone">
          <header>
            <strong>Kedai Halaman</strong>
            <small>Meja A3</small>
          </header>
          <nav>
            <b>Kopi</b>
            <span>Makanan</span>
            <span>Camilan</span>
          </nav>
          <div className="hphone-list">
            {[
              { src: FOOD[0].src, name: 'Es kopi susu', note: 'Less ice', price: 'Rp28.000' },
              { src: FOOD[1].src, name: 'Roti bakar', note: 'Keju', price: 'Rp22.000' },
              { src: FOOD[2].src, name: 'Pisang goreng', note: 'Cokelat', price: 'Rp18.000' },
            ].map((item) => (
              <article key={item.name}>
                <img src={item.src} alt="" />
                <div>
                  <b>{item.name}</b>
                  <small>{item.note}</small>
                  <em>{item.price}</em>
                </div>
              </article>
            ))}
          </div>
          <footer>
            <div>
              <b>2 barang</b>
              <small>Rp50.000</small>
            </div>
            <em>Lihat pesanan</em>
          </footer>
        </div>
      </div>
      <div className="pos-screen pos-screen-tablet" ref={tablet}>
        <div className="htab">
          <header>
            <strong>Dapur</strong>
            <span>Diproses</span>
          </header>
          <div className="htab-floor">
            <b>Meja</b>
            <div>
              {[
                { n: '1' },
                { n: '2', state: 'is-busy' },
                { n: 'A3', state: 'is-on' },
                { n: '4' },
                { n: '5', state: 'is-busy' },
                { n: '6' },
                { n: '7' },
                { n: '8' },
              ].map((table) => (
                <i key={table.n} className={table.state}>
                  {table.n}
                </i>
              ))}
            </div>
          </div>
          <div className="htab-orders">
            {[
              { table: 'Meja A3', items: ['Es kopi susu', 'Roti bakar'] },
              { table: 'Meja 5', items: ['Pisang goreng', 'Teh tarik'] },
            ].map((order) => (
              <article key={order.table}>
                <header>
                  <b>{order.table}</b>
                  <span>Diproses</span>
                </header>
                {order.items.map((item) => (
                  <p key={item}>{item}</p>
                ))}
                <em>Siap</em>
              </article>
            ))}
          </div>
        </div>
      </div>
      <img
        ref={frame}
        className="hero-shot-frame"
        src="/pos/hero-frame.png"
        width={2800}
        height={1514}
        alt=""
      />
    </div>
  );
}
