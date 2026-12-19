'use client';

import type { ReactNode } from 'react';
import { Check } from 'lucide-react';
import { useLocale } from '@/components/i18n/locale-provider';
import { WhatsAppBubble } from '@/components/icons/whatsapp-bubble';

const MENU = [
  { item: 'artItem1', price: 'artPrice1', src: '/pos/kopi.jpg' },
  { item: 'artItem2', price: 'artPrice2', src: '/pos/roti.jpg' },
  { item: 'artItem3', price: 'artPrice3', src: '/pos/pisang.jpg' },
  { item: 'artItem4', price: 'artPrice4', src: '/pos/teh.jpg' },
] as const;

export function DeviceFrame({
  kind,
  children,
}: {
  kind: 'phone' | 'tablet' | 'landscape';
  children: ReactNode;
}) {
  return (
    <div className={`home-device home-device-${kind}`}>
      <span className="home-device-key home-device-key-a" />
      <span className="home-device-key home-device-key-b" />
      <div className="home-device-body">
        <div className="home-device-screen">
          {children}
          <span className="home-device-cam" />
        </div>
      </div>
    </div>
  );
}

function PhoneStatus() {
  return (
    <div className="phone-status">
      <span>09.41</span>
      <span className="phone-status-icons" aria-hidden="true">
        <i />
        <i />
        <i />
        <b />
      </span>
    </div>
  );
}

export function OtpScreen() {
  const { t } = useLocale();
  return (
    <div className="wa-screen">
      <PhoneStatus />
      <div className="wa-head">
        <span className="wa-avatar">
          <WhatsAppBubble size={16} />
        </span>
        <span>
          <strong>{t('home.artOtpTitle')}</strong>
          <small>{t('home.artOtpOnline')}</small>
        </span>
      </div>
      <div className="wa-thread">
        <p className="wa-bubble in">{t('home.artOtpAsk')}</p>
        <div className="wa-bubble out">
          <span>{t('home.artOtpMsg')}</span>
          <strong>{t('home.artOtpCode')}</strong>
          <small>{t('home.artOtpHint')}</small>
        </div>
        <p className="wa-bubble in">{t('home.artOtpThanks')}</p>
      </div>
      <div className="wa-composer">
        <span />
        <em />
      </div>
    </div>
  );
}

function KasirScreen() {
  const { t } = useLocale();
  return (
    <div className="kasir-screen">
      <div className="kasir-screen-head">
        <strong>{t('home.artKasir')}</strong>
        <span>#101</span>
      </div>
      <div className="kasir-screen-chips">
        <span className="on">{t('home.artCatAll')}</span>
        <span>{t('home.artCatDrink')}</span>
        <span>{t('home.artCatFood')}</span>
      </div>
      <div className="kasir-screen-grid">
        {MENU.map((food, i) => (
          <article key={food.item} className={i < 2 ? 'picked' : undefined}>
            <img src={food.src} alt="" />
            <div>
              <b>{t(`home.${food.item}`)}</b>
              <small>{t(`home.${food.price}`)}</small>
            </div>
          </article>
        ))}
      </div>
      <div className="kasir-screen-cart">
        {MENU.slice(0, 2).map((food) => (
          <p key={food.item}>
            <span>1× {t(`home.${food.item}`)}</span>
            <span>{t(`home.${food.price}`)}</span>
          </p>
        ))}
        <div className="kasir-screen-pay">
          <span>{t('home.artTotal')}</span>
          <b>{t('home.artPay')}</b>
        </div>
      </div>
    </div>
  );
}

export function AiScreen() {
  const { t } = useLocale();
  return (
    <div className="wa-screen">
      <PhoneStatus />
      <div className="wa-head">
        <span className="wa-avatar">
          <WhatsAppBubble size={16} />
        </span>
        <span>
          <strong>{t('home.artAiHead')}</strong>
          <small>{t('home.artOtpOnline')}</small>
        </span>
      </div>
      <div className="wa-thread">
        <p className="wa-bubble in">{t('home.artAiAsk')}</p>
        <p className="wa-bubble out">{t('home.artAiReply')}</p>
        <p className="wa-bubble in">{t('home.artAiFollow')}</p>
      </div>
      <div className="wa-composer">
        <span />
        <em />
      </div>
    </div>
  );
}

