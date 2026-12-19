'use client';

import { JSX, useCallback, useMemo } from 'react';
import { MENU_DOCS } from '@/config/docs.config';
import { MENU_SIDEBAR, MENU_SIDEBAR_ADMIN } from '@/config/layout-1.config';
import { isDocsPath } from '@/lib/layout-mode';
import { MenuConfig, MenuItem } from '@/config/types';
import { cn } from '@/lib/utils';
import {
  AccordionMenu,
  AccordionMenuClassNames,
  AccordionMenuGroup,
  AccordionMenuItem,
  AccordionMenuLabel,
  AccordionMenuSub,
  AccordionMenuSubContent,
  AccordionMenuSubTrigger,
} from '@/components/ui/accordion-menu';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useT } from '@/components/i18n/locale-provider';
import { MENU_I18N } from '@/lib/i18n/menu-keys';
import { KASIR_APP_URL } from '@/lib/kasir-app';
import { usePathname } from 'next/navigation';
import Link from 'next/link';

function menuForBusiness(items: MenuConfig, pathname: string): MenuConfig {
  const business = pathname.startsWith('/dashboard/otp')
    ? 'OTP'
    : pathname.startsWith('/dashboard/pos')
      ? 'Kasir'
      : null;
  const hidden = new Set(['OTP', 'Kasir']);
  if (business) hidden.delete(business);

  const visible: MenuConfig = [];
  let skip = false;
  for (const item of items) {
    if (item.heading) skip = hidden.has(item.heading);
    if (skip) continue;
    visible.push(item);
  }
  return visible;
}

