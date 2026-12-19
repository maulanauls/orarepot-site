'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowLeftRight, Bot, ShieldCheck, UtensilsCrossed } from 'lucide-react';
import { KASIR_APP_URL } from '@/lib/kasir-app';
import { DashboardShell } from '@/components/dashboard/shell';
import { useT } from '@/components/i18n/locale-provider';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import {
  activateMerchant,
  fetchAllowedMerchants,
  type AllowedMerchant,
} from '@/lib/orarepot-api';
import { memberRoleKey } from '@/lib/members';
import { getMerchantId, getStoredUser } from '@/lib/session';

export function DashboardHomePage() {
  const t = useT();
  const [merchants, setMerchants] = useState<AllowedMerchant[]>([]);
  const [merchantsReady, setMerchantsReady] = useState(false);
  const [activeMerchantId, setActiveMerchantId] = useState<string | null>(null);
  const [greet, setGreet] = useState('Merchant');

  useEffect(() => {
    const user = getStoredUser();
    setGreet(user?.full_name || user?.email || 'Merchant');
    setActiveMerchantId(getMerchantId());
    fetchAllowedMerchants()
      .catch(() => [] as AllowedMerchant[])
      .then((allowed) => {
        setMerchants(allowed);
        setMerchantsReady(true);
      });
  }, []);

  const activeMerchant =
    merchants.find((row) => row.merchantId === activeMerchantId) ?? merchants[0];

  function openMerchant(merchantId: string) {
    if (merchantId === getMerchantId()) return;
    activateMerchant(merchantId);
    window.location.assign('/dashboard');
  }

  return (
    <DashboardShell title={t('menu.overview')} subtitle={t('page.overview')}>
      <div className="grid gap-5 lg:gap-7.5">
        <div>
          <p className="text-sm text-muted-foreground m-0">{t('dash.hello')}</p>
          <h2 className="text-xl font-semibold text-mono m-0">{greet}</h2>
        </div>

        <section className="grid gap-3">
            <h3 className="m-0 text-sm font-medium text-muted-foreground">{t('dash.businesses')}</h3>
            <div className="grid gap-3 sm:grid-cols-2">
              <Link
                href="/dashboard/otp"
                className="flex h-full items-start gap-3 rounded-xl border border-border bg-card p-4 hover:bg-accent"
              >
                <ShieldCheck className="mt-0.5 size-5 shrink-0 text-primary" />
                <span>
                  <span className="block font-medium">{t('dash.businessOtpTitle')}</span>
                  <span className="block text-sm text-muted-foreground">{t('dash.businessOtpBody')}</span>
                </span>
              </Link>
              <a
                href={`${KASIR_APP_URL}/dashboard/pos`}
                className="flex h-full items-start gap-3 rounded-xl border border-border bg-card p-4 hover:bg-accent"
              >
                <UtensilsCrossed className="mt-0.5 size-5 shrink-0 text-primary" />
                <span>
                  <span className="block font-medium">{t('dash.businessPosTitle')}</span>
                  <span className="block text-sm text-muted-foreground">{t('dash.businessPosBody')}</span>
                </span>
              </a>
              <SoonCard
                icon={ArrowLeftRight}
                title={t('dash.businessH2hTitle')}
                body={t('dash.businessH2hBody')}
                soon={t('dash.coming')}
              />
              <SoonCard
                icon={Bot}
                title={t('dash.businessAiTitle')}
                body={t('dash.businessAiBody')}
                soon={t('dash.coming')}
              />
            </div>
        </section>

          <Card className="w-full max-w-md">
            <CardHeader>
              <CardTitle>{t('dash.yourMerchants')}</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-2">
              {!merchantsReady ? (
                <>
                  <Skeleton className="h-14 w-full rounded-lg" />
                  <Skeleton className="h-14 w-full rounded-lg" />
                </>
              ) : merchants.length === 0 ? (
                <p className="text-sm text-muted-foreground m-0">{t('header.merchantName')}</p>
              ) : (
                merchants.map((row) => {
                  const selected = row.merchantId === activeMerchant?.merchantId;
                  return (
                    <button
                      key={row.merchantId}
                      type="button"
                      onClick={() => openMerchant(row.merchantId)}
                      className="flex items-center justify-between gap-3 rounded-lg border border-border px-3 py-2 text-start hover:bg-accent"
                    >
                      <span className="min-w-0">
                        <span className="block truncate text-sm font-medium">{row.displayName}</span>
                        <span className="block text-xs text-muted-foreground">
                          {t(memberRoleKey(row.role))}
                        </span>
                      </span>
                      {selected ? (
                        <Badge size="sm" variant="success" appearance="light">
                          {t('dash.activeMerchant')}
                        </Badge>
                      ) : null}
                    </button>
                  );
                })
              )}
            </CardContent>
          </Card>
      </div>
    </DashboardShell>
  );
}

function SoonCard({
  icon: Icon,
  title,
  body,
  soon,
}: {
  icon: typeof ArrowLeftRight;
  title: string;
  body: string;
  soon: string;
}) {
  return (
    <div className="flex h-full items-start gap-3 rounded-xl border border-dashed border-border bg-muted/30 p-4">
      <Icon className="mt-0.5 size-5 shrink-0 text-muted-foreground" />
      <span className="min-w-0">
        <span className="flex flex-wrap items-center gap-2">
          <span className="font-medium">{title}</span>
          <Badge size="sm" variant="warning" appearance="light">
            {soon}
          </Badge>
        </span>
        <span className="mt-1 block text-sm text-muted-foreground">{body}</span>
      </span>
    </div>
  );
}