export function BroadcastScreen() {
  const { t } = useLocale();
  return (
    <div className="wa-screen">
      <PhoneStatus />
      <div className="wa-head">
        <span className="wa-avatar">
          <WhatsAppBubble size={16} />
        </span>
        <span>
          <strong>{t('home.artBroadcast')}</strong>
          <small>{t('home.artSent')}</small>
        </span>
      </div>
      <div className="wa-thread">
        <div className="wa-bubble out wa-broadcast">
          <span>{t('home.artBroadcastBody')}</span>
          <div className="wa-broadcast-photos">
            <img src="/pos/kopi.jpg" alt="" />
            <img src="/pos/roti.jpg" alt="" />
          </div>
        </div>
      </div>
      <div className="wa-composer">
        <span />
        <em />
      </div>
    </div>
  );
}

export function DigitalScreen() {
  const { t } = useLocale();
  const rows = [
    { name: t('home.artPulsa'), tag: 'Telkomsel' },
    { name: t('home.artData'), tag: 'XL · 5 GB' },
    { name: t('home.digitalGame'), tag: '86 Diamond' },
    { name: t('home.needDigitalPln'), tag: 'PLN' },
    { name: t('home.needDigitalWallet'), tag: 'DANA · 50.000' },
  ];
  return (
    <div className="wa-screen digital-screen">
      <PhoneStatus />
      <div className="digital-screen-head">
        <small>{t('home.needDigitalBalance')}</small>
        <strong>Rp 2.450.000</strong>
      </div>
      <p className="digital-screen-title">{t('home.needDigitalHead')}</p>
      <div className="digital-screen-list">
        {rows.map((row) => (
          <div key={row.tag} className="digital-screen-row">
            <span className="digital-screen-ok">
              <Check size={12} />
            </span>
            <span>
              <b>{row.name}</b>
              <small>{row.tag}</small>
            </span>
            <em>{t('home.artPulsaOk')}</em>
          </div>
        ))}
      </div>
    </div>
  );
}

export type HeroNeed = 'otp' | 'msg' | 'pos' | 'digital';