export function SidebarMenu() {
  const pathname = usePathname();
  const t = useT();
  const docs = isDocsPath(pathname);
  const menu = useMemo(() => {
    if (docs) return MENU_DOCS;
    if (pathname.startsWith('/admin')) return MENU_SIDEBAR_ADMIN;
    return menuForBusiness(MENU_SIDEBAR, pathname);
  }, [docs, pathname]);

  const labelFor = useCallback(
    (item: MenuItem) => {
      if (docs) return item.heading ?? item.title ?? '';
      if (item.heading) {
        const key = MENU_I18N[item.heading];
        return key ? t(key) : item.heading;
      }
      if (item.path && MENU_I18N[item.path]) {
        return t(MENU_I18N[item.path]);
      }
      return item.title ?? '';
    },
    [docs, t],
  );

  const matchPath = useCallback(
    (path: string): boolean => {
      if (path === pathname) return true;
      // Keep Template OTP selected on detail routes only
      if (
        path === '/dashboard/otp/templates' &&
        pathname.startsWith('/dashboard/otp/templates/')
      ) {
        return true;
      }
      return false;
    },
    [pathname],
  );

  const classNames: AccordionMenuClassNames = {
    root: 'lg:ps-1 space-y-3',
    group: 'gap-px',
    label:
      'uppercase text-xs font-medium text-muted-foreground/70 pt-2.25 pb-px',
    separator: '',
    item: 'h-8 hover:bg-transparent text-accent-foreground hover:text-primary data-[selected=true]:text-primary data-[selected=true]:bg-muted data-[selected=true]:font-medium',
    sub: '',
    subTrigger:
      'h-8 hover:bg-transparent text-accent-foreground hover:text-primary data-[selected=true]:text-primary data-[selected=true]:bg-muted data-[selected=true]:font-medium',
    subContent: 'py-0',
    indicator: '',
  };

  const buildMenu = (items: MenuConfig): JSX.Element[] => {
    return items.map((item: MenuItem, index: number) => {
      if (item.heading) {
        return buildMenuHeading(item, index);
      } else if (item.disabled) {
        return buildMenuItemRootDisabled(item, index);
      } else {
        return buildMenuItemRoot(item, index);
      }
    });
  };

  const buildMenuItemRoot = (item: MenuItem, index: number): JSX.Element => {
    if (item.children) {
      return (
        <AccordionMenuSub key={index} value={item.path || `root-${index}`}>
          <AccordionMenuSubTrigger className="text-sm font-medium">
            {item.icon && <item.icon data-slot="accordion-menu-icon" />}
            <span data-slot="accordion-menu-title">{labelFor(item)}</span>
          </AccordionMenuSubTrigger>
          <AccordionMenuSubContent
            type="single"
            collapsible
            parentValue={item.path || `root-${index}`}
            className="ps-6"
          >
            <AccordionMenuGroup>
              {buildMenuItemChildren(item.children, 1)}
            </AccordionMenuGroup>
          </AccordionMenuSubContent>
        </AccordionMenuSub>
      );
    } else {
      return (
        <AccordionMenuItem
          key={index}
          value={item.path || ''}
          className="text-sm font-medium"
        >
          {item.path?.startsWith('http') ? (
            <a
              href={item.path}
              target={item.path.startsWith(KASIR_APP_URL) ? undefined : '_blank'}
              rel={item.path.startsWith(KASIR_APP_URL) ? undefined : 'noreferrer'}
              className="flex items-center grow gap-2.5"
            >
              {item.icon && <item.icon data-slot="accordion-menu-icon" />}
              <span data-slot="accordion-menu-title">{labelFor(item)}</span>
            </a>
          ) : (
            <Link
              href={item.path || '#'}
              className="flex items-center grow gap-2.5"
            >
              {item.icon && <item.icon data-slot="accordion-menu-icon" />}
              <span data-slot="accordion-menu-title">{labelFor(item)}</span>
            </Link>
          )}
        </AccordionMenuItem>
      );
    }
  };

  const buildMenuItemRootDisabled = (
    item: MenuItem,
    index: number,
  ): JSX.Element => {
    return (
      <AccordionMenuItem
        key={index}
        value={`disabled-${index}`}
        className="text-sm font-medium"
      >
        {item.icon && <item.icon data-slot="accordion-menu-icon" />}
        <span data-slot="accordion-menu-title">{labelFor(item)}</span>
        {item.disabled && (
          <Badge variant="secondary" size="sm" className="ms-auto me-[-10px]">
            {t('common.comingSoon')}
          </Badge>
        )}
      </AccordionMenuItem>
    );
  };

  const buildMenuItemChildren = (
    items: MenuConfig,
    level: number = 0,
  ): JSX.Element[] => {
    return items.map((item: MenuItem, index: number) => {
      if (item.disabled) {
        return buildMenuItemChildDisabled(item, index, level);
      } else {
        return buildMenuItemChild(item, index, level);
      }
    });
  };

  const buildMenuItemChild = (
    item: MenuItem,
    index: number,
    level: number = 0,
  ): JSX.Element => {
    if (item.children) {
      return (
        <AccordionMenuSub
          key={index}
          value={item.path || `child-${level}-${index}`}
        >
          <AccordionMenuSubTrigger className="text-[13px]">
            {item.collapse ? (
              <span className="text-muted-foreground">
                <span className="hidden [[data-state=open]>span>&]:inline">
                  {item.collapseTitle}
                </span>
                <span className="inline [[data-state=open]>span>&]:hidden">
                  {item.expandTitle}
                </span>
              </span>
            ) : (
              labelFor(item)
            )}
          </AccordionMenuSubTrigger>
          <AccordionMenuSubContent
            type="single"
            collapsible
            parentValue={item.path || `child-${level}-${index}`}
            className={cn(
              'ps-4',
              !item.collapse && 'relative',
              !item.collapse && (level > 0 ? '' : ''),
            )}
          >
            <AccordionMenuGroup>
              {buildMenuItemChildren(
                item.children,
                item.collapse ? level : level + 1,
              )}
            </AccordionMenuGroup>
          </AccordionMenuSubContent>
        </AccordionMenuSub>
      );
    } else {
      return (
        <AccordionMenuItem
          key={index}
          value={item.path || ''}
          className="text-[13px]"
        >
          <Link href={item.path || '#'}>{labelFor(item)}</Link>
        </AccordionMenuItem>
      );
    }
  };

  const buildMenuItemChildDisabled = (
    item: MenuItem,
    index: number,
    level: number = 0,
  ): JSX.Element => {
    return (
      <AccordionMenuItem
        key={index}
        value={`disabled-child-${level}-${index}`}
        className="text-[13px]"
      >
        <span data-slot="accordion-menu-title">{labelFor(item)}</span>
        {item.disabled && (
          <Badge variant="secondary" size="sm" className="ms-auto me-[-10px]">
            {t('common.comingSoon')}
          </Badge>
        )}
      </AccordionMenuItem>
    );
  };

  const buildMenuHeading = (item: MenuItem, index: number): JSX.Element => {
    return (
      <AccordionMenuLabel key={index}>{labelFor(item)}</AccordionMenuLabel>
    );
  };

  return (
    <ScrollArea className="flex grow shrink-0 py-5 px-5 lg:h-[calc(100vh-5.5rem)]">
      <AccordionMenu
        selectedValue={pathname}
        matchPath={matchPath}
        type="single"
        collapsible
        classNames={classNames}
      >
        {buildMenu(menu)}
      </AccordionMenu>
    </ScrollArea>
  );
}
