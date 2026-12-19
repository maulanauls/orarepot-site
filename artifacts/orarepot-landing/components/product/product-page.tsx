import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { MetaPartnerBanner } from '@/components/home/meta-partner-banner';
import { ProductSlides } from '@/components/product/product-slides';
import { WabaOtpSection } from '@/components/product/waba-otp-section';
import { getProduct, type ProductSlug } from '@/content/products';

export function ProductPage({ slug }: { slug: ProductSlug }) {
  const product = getProduct(slug);

  if (!product) return null;

  const interest =
    product.slug === 'agentic-ai' ? 'ai' : product.slug === 'waba-messaging' ? 'waba' : 'digital';

  return (
    <main className="ora-page product-page home-hud">
      <section className="product-hero">
        <div className="container product-hero-grid">
          <div>
            <span className="section-kicker">{product.label}</span>
            <h1>{product.title}</h1>
            <p>{product.description}</p>
            <div className="hero-actions">
              <Link className="button-primary" href={`/demo/di/orarepot?minat=${interest}`}>
                {product.cta} <ArrowRight size={16} />
              </Link>
              <Link className="button-ghost" href="/#produk">
                Semua produk
              </Link>
            </div>
          </div>
          <ProductSlides slug={product.slug as ProductSlug} highlights={product.highlights} />
        </div>
      </section>

      <section className="section">
        <div className="container benefit-grid">
          {product.benefits.map((benefit) => (
            <article key={benefit.title} className="benefit-card">
              <h2>{benefit.title}</h2>
              <p>{benefit.body}</p>
            </article>
          ))}
        </div>
      </section>

      {product.slug === 'waba-messaging' && <WabaOtpSection />}
      {product.slug === 'waba-messaging' && <MetaPartnerBanner />}

      <section className="closing">
        <div className="container closing-inner">
          <div>
            <h2>Siap mencoba {product.label}?</h2>
            <p>Isi form singkat. Tim Ora Repot akan bantu langkah berikutnya.</p>
          </div>
          <Link className="button-primary" href={`/demo/di/orarepot?minat=${interest}`}>
            Coba sekarang <ArrowRight size={17} />
          </Link>
        </div>
      </section>
    </main>
  );
}
