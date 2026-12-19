import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { FaqAccordion } from '@/components/ui/faq-accordion';
import { PosFrame } from '@/components/product/pos-frame';
import { PricingSection, type PricingFeatureGroup } from '@/components/home/pricing-section';
import { POS_COMPARE, POS_PLANS } from '@/content/pos-plans';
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

const PLANS = POS_PLANS.map((plan) => ({
  id: plan.id,
  name: plan.name,
  price: plan.priceLabel,
  period: plan.period,
  desc: plan.summary,
  popular: plan.popular,
}));

/** POS_COMPARE is a flat list with group markers; the pricing table wants groups. */
const GROUPS = POS_COMPARE.reduce<PricingFeatureGroup[]>((groups, row) => {
  if (row.group) groups.push({ title: row.group, rows: [] });
  else if (row.label && row.cells) groups[groups.length - 1]?.rows.push({ label: row.label, values: row.cells });
  return groups;
}, []);

const KASIR = `${KASIR_APP_URL}/dashboard/pos`;

export function PosHargaPage() {
  return (
    <PosFrame>
      <div className="ora-page">
        <section className="pricing-page-hero">
          <div className="container">
            <span className="section-kicker">Ora Repot POS</span>
            <h1>Harga kasir per outlet</h1>
            <p>Pilih paket sesuai ramainya outlet. Kasirnya bisa dicoba sebelum berlangganan.</p>
            <a className="button-primary" href={KASIR}>
              Buka kasir <ArrowRight size={16} />
            </a>
          </div>
        </section>

        <PricingSection
          showIntro={false}
          plans={PLANS}
          groups={GROUPS}
          ctaHref={KASIR}
          ctaLabel="Coba paket ini"
          compareLead="Bandingkan paket kasir per outlet secara detail."
          foot="Semua paket dihitung per outlet, per bulan."
          disclaimer="Printer struk, laci, dan perangkat lain dibeli terpisah."
        />

        <section className="section faq-section" id="faq">
          <div className="container faq-layout">
            <div>
              <span className="section-kicker">FAQ</span>
              <h2 className="section-heading">Pertanyaan soal harga</h2>
            </div>
            <FaqAccordion items={FAQS} />
          </div>
        </section>

        <section className="closing">
          <div className="container closing-inner">
            <div>
              <h2>Belum yakin paketnya?</h2>
              <p>Buka kasirnya dulu. Paket diaktifkan setelah outlet siap dipakai.</p>
            </div>
            <div className="hero-actions">
              <a className="button-primary" href={KASIR}>
                Buka kasir <ArrowRight size={17} />
              </a>
              <Link className="button-ghost" href="/ora-repot-pos">
                Kembali ke kasir
              </Link>
            </div>
          </div>
        </section>
      </div>
    </PosFrame>
  );
}
