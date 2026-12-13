const PLATES = {
  kopi: '/pos/kopi.jpg',
  roti: '/pos/roti.jpg',
  pisang: '/pos/pisang.jpg',
  teh: '/pos/teh.jpg',
} as const;

function Plate({ kind }: { kind: keyof typeof PLATES }) {
  return (
    <span className={`art-plate is-${kind}`}>
      <img src={PLATES[kind]} alt="" />
    </span>
  );
}

const MENU = [
  { name: 'Es kopi susu', price: '28.000', kind: 'kopi' as const, note: 'Less ice' },
  { name: 'Roti bakar', price: '22.000', kind: 'roti' as const, note: 'Keju' },
  { name: 'Pisang goreng', price: '18.000', kind: 'pisang' as const, note: 'Cokelat' },
  { name: 'Teh tarik', price: '15.000', kind: 'teh' as const, note: 'Hangat' },
];

export function BillArt() {
  return (
    <div className="dev-mac" aria-hidden="true">
      <div className="dev-mac-lid">
        <span className="dev-mac-notch" />
        <div className="dev-mac-glass">
        <div className="art-pos">
      <div className="art-chrome">
        <strong>Kasir</strong>
        <span className="art-chip">Meja A3</span>
      </div>
      <div className="art-pos-body">
        <div className="art-tiles">
          <div className="art-cats">
            <span className="is-on">Kopi</span>
            <span>Makanan</span>
          </div>
          {MENU.map((item, index) => (
            <div key={item.name} className={index === 0 ? 'art-tile is-on' : 'art-tile'}>
              <Plate kind={item.kind} />
              <b>{item.name}</b>
              <small>Rp{item.price}</small>
            </div>
          ))}
        </div>
        <aside className="art-ticket">
          <p>Pesanan</p>
          <div>
            <span>
              <i>1×</i>Es kopi susu
            </span>
            <b>28rb</b>
          </div>
          <div>
            <span>
              <i>1×</i>Roti bakar
            </span>
            <b>22rb</b>
          </div>
          <div>
            <span>Pajak</span>
            <b>5rb</b>
          </div>
          <div className="art-total">
            <span>Total</span>
            <b>55rb</b>
          </div>
          <span className="art-send">Kirim pesanan</span>
        </aside>
      </div>
        </div>
        </div>
      </div>
      <div className="dev-mac-base">
        <div className="dev-mac-keys" />
        <div className="dev-mac-pad" />
      </div>
    </div>
  );
}

function PhoneFrame() {
  return (
    <span className="dev-corners" aria-hidden="true">
      {(['tl', 'tr', 'bl', 'br'] as const).map((side) => (
        <img key={side} className={side} src={`/pos/frame-${side}.png`} alt="" />
      ))}
      <i className="t" />
      <i className="b" />
      <i className="l" />
      <i className="r" />
    </span>
  );
}

export function PhoneArt() {
  return (
    <div className="dev-iphone" aria-hidden="true">
      <PhoneFrame />
      <span className="dev-iphone-silent" />
      <span className="dev-iphone-vol" />
      <span className="dev-iphone-power" />
      <div className="dev-iphone-bezel">
        <span className="dev-island" />
        <div className="art-screen">
        <img className="screen-cap is-tl" src="/pos/cap-w-tl.png" alt="" />
        <img className="screen-cap is-tr" src="/pos/cap-w-tr.png" alt="" />
        <img className="screen-cap is-bl" src="/pos/cap-k-bl.png" alt="" />
        <img className="screen-cap is-br" src="/pos/cap-k-br.png" alt="" />
        <div className="art-status">
          <b>09:41</b>
          <svg viewBox="0 0 68 13" aria-hidden="true">
            <rect x="0" y="8" width="3" height="4" rx="0.7" fill="#0c1413" />
            <rect x="5" y="5" width="3" height="7" rx="0.7" fill="#0c1413" />
            <rect x="10" y="2.5" width="3" height="9.5" rx="0.7" fill="#0c1413" />
            <rect x="15" y="0.5" width="3" height="11.5" rx="0.7" fill="#0c1413" />
            <rect x="46" y="1.5" width="18" height="10" rx="2.2" fill="none" stroke="#0c1413" strokeWidth="1.2" />
            <rect x="64.4" y="4.5" width="1.6" height="4" rx="0.6" fill="#0c1413" />
            <rect x="48.2" y="3.5" width="12" height="6" rx="1" fill="#0c1413" />
          </svg>
        </div>
        <div className="art-phone-top">
          <strong>Kedai Halaman</strong>
          <small>Meja A3</small>
        </div>
        <div className="art-pills">
          <span className="is-on">Kopi</span>
          <span>Makanan</span>
          <span>Camilan</span>
        </div>
        {MENU.slice(0, 3).map((item) => (
          <article key={item.name} className="art-dish">
            <Plate kind={item.kind} />
            <div>
              <b>{item.name}</b>
              <small>{item.note}</small>
              <em>Rp{item.price}</em>
            </div>
          </article>
        ))}
        <div className="art-cart">
          <span>
            2 barang
            <small>Rp50.000</small>
          </span>
          <b>Lihat pesanan</b>
        </div>
        </div>
      </div>
    </div>
  );
}

const BARS = [42, 68, 54, 86, 62, 74, 48];
const HOURS = ['10', '11', '12', '13', '14', '15', '16'];
const RANKS = [
  { name: 'Es kopi susu', count: '18' },
  { name: 'Roti bakar', count: '11' },
  { name: 'Teh tarik', count: '7' },
];

export function ReportArt() {
  return (
    <div className="dev-ipad" aria-hidden="true">
      <span className="dev-ipad-cam" />
      <div className="dev-ipad-bezel">
    <div className="art-report">
      <div className="art-report-head">
        <div>
          <small>Hari ini</small>
          <strong>Rp612.400</strong>
        </div>
        <span className="art-chip is-lime">12 tutup</span>
      </div>
      <div className="art-kpis">
        <div>
          <small>Bon</small>
          <b>12</b>
        </div>
        <div>
          <small>Meja isi</small>
          <b>8</b>
        </div>
        <div>
          <small>Paling laku</small>
          <b>Kopi</b>
        </div>
      </div>
      <div className="art-chart">
        {BARS.map((height, index) => (
          <i key={HOURS[index]} className={index === 3 ? 'is-peak' : undefined} style={{ height: `${height}%` }} />
        ))}
      </div>
      <div className="art-hours">
        {HOURS.map((hour) => (
          <span key={hour}>{hour}</span>
        ))}
      </div>
      <ol className="art-rank">
        {RANKS.map((row, index) => (
          <li key={row.name}>
            <span>{index + 1}</span>
            {row.name}
            <b>{row.count}</b>
          </li>
        ))}
      </ol>
    </div>
      </div>
    </div>
  );
}
