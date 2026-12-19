'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import {
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Gamepad2,
  MessageSquareText,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Store,
  Ticket,
  Zap,
} from 'lucide-react';
import { useLocale } from '@/components/i18n/locale-provider';
import {
  AiChatArt,
  FlowScene,
  HeroNeedArt,
  type HeroNeed,
  MsgArt,
  ProductScene,
  WhoScene,
} from '@/components/home/home-art';
import { MetaPartnerBanner } from '@/components/home/meta-partner-banner';
import { getLocalizedProducts } from '@/lib/i18n/products';

const NEEDS: {
  id: HeroNeed;
  key: 'Otp' | 'Msg' | 'Pos' | 'Digital';
  icon: typeof ShieldCheck;
  cta: string;
  cta2: string;
}[] = [
  { id: 'otp', key: 'Otp', icon: ShieldCheck, cta: '/register/diorarepot', cta2: '/docs' },
  { id: 'msg', key: 'Msg', icon: MessageSquareText, cta: '/demo/di/orarepot?minat=ai', cta2: '/waba-messaging' },
  { id: 'pos', key: 'Pos', icon: Store, cta: '/ora-repot-pos', cta2: '/ora-repot-pos/harga' },
  { id: 'digital', key: 'Digital', icon: Smartphone, cta: '/pulsa-dan-voucher-game', cta2: '/register/diorarepot' },
];

