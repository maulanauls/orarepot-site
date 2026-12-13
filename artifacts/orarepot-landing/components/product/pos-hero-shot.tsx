'use client';

import { useLayoutEffect, useRef } from 'react';

type Pt = [number, number];
type Quad = { tl: Pt; tr: Pt; bl: Pt; br: Pt };

// Corners of the transparent screens, as fractions of hero-frame.png.
const LAPTOP: Quad = {
  tl: [0.223, 0.1058],
  tr: [0.6996, 0.0688],
  bl: [0.2456, 0.6965],
  br: [0.7185, 0.6101],
};
const PHONE: Quad = {
  tl: [0.0478, 0.3457],
  tr: [0.1737, 0.3332],
  bl: [0.051, 0.8656],
  br: [0.1762, 0.8402],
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

function place(el: HTMLElement, quad: Quad, width: number, height: number) {
  const tl = [quad.tl[0] * width, quad.tl[1] * height];
  const tr = [quad.tr[0] * width, quad.tr[1] * height];
  const bl = [quad.bl[0] * width, quad.bl[1] * height];
  const edge = Math.hypot(tr[0] - tl[0], tr[1] - tl[1]);
  el.style.width = `${edge}px`;
  el.style.height = `${Math.hypot(bl[0] - tl[0], bl[1] - tl[1])}px`;
  el.style.fontSize = `${edge * (el.classList.contains('pos-screen-phone') ? 0.084 : 0.05)}px`;
  project(el, quad, width, height);
  el.classList.add('is-fit');
}

export function PosHeroShot() {
  const shot = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLImageElement>(null);
  const laptop = useRef<HTMLDivElement>(null);
  const phone = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const root = shot.current;
    const img = frame.current;
    const lap = laptop.current;
    const mob = phone.current;
    if (!root || !img || !lap || !mob) return;

    const fit = () => {
      const box = img.getBoundingClientRect();
      if (box.width < 8 || box.height < 8) return;
      place(lap, LAPTOP, box.width, box.height);
      place(mob, PHONE, box.width, box.height);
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
      <div className="pos-screen pos-screen-phone" ref={phone}>
        <div className="hphone">
          <header>
            <b>09:41</b>
            <i />
          </header>
          <strong>Meja A3</strong>
          <figure>
            <img src={FOOD[0].src} alt="" />
            <figcaption>
              <b>{FOOD[0].name}</b>
              <em>Rp28.000</em>
            </figcaption>
          </figure>
          <span>Lihat pesanan</span>
        </div>
      </div>
      <div className="pos-screen pos-screen-laptop" ref={laptop}>
        <div className="hlap">
          <header>
            <strong>Kasir</strong>
            <span>Meja A3</span>
          </header>
          <div className="hlap-grid">
            {FOOD.map((item) => (
              <article key={item.name}>
                <img src={item.src} alt="" />
                <b>{item.name}</b>
                <small>Rp{item.price.replace('rb', '.000')}</small>
              </article>
            ))}
          </div>
          <footer>
            <div>
              <b>Total</b>
              <span>Rp55.000</span>
            </div>
            <em className="hlap-send">Kirim pesanan</em>
          </footer>
        </div>
      </div>
      <img
        ref={frame}
        className="hero-shot-frame"
        src="/pos/hero-frame.png"
        width={1720}
        height={1024}
        alt=""
      />
    </div>
  );
}
