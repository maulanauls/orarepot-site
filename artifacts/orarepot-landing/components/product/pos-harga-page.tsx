import Link from 'next/link';
import { Check, Minus } from 'lucide-react';
import { PosFrame } from '@/components/product/pos-frame';
import { POS_COMPARE, POS_PLANS, type Cell } from '@/content/pos-plans';
import { KASIR_APP_URL } from '@/lib/kasir-app';

const FAQS = [
  {
    q: 'Apakah kasir bisa dicoba dulu?',
    a: 'Bisa. Kasir dan menu tamu bisa dibuka di browser tanpa akun, sebelum memilih paket.',
  },
  {
    q: 'Harga dihitung dari apa?',
    a: 'Setiap paket dihitung per outlet, per bulan. Outlet yang berbeda boleh memakai paket yang berbeda.',
  },
  {
    q: 'Apa yang tidak termasuk harga paket?',
    a: 'Printer struk, laci, dan perangkat lain dibeli terpisah kalau outlet membutuhkannya.',
  },
  {
    q: 'Bagaimana cara mulai berlangganan?',
    a: 'Buka kasir dan susun menu outlet dulu. Tim Ora Repot menyusul untuk mengaktifkan paket yang dipilih.',
  },
];

function CellView({ value }: { value: Cell }) {
  if (value === true) {
    return (
      <span className="mpos-yes">
        <Check size={16} strokeWidth={3} aria-hidden="true" />
        <span className="mpos-sr">Termasuk</span>
      </span>
    );
  }
  if (value === false) {
    return (
      <span className="mpos-no">
        <Minus size={16} aria-hidden="true" />
        <span className="mpos-sr">Tidak termasuk</span>
      </span>
    );
  }
  return <span>{value}</span>;
}

export function PosHargaPage() {
  return (
    <PosFrame>
      <section className="mpos-price-hero">
        <div className="mpos-wrap">
          <p className="mpos-kicker">Ora Repot POS</p>
          <h1>Harga kasir per outlet</h1>
          <p>Pilih paket sesuai ramainya outlet. Kasirnya bisa dicoba sebelum berlangganan.</p>
        </div>
      </section>

      <section className="mpos-price-board" aria-label="Paket kasir">
        <div className="mpos-wrap mpos-price-grid">
          {POS_PLANS.map((plan) => (
            <article key={plan.id} className={plan.popular ? 'is-popular' : undefined}>
              {plan.popular && <span className="mpos-badge">Populer</span>}
              <h2>{plan.name}</h2>
              <p className="mpos-price">
                <span>Rp</span>
                {plan.priceLabel}
              </p>
              <p className="mpos-period">{plan.period}</p>
              <p className="mpos-price-summary">{plan.summary}</p>
              <a className="mpos-pill mpos-pill-cyan" href={`${KASIR_APP_URL}/dashboard/pos`}>
                Coba paket ini
              </a>
            </article>
          ))}
        </div>
      </section>

      <section className="mpos-compare" aria-labelledby="compare-heading">
        <div className="mpos-wrap">
          <h2 id="compare-heading">Bandingkan fitur</h2>
          <div className="mpos-table-wrap">
            <table>
              <thead>
                <tr>
                  <th scope="col">Fitur</th>
                  {POS_PLANS.map((plan) => (
                    <th key={plan.id} scope="col">
                      {plan.name}
                      <small>Rp{plan.priceLabel}</small>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {POS_COMPARE.map((row) =>
                  row.group ? (
                    <tr key={row.group} className="mpos-group">
                      <th scope="colgroup" colSpan={4}>
                        {row.group}
                      </th>
                    </tr>
                  ) : (
                    <tr key={row.label}>
                      <th scope="row">{row.label}</th>
                      {row.cells?.map((cell, index) => (
                        <td key={`${row.label}-${index}`}>
                          <CellView value={cell} />
                        </td>
                      ))}
                    </tr>
                  ),
                )}
              </tbody>
            </table>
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
          <h2>Belum yakin paketnya?</h2>
          <p>Buka kasirnya dulu. Paket diaktifkan setelah outlet siap dipakai.</p>
          <div className="mpos-hero-actions">
            <a className="mpos-pill mpos-pill-cyan" href={`${KASIR_APP_URL}/dashboard/pos`}>
              Buka kasir
            </a>
            <Link className="mpos-pill mpos-pill-ghost" href="/ora-repot-pos">
              Kembali ke kasir
            </Link>
          </div>
        </div>
      </section>
    </PosFrame>
  );
}
