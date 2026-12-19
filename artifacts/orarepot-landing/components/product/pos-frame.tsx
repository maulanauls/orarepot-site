import Link from 'next/link';

const HOME = '/ora-repot-pos';

export function PosFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="mpos home-hud">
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