export function HomePage() {
  const { locale, t } = useLocale();
  const products = useMemo(() => getLocalizedProducts(locale), [locale]);
  const [faqActive, setFaqActive] = useState<number | null>(0);
  const [need, setNeed] = useState<HeroNeed>('otp');
  const active = NEEDS.find((item) => item.id === need) ?? NEEDS[0];

  const faqs = useMemo(
    () =>
      [
        [t('home.faq1q'), t('home.faq1a')],
        [t('home.faq2q'), t('home.faq2a')],
        [t('home.faq3q'), t('home.faq3a')],
        [t('home.faq4q'), t('home.faq4a')],
      ] as const,
    [t],
  );

  return (
    <main className="ora-page home-hud">
      <section className="hero" id="top">
        <div className="hero-plane" />
        <div className="hero-aurora" aria-hidden="true">
          <span className="aurora-a" />
          <span className="aurora-b" />
          <span className="aurora-c" />
        </div>
        <div className="hero-floor" aria-hidden="true" />
        <div className="container hero-stage">
          <div className="hero-copy-block need-copy">
            <p className="need-kicker">{t('home.heroUmbrellaKicker')}</p>
            <h1 className="need-h1">
              {t('home.heroUmbrella')} <em>{t('home.heroUmbrellaEm')}</em>
            </h1>
            <p className="need-label" id="need-label">{t('home.needLabel')}</p>
            <div className="need-tabs" role="tablist" aria-labelledby="need-label">
              {NEEDS.map((item) => {
                const Icon = item.icon;
                const on = item.id === need;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    id={`need-tab-${item.id}`}
                    aria-selected={on}
                    aria-controls="need-panel"
                    className={on ? 'need-tab on' : 'need-tab'}
                    onClick={() => setNeed(item.id)}
                  >
                    <Icon size={16} />
                    {t(`home.needTab${item.key}`)}
                  </button>
                );
              })}
            </div>
            <div
              className="need-panel"
              id="need-panel"
              role="tabpanel"
              aria-labelledby={`need-tab-${active.id}`}
              key={active.id}
            >
              <h2>{t(`home.need${active.key}Title`)}</h2>
              <p className="hero-copy">{t(`home.need${active.key}Copy`)}</p>
              <div className="hero-actions">
                <Link className="button-primary" href={active.cta}>
                  {t(`home.need${active.key}Cta`)} <ArrowRight size={16} />
                </Link>
                <Link className="button-ghost" href={active.cta2}>
                  {t(`home.need${active.key}Cta2`)} <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </div>
          <HeroNeedArt need={need} />
        </div>
      </section>

      <section className="section flow-section" id="alur">
        <div className="container">
          <div className="section-intro">
            <span className="section-kicker">{t('home.flowKicker')}</span>
            <h2 className="section-heading">{t('home.flowHeading')}</h2>
            <p className="section-lead">{t('home.flowLead')}</p>
          </div>
          <ol className="flow-grid">
            {([1, 2, 3, 4] as const).map((step) => (
              <li key={step}>
                <span className="flow-num">{step}</span>
                <FlowScene step={step} />
                <h3>{t(`home.flow${step}Title`)}</h3>
                <p>{t(`home.flow${step}Body`)}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section products-section" id="produk">
        <div className="container">
          <div className="section-intro" id="solusi">
            <span className="section-kicker">{t('home.pillarsKicker')}</span>
            <h2 className="section-heading">{t('home.pillarsHeading')}</h2>
            <p className="section-lead">{t('home.pillarsLead')}</p>
          </div>
          <div className="pillar-rail">
            {products.map((product) => {
              const Icon = product.icon;
              return (
                <article className="pillar" key={product.slug}>
                  <ProductScene slug={product.slug} />
                  <div className="pillar-meta">
                    <span className="pillar-icon">
                      <Icon size={20} />
                    </span>
                    <span className="pillar-label">{product.label}</span>
                  </div>
                  <h3>{product.title}</h3>
                  <p>{product.description}</p>
                  <Link className="pillar-link" href={product.href}>
                    {t('home.learnProduct', { label: product.label })}{' '}
                    <ArrowRight size={14} />
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section ai-section" id="ai">
        <div className="container split-grid">
          <div>
            <span className="section-kicker">{t('home.aiKicker')}</span>
            <h2 className="section-heading">{t('home.aiHeading')}</h2>
            <p className="section-lead">{t('home.aiLead')}</p>
            <ul className="feature-lines">
              <li>
                <Sparkles size={16} /> {t('home.aiF1')}
              </li>
              <li>
                <MessageSquareText size={16} /> {t('home.aiF2')}
              </li>
              <li>
                <Zap size={16} /> {t('home.aiF3')}
              </li>
            </ul>
            <Link className="button-primary dark" href="/demo/di/orarepot?minat=ai">
              {t('common.tryNow')} <ArrowRight size={16} />
            </Link>
          </div>
          <div className="ai-panel">
            <AiChatArt />
            <div className="ai-panel-head">{t('home.aiPanelHead')}</div>
            <ol className="ai-steps">
              <li>
                <strong>{t('home.aiStep1Title')}</strong>
                <span>{t('home.aiStep1Body')}</span>
              </li>
              <li>
                <strong>{t('home.aiStep2Title')}</strong>
                <span>{t('home.aiStep2Body')}</span>
              </li>
              <li>
                <strong>{t('home.aiStep3Title')}</strong>
                <span>{t('home.aiStep3Body')}</span>
              </li>
              <li>
                <strong>{t('home.aiStep4Title')}</strong>
                <span>{t('home.aiStep4Body')}</span>
              </li>
            </ol>
          </div>
        </div>
      </section>

      <section className="section messaging-section" id="messaging">
        <div className="container">
          <div className="section-intro">
            <span className="section-kicker">{t('home.msgKicker')}</span>
            <h2 className="section-heading">{t('home.msgHeading')}</h2>
          </div>
          <div className="messaging-split">
            <article className="msg-block">
              <MsgArt kind="broadcast" />
              <ShieldCheck size={22} />
              <h3>{t('home.msgBroadcastTitle')}</h3>
              <p>{t('home.msgBroadcastBody')}</p>
            </article>
            <article className="msg-block accent">
              <MsgArt kind="otp" />
              <ShieldCheck size={22} />
              <h3>{t('home.msgOtpTitle')}</h3>
              <p>{t('home.msgOtpBody')}</p>
            </article>
          </div>
          <div className="section-cta">
            <Link className="button-primary dark" href="/waba-messaging">
              {t('home.msgCta')} <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      <section className="section digital-section" id="digital">
        <div className="container split-grid reverse">
          <div className="digital-mosaic" aria-hidden="true">
            <div className="mosaic-item">
              <Smartphone size={22} />
              <strong>{t('home.digitalPulsa')}</strong>
              <span>{t('home.digitalPulsaSub')}</span>
            </div>
            <div className="mosaic-item lime">
              <Gamepad2 size={22} />
              <strong>{t('home.digitalGame')}</strong>
              <span>{t('home.digitalGameSub')}</span>
            </div>
            <div className="mosaic-item wide">
              <Ticket size={22} />
              <strong>{t('home.digitalOther')}</strong>
              <span>{t('home.digitalOtherSub')}</span>
            </div>
          </div>
          <div>
            <span className="section-kicker">{t('home.digitalKicker')}</span>
            <h2 className="section-heading">{t('home.digitalHeading')}</h2>
            <p className="section-lead">{t('home.digitalLead')}</p>
            <Link className="button-primary" href="/pulsa-dan-voucher-game">
              {t('home.digitalCta')} <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      <section className="section who-section" id="untuk">
        <div className="container">
          <div className="section-intro">
            <span className="section-kicker">{t('home.whoKicker')}</span>
            <h2 className="section-heading">{t('home.whoHeading')}</h2>
            <p className="section-lead">{t('home.whoLead')}</p>
          </div>
          <div className="who-grid">
            {([1, 2, 3] as const).map((item) => (
              <article key={item}>
                <WhoScene item={item} />
                <span>{t(`home.who${item}Tag`)}</span>
                <h3>{t(`home.who${item}Title`)}</h3>
                <p>{t(`home.who${item}Body`)}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section faq-section" id="faq">
        <div className="container faq-layout">
          <div>
            <span className="section-kicker">{t('home.faqKicker')}</span>
            <h2 className="section-heading">{t('home.faqHeading')}</h2>
          </div>
          <div className="faq-list">
            {faqs.map(([question, answer], i) => (
              <div className="faq-item" key={question}>
                <button
                  type="button"
                  className="faq-question"
                  onClick={() => setFaqActive(faqActive === i ? null : i)}
                >
                  <span>{question}</span>
                  {faqActive === i ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                </button>
                {faqActive === i && <div className="faq-answer">{answer}</div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      <MetaPartnerBanner />

      <section className="closing">
        <div className="container closing-inner">
          <div>
            <h2>{t('home.closingTitle')}</h2>
            <p>{t('home.closingBody')}</p>
          </div>
          <Link className="button-primary" href="/demo/di/orarepot?minat=ai">
            {t('common.tryNow')} <ArrowRight size={17} />
          </Link>
        </div>
      </section>
    </main>
  );
}
