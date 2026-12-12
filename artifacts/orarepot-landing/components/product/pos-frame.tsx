'use client';

import { useId, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronDown, Menu, X } from 'lucide-react';
import { KASIR_APP_URL } from '@/lib/kasir-app';

const HOME = '/ora-repot-pos';

export function PosFrame({
  children,
  overlay = false,
}: {
  children: React.ReactNode;
  overlay?: boolean;
}) {
  const pathname = usePathname();
  const menuId = useId();
  const [openMenu, setOpenMenu] = useState(false);
  const [openLayanan, setOpenLayanan] = useState(false);
  const onHarga = pathname === `${HOME}/harga`;

  return (
    <div className="mpos">
      <header className={overlay ? 'mpos-header is-overlay' : 'mpos-header'}>
        <div className="mpos-header-bar">
          <Link href={HOME} className="mpos-logo">
            <img src="/logo-orarepot.svg" alt="Ora Repot" />
          </Link>
          <nav className="mpos-nav" aria-label="Navigasi POS">
            <div className="mpos-drop">
              <button
                type="button"
                aria-expanded={openLayanan}
                aria-controls={menuId}
                onClick={() => setOpenLayanan((value) => !value)}
              >
                Layanan <ChevronDown size={14} />
              </button>
              {openLayanan && (
                <div id={menuId} className="mpos-drop-panel" role="menu">
                  <Link href={`${HOME}#kasir`} onClick={() => setOpenLayanan(false)}>
                    Kasir
                  </Link>
                  <Link href={`${HOME}#tamu`} onClick={() => setOpenLayanan(false)}>
                    Menu tamu
                  </Link>
                  <Link href={`${HOME}#laporan`} onClick={() => setOpenLayanan(false)}>
                    Laporan
                  </Link>
                  <Link href={`${HOME}/harga`} onClick={() => setOpenLayanan(false)}>
                    Harga
                  </Link>
                </div>
              )}
            </div>
            <Link href={`${HOME}#usaha`}>Usaha</Link>
            <Link href={`${HOME}/harga`} className={onHarga ? 'is-on' : undefined}>
              Harga
            </Link>
            <Link href={`${HOME}#faq`}>FAQ</Link>
          </nav>
          <div className="mpos-header-actions">
            <Link href="/sign-in">Masuk</Link>
            <a className="mpos-pill mpos-pill-light" href={`${KASIR_APP_URL}/dashboard/pos`}>
              Coba kasir
            </a>
          </div>
          <button
            type="button"
            className="mpos-burger"
            aria-label={openMenu ? 'Tutup menu' : 'Buka menu'}
            onClick={() => setOpenMenu((value) => !value)}
          >
            {openMenu ? <X /> : <Menu />}
          </button>
        </div>
      </header>
      {openMenu && (
        <nav className="mpos-mobile" aria-label="Menu mobile">
          <Link href={`${HOME}#kasir`} onClick={() => setOpenMenu(false)}>
            Kasir
          </Link>
          <Link href={`${HOME}#tamu`} onClick={() => setOpenMenu(false)}>
            Menu tamu
          </Link>
          <Link href={`${HOME}#laporan`} onClick={() => setOpenMenu(false)}>
            Laporan
          </Link>
          <Link href={`${HOME}#usaha`} onClick={() => setOpenMenu(false)}>
            Usaha
          </Link>
          <Link href={`${HOME}/harga`} onClick={() => setOpenMenu(false)}>
            Harga
          </Link>
          <Link href={`${HOME}#faq`} onClick={() => setOpenMenu(false)}>
            FAQ
          </Link>
          <Link href="/sign-in" onClick={() => setOpenMenu(false)}>
            Masuk
          </Link>
        </nav>
      )}
      {children}
      <footer className="mpos-footer">
        <div className="mpos-wrap mpos-footer-grid">
          <div>
            <img src="/logo-orarepot.svg" alt="" />
            <p>Kasir untuk outlet, meja, dan pesanan tamu.</p>
          </div>
          <div>
            <h3>Layanan</h3>
            <Link href={`${HOME}#kasir`}>Kasir</Link>
            <Link href={`${HOME}#tamu`}>Menu tamu</Link>
            <Link href={`${HOME}#laporan`}>Laporan</Link>
            <Link href={`${HOME}/harga`}>Harga</Link>
          </div>
          <div>
            <h3>Usaha</h3>
            <Link href={`${HOME}#usaha`}>Kedai kopi</Link>
            <Link href={`${HOME}#usaha`}>Rumah makan</Link>
            <Link href={`${HOME}#usaha`}>Toko</Link>
            <Link href={`${HOME}#usaha`}>Salon</Link>
          </div>
          <div>
            <h3>Ora Repot</h3>
            <Link href="/">Beranda</Link>
            <Link href="/sign-in">Masuk</Link>
            <Link href={`${HOME}#faq`}>FAQ</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