export function HudCard({
  className,
  label,
  value,
  unit,
  status,
  live,
  bar,
}: {
  className: string;
  label: string;
  value: string;
  unit?: string;
  status: string;
  live?: boolean;
  bar?: boolean;
}) {
  return (
    <div className={`hud-wrap ${className}`}>
      <div className="hud-frame">
        <div className="hud-in">
          <span className="hud-corner hud-corner-l" />
          <span className="hud-corner hud-corner-r" />
          <div className="hud-head">
            <span className="hud-label">{label}</span>
            {live ? <span className="hud-live">LIVE [●]</span> : null}
          </div>
          <div className="hud-value">
            <strong>{value}</strong>
            {unit ? <small>{unit}</small> : null}
          </div>
          <p className="hud-status">▲ {status}</p>
          {bar ? (
            <div className="hud-bar">
              {Array.from({ length: 9 }, (_, i) => (
                <i key={i} />
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}

/** Hero illustration for the need the visitor picked. */
export function HeroNeedArt({ need }: { need: HeroNeed }) {
  const { t } = useLocale();
  return (
    <div className={`need-art need-art-${need}`} aria-hidden="true">
      <div className="home-hero-glow" />
      {need === 'otp' && (
        <>
          <div className="need-dev need-dev-main">
            <DeviceFrame kind="phone">
              <OtpScreen />
            </DeviceFrame>
          </div>
          <HudCard
            className="need-float-a"
            label={t('home.hudOtpLabel')}
            value={t('home.artOtpCode')}
            status={t('home.hudOtpStatus')}
            live
            bar
          />
          <HudCard
            className="need-float-b"
            label={t('home.hudPriceLabel')}
            value="Rp 600"
            unit={t('home.hudPriceUnit')}
            status={t('home.hudPriceStatus')}
          />
        </>
      )}
      {need === 'msg' && (
        <>
          <div className="need-dev need-dev-back">
            <DeviceFrame kind="phone">
              <BroadcastScreen />
            </DeviceFrame>
          </div>
          <div className="need-dev need-dev-front">
            <DeviceFrame kind="phone">
              <AiScreen />
            </DeviceFrame>
          </div>
          <HudCard
            className="need-float-c"
            label={t('home.hudMsgLabel')}
            value="1.240"
            unit={t('home.hudMsgUnit')}
            status={t('home.hudMsgStatus')}
            live
            bar
          />
        </>
      )}
      {need === 'pos' && (
        <>
          <div className="need-dev need-dev-tablet">
            <DeviceFrame kind="tablet">
              <KasirScreen />
            </DeviceFrame>
          </div>
          <HudCard
            className="need-float-a"
            label={t('home.hudPosLabel')}
            value={t('home.artTotal')}
            status={t('home.hudPosStatus')}
            live
            bar
          />
        </>
      )}
      {need === 'digital' && (
        <>
          <div className="need-dev need-dev-main">
            <DeviceFrame kind="phone">
              <DigitalScreen />
            </DeviceFrame>
          </div>
          <HudCard
            className="need-float-a"
            label={t('home.hudDigitalLabel')}
            value={t('home.artPulsa').replace(/^\D+/, '')}
            status={t('home.hudDigitalStatus')}
            live
            bar
          />
        </>
      )}
      <p className="home-art-note">{t('home.artCaption')}</p>
    </div>
  );
}

export function ProductScene({ slug }: { slug: string }) {
  const { t } = useLocale();
  if (slug === 'ora-repot-pos') {
    return (
      <div className="scene scene-pos" aria-hidden="true">
        <div className="scene-pos-photos">
          {MENU.map((food) => (
            <figure key={food.item}>
              <img src={food.src} alt="" />
              <figcaption>
                <span>{t(`home.${food.item}`)}</span>
                <b>{t(`home.${food.price}`)}</b>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    );
  }
  if (slug === 'agentic-ai') {
    return (
      <div className="scene scene-ai" aria-hidden="true">
        <div className="scene-ai-head">
          <WhatsAppBubble size={14} />
          <span>{t('home.artAiHead')}</span>
        </div>
        <p className="home-bubble in">{t('home.artAiAsk')}</p>
        <p className="home-bubble out">{t('home.artAiReply')}</p>
      </div>
    );
  }
  if (slug === 'waba-messaging') {
    return (
      <div className="scene scene-waba" aria-hidden="true">
        <div className="scene-waba-photos">
          <img src="/pos/kopi.jpg" alt="" />
          <img src="/pos/roti.jpg" alt="" />
        </div>
        <div className="scene-waba-code">{t('home.artOtpCode')}</div>
      </div>
    );
  }
  return (
    <div className="scene scene-digital" aria-hidden="true">
      <div>
        <span>{t('home.digitalPulsa')}</span>
        <b>{t('home.artPulsa')}</b>
      </div>
      <div>
        <span>{t('home.digitalGame')}</span>
        <b>{t('home.artGameOk')}</b>
      </div>
      <div>
        <span>{t('home.artData')}</span>
        <b>{t('home.artDataOk')}</b>
      </div>
    </div>
  );
}

export function FlowScene({ step }: { step: 1 | 2 | 3 | 4 }) {
  const { t } = useLocale();
  if (step === 1) {
    return (
      <div className="flow-scene flow-scene-chat" aria-hidden="true">
        <p className="home-bubble in">{t('home.artOtpAsk')}</p>
      </div>
    );
  }
  if (step === 2) {
    return (
      <div className="flow-scene flow-scene-code" aria-hidden="true">
        <div className="flow-code-card">
          <small>{t('home.artOtpMsg')}</small>
          <strong>{t('home.artOtpCode')}</strong>
        </div>
      </div>
    );
  }
  if (step === 3) {
    return (
      <div className="flow-scene flow-scene-kasir" aria-hidden="true">
        <div className="flow-food">
          <img src="/pos/kopi.jpg" alt="" />
          <img src="/pos/roti.jpg" alt="" />
        </div>
        <div className="flow-kasir-line">
          <span>101</span>
          <b>{t('home.artPay')}</b>
        </div>
      </div>
    );
  }
  return (
    <div className="flow-scene flow-scene-pulsa" aria-hidden="true">
      <div className="flow-scene-head">
        <span>{t('home.artPulsa')}</span>
      </div>
      <div className="flow-pulsa-ok">
        <Check size={14} />
        <span>{t('home.artPulsaOk')}</span>
      </div>
    </div>
  );
}

export function AiChatArt() {
  return (
    <div className="ai-phone-wrap" aria-hidden="true">
      <DeviceFrame kind="phone">
        <AiScreen />
      </DeviceFrame>
    </div>
  );
}

export function MsgArt({ kind }: { kind: 'broadcast' | 'otp' }) {
  return (
    <div className="msg-phone-wrap" aria-hidden="true">
      <DeviceFrame kind="phone">
        {kind === 'broadcast' ? <BroadcastScreen /> : <OtpScreen />}
      </DeviceFrame>
    </div>
  );
}

export function WhoScene({ item }: { item: 1 | 2 | 3 }) {
  const { t } = useLocale();
  if (item === 1) {
    return (
      <div className="who-scene who-scene-food" aria-hidden="true">
        <img src="/pos/kopi.jpg" alt="" />
        <img src="/pos/roti.jpg" alt="" />
        <img src="/pos/pisang.jpg" alt="" />
      </div>
    );
  }
  if (item === 2) {
    return (
      <div className="who-scene who-scene-chat" aria-hidden="true">
        <p className="home-bubble in">{t('home.artAiAsk')}</p>
        <p className="home-bubble out">{t('home.artAiReply')}</p>
      </div>
    );
  }
  return (
    <div className="who-scene" aria-hidden="true">
      <div className="who-scene-head">
        <WhatsAppBubble size={14} />
        <span>{t('home.artOtpTitle')}</span>
      </div>
      <strong className="who-scene-code">{t('home.artOtpCode')}</strong>
      <small>{t('home.artBroadcastBody')}</small>
    </div>
  );
}

type ChatLine = { dir: 'in' | 'out' | 'note'; text: string };

/** Generic WhatsApp thread for product slides. */
export function ChatScreen({
  title,
  sub,
  lines,
}: {
  title: string;
  sub: string;
  lines: ChatLine[];
}) {
  return (
    <div className="wa-screen">
      <PhoneStatus />
      <div className="wa-head">
        <span className="wa-avatar">
          <WhatsAppBubble size={16} />
        </span>
        <span>
          <strong>{title}</strong>
          <small>{sub}</small>
        </span>
      </div>
      <div className="wa-thread">
        {lines.map((line, i) =>
          line.dir === 'note' ? (
            <p key={i} className="wa-note">
              {line.text}
            </p>
          ) : (
            <p key={i} className={`wa-bubble ${line.dir}`}>
              {line.text}
            </p>
          ),
        )}
      </div>
      <div className="wa-composer">
        <span />
        <em />
      </div>
    </div>
  );
}

type ListRow = { name: string; tag: string; side: string };

/** App-style list screen (vouchers, checkout) for product slides. */
export function ListScreen({
  balanceLabel,
  balance,
  title,
  rows,
  action,
}: {
  balanceLabel: string;
  balance: string;
  title: string;
  rows: ListRow[];
  action?: string;
}) {
  return (
    <div className="wa-screen digital-screen">
      <PhoneStatus />
      <div className="digital-screen-head">
        <small>{balanceLabel}</small>
        <strong>{balance}</strong>
      </div>
      <p className="digital-screen-title">{title}</p>
      <div className="digital-screen-list">
        {rows.map((row) => (
          <div key={row.name + row.tag} className="digital-screen-row">
            <span className="digital-screen-ok">
              <Check size={12} />
            </span>
            <span>
              <b>{row.name}</b>
              <small>{row.tag}</small>
            </span>
            <em>{row.side}</em>
          </div>
        ))}
        {action ? <span className="list-screen-action">{action}</span> : null}
      </div>
    </div>
  );
}
