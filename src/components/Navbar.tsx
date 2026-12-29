import { useEffect, useState } from 'react';
import { Glasses, Menu, X } from 'lucide-react';
import { STORE_CONFIG } from '../data/neroData';

interface NavbarProps {
  onOpenBooking: (presetService?: string) => void;
  bookingCount: number;
}

const NAV_LINKS = [
  { href: '#layanan', id: 'layanan', label: 'Layanan' },
  { href: '#koleksi', id: 'koleksi', label: 'Koleksi' },
  { href: '#promo', id: 'promo', label: 'Promo' },
  { href: '#galeri', id: 'galeri', label: 'Galeri' },
  { href: '#kontak', id: 'kontak', label: 'Lokasi' },
];

export function Navbar({ onOpenBooking, bookingCount }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY + 120;
      let current = '';
      for (const link of NAV_LINKS) {
        const el = document.getElementById(link.id);
        if (el && el.offsetTop <= scrollY) {
          current = link.id;
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="sticky top-0 z-40 bg-surface/95 backdrop-blur-sm border-b border-outline">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between gap-8">
        {/* Brand Zone */}
        <a
          href="#hero"
          className="flex items-center gap-2.5 shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary rounded-md"
        >
          <span className="w-9 h-9 rounded-[10px] bg-primary text-on-primary flex items-center justify-center shrink-0">
            <Glasses className="w-5 h-5" strokeWidth={2} aria-hidden="true" />
          </span>
          <span className="font-headline text-[20px] font-extrabold tracking-tight text-secondary whitespace-nowrap shrink-0">
            NERO Optik
          </span>
        </a>

        {/* Navigation Links */}
        <nav aria-label="Navigasi utama" className="hidden lg:flex items-center gap-8">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                className={`text-[15px] font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 py-1 border-b-2 ${
                  isActive
                    ? 'text-primary border-primary'
                    : 'text-on-surface border-transparent hover:text-primary'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onOpenBooking()}
            className="hidden sm:inline-flex items-center justify-center gap-2 bg-primary text-on-primary hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary rounded-full px-6 py-2.5 text-[13px] font-semibold tracking-wide transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            <span>Jadwalkan Cek Mata</span>
            {bookingCount > 0 && (
              <span className="ml-0.5 text-[11px] font-bold bg-on-primary/20 px-1.5 py-0.5 rounded-full tabular-nums">
                {bookingCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-[10px] bg-surface-low text-on-surface border border-outline hover:bg-surface-container focus-visible:outline-2 focus-visible:outline-primary transition-colors duration-150"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="lg:hidden border-t border-outline bg-surface px-6 py-4"
        >
          <nav aria-label="Navigasi mobile" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-3 text-[15px] font-semibold text-on-surface hover:text-primary border-b border-outline/60 last:border-b-0 transition-colors"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenBooking();
              }}
              className="mt-3 inline-flex items-center justify-center bg-primary text-on-primary hover:bg-secondary rounded-full px-6 py-3 text-[15px] font-semibold transition-colors"
            >
              Jadwalkan Cek Mata{bookingCount > 0 ? ` (${bookingCount})` : ''}
            </button>
            <p className="mt-3 text-center text-xs text-muted">
              {STORE_CONFIG.tagline}
            </p>
          </nav>
        </div>
      )}
    </header>
  );
}
