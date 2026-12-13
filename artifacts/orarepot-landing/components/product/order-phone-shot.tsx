'use client';

import { useLayoutEffect, useRef } from 'react';

type Pt = [number, number];
type Quad = { tl: Pt; tr: Pt; bl: Pt; br: Pt };

// Screen of smartphone-mockup.psd, as fractions of order-phone.png.
const SCREEN: Quad = {
  tl: [0.0134, 0.1014],
  tr: [0.2655, 0.0084],
  bl: [0.3325, 0.7863],
  br: [0.5821, 0.6518],
};

const FOOD = [
  { src: '/pos/kopi.jpg', name: 'Es kopi susu', price: 'Rp28.000' },
  { src: '/pos/roti.jpg', name: 'Roti bakar', price: 'Rp22.000' },
  { src: '/pos/pisang.jpg', name: 'Pisang goreng', price: 'Rp18.000' },
  { src: '/pos/teh.jpg', name: 'Teh tarik', price: 'Rp15.000' },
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

export function OrderPhoneShot() {
  const shot = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLImageElement>(null);
  const screen = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const root = shot.current;
    const img = frame.current;
    const el = screen.current;
    if (!root || !img || !el) return;

    const fit = () => {
      const box = img.getBoundingClientRect();
      if (box.width < 8 || box.height < 8) return;
      const { tl, tr, bl, br } = SCREEN;
      const edge = Math.hypot((tr[0] - tl[0]) * box.width, (tr[1] - tl[1]) * box.height);
      const height = Math.hypot((bl[0] - tl[0]) * box.width, (bl[1] - tl[1]) * box.height);
      el.style.width = `${edge}px`;
      el.style.height = `${height}px`;
      el.style.fontSize = `${edge * 0.076}px`;
      el.style.borderRadius = `${edge * 0.12}px`;
      const s = basisToPoints(0, 0, el.offsetWidth, 0, 0, el.offsetHeight, el.offsetWidth, el.offsetHeight);
      const d = basisToPoints(
        tl[0] * box.width,
        tl[1] * box.height,
        tr[0] * box.width,
        tr[1] * box.height,
        bl[0] * box.width,
        bl[1] * box.height,
        br[0] * box.width,
        br[1] * box.height,
      );
      const t = multmm(d, adj(s));
      const n = t[8] || 1;
      for (let i = 0; i < 9; i++) t[i] /= n;
      const m = [t[0], t[3], 0, t[6], t[1], t[4], 0, t[7], 0, 0, 1, 0, t[2], t[5], 0, t[8]];
      el.style.transform = `matrix3d(${m.join(',')})`;
      el.classList.add('is-fit');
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
    <div className="order-phone" ref={shot} aria-hidden="true">
      <div className="order-screen" ref={screen}>
        <div className="omenu">
          <header>
            <strong>Kedai Halaman</strong>
            <small>Meja A3</small>
          </header>
          <nav>
            <b>Kopi</b>
            <span>Makanan</span>
            <span>Camilan</span>
          </nav>
          <div className="omenu-list">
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
            <span>Lihat pesanan</span>
          </footer>
        </div>
      </div>
      <img
        ref={frame}
        className="order-phone-frame"
        src="/pos/order-phone.png"
        width={2200}
        height={1863}
        alt=""
      />
    </div>
  );
}
