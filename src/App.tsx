import { useEffect, useMemo, useState } from 'react';
import {
  Calendar,
  Camera,
  Check,
  Clock,
  Copy,
  Eye,
  Glasses,
  Map,
  MapPin,
  MessageCircle,
  Phone,
  ScanFace,
  Sun,
} from 'lucide-react';
import {
  BOOKING_SERVICES,
  CATALOG,
  GALLERY,
  HERO_IMAGE,
  SERVICES,
  STORE_CONFIG,
  type BookingRecord,
  type CatalogCategory,
  type CatalogItem,
  type ServiceItem,
} from './data/neroData';
import { BookingModal } from './components/BookingModal';
import { FrameVisual, ResilientImage } from './components/FrameVisual';
import { LightboxModal } from './components/LightboxModal';
import { Navbar } from './components/Navbar';
import { ProductDetailModal } from './components/ProductDetailModal';

type FilterValue = 'all' | CatalogCategory;

const BOOKINGS_STORAGE_KEY = 'nero_optik_bookings_v1';

const FILTER_TABS: { value: FilterValue; label: string }[] = [
  { value: 'all', label: 'Semua' },
  { value: 'frame', label: 'Frame Kacamata' },
  { value: 'sunglasses', label: 'Sunglasses' },
];

function ServiceIcon({ name }: { name: ServiceItem['icon'] }) {
  switch (name) {
    case 'eye':
      return <Eye className="w-6 h-6" strokeWidth={1.9} aria-hidden="true" />;
    case 'glasses':
      return <Glasses className="w-6 h-6" strokeWidth={1.9} aria-hidden="true" />;
    case 'sun':
      return <Sun className="w-6 h-6" strokeWidth={1.9} aria-hidden="true" />;
    case 'scan-face':
      return <ScanFace className="w-6 h-6" strokeWidth={1.9} aria-hidden="true" />;
  }
}

export default function App() {
  const [filter, setFilter] = useState<FilterValue>('all');
  const [selectedProduct, setSelectedProduct] = useState<CatalogItem | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingServicePreset, setBookingServicePreset] = useState<string | undefined>();
  const [bookingNotePreset, setBookingNotePreset] = useState<string | undefined>();
  const [addressCopied, setAddressCopied] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const [bookings, setBookings] = useState<BookingRecord[]>(() => {
    try {
      const raw = localStorage.getItem(BOOKINGS_STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(BOOKINGS_STORAGE_KEY, JSON.stringify(bookings));
    } catch {
      // ignore storage quota errors
    }
  }, [bookings]);

  const showToast = (message: string) => {
    setToastMessage(message);
  };

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const filteredCatalog = useMemo(() => {
    if (filter === 'all') return CATALOG;
    return CATALOG.filter((item) => item.category === filter);
  }, [filter]);

  const openBooking = (presetService?: string, presetNote?: string) => {
    setBookingServicePreset(presetService);
    setBookingNotePreset(presetNote);
    setBookingOpen(true);
  };

  const handleBookWithFrame = (item: CatalogItem, lensLabel: string) => {
    setSelectedProduct(null);
    openBooking(
      BOOKING_SERVICES[1],
      `Ingin mencoba ${item.title} (${item.subtitle}) dengan opsi ${lensLabel}.`
    );
  };

  const handleSaveBooking = (record: BookingRecord) => {
    setBookings((prev) => [record, ...prev]);
    showToast(`Jadwal ${record.id} tersimpan`);
  };

  const handleDeleteBooking = (id: string) => {
    setBookings((prev) => prev.filter((item) => item.id !== id));
    showToast('Jadwal dihapus');
  };

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(STORE_CONFIG.address);
      setAddressCopied(true);
      showToast('Alamat outlet disalin');
      window.setTimeout(() => setAddressCopied(false), 2000);
    } catch {
      showToast('Gagal menyalin alamat');
    }
  };

  const handleWaNotConnected = () => {
    showToast('Nomor WhatsApp belum dihubungkan — silakan jadwalkan kunjungan di sini.');
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      <Navbar
        onOpenBooking={() => openBooking(BOOKING_SERVICES[0], '')}
        bookingCount={bookings.length}
      />

      <main className="flex-1">
        {/* Full-Bleed Editorial Hero Section */}
        <section
          id="hero"
          className="relative bg-secondary text-on-secondary overflow-hidden"
        >
          <div className="max-w-7xl mx-auto px-6 py-16 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7 flex flex-col items-start gap-6">
              <p className="text-[12px] font-semibold tracking-[0.12em] text-primary-soft">
                {STORE_CONFIG.tagline}
              </p>

              <div className="flex flex-col gap-4">
                <h1 className="font-display text-[34px] sm:text-[42px] lg:text-[48px] leading-[1.16] tracking-[-0.02em] font-extrabold text-on-secondary text-balance max-w-2xl">
                  Penglihatan jelas, tampil lebih{' '}
                  <span className="text-primary-soft">percaya diri.</span>
                </h1>
                <p className="text-[16px] md:text-[18px] leading-[1.6] text-primary-soft/90 max-w-prose">
                  Koleksi eyewear kurasi dari Porsche, BOSS, Majesty, David Beckham, dan Gentle Monster yang dipadukan dengan pemeriksaan mata menggunakan alat modern di NERO Optik.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto pt-2">
                <button
                  type="button"
                  onClick={() => openBooking(BOOKING_SERVICES[0], '')}
                  className="inline-flex items-center justify-center gap-2 bg-primary text-on-primary hover:bg-surface hover:text-secondary rounded-full px-7 py-3.5 text-[15px] font-semibold transition-colors duration-150 whitespace-nowrap"
                >
                  <Calendar className="w-[18px] h-[18px]" aria-hidden="true" />
                  <span>Jadwalkan Cek Mata</span>
                </button>

                <a
                  href="#koleksi"
                  className="inline-flex items-center justify-center gap-2 bg-transparent text-on-secondary border border-primary-soft/60 hover:bg-surface hover:text-secondary rounded-full px-7 py-3.5 text-[15px] font-semibold transition-colors duration-150 whitespace-nowrap"
                >
                  <span>Lihat Koleksi</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-[24px] overflow-hidden shadow-lg border border-outline-strong/30 bg-secondary">
                <ResilientImage
                  src={HERO_IMAGE}
                  alt="Neon box NERO Optik bertuliskan Vision Fashion Passion"
                  fallbackTitle="NERO Optik — Vision · Fashion · Passion"
                  className="w-full aspect-[4/3] object-cover object-center"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Layanan & Keunggulan Section */}
        <section id="layanan" className="bg-surface py-16 md:py-20">
          <div className="max-w-7xl mx-auto px-6 flex flex-col gap-8">
            <div className="flex flex-col gap-2 max-w-2xl">
              <h2 className="font-headline text-[26px] md:text-[36px] leading-[1.22] tracking-[-0.015em] font-bold text-secondary">
                Layanan &amp; Keunggulan NERO Optik
              </h2>
              <p className="text-[16px] leading-[1.6] text-on-surface-variant">
                Menggabungkan teknologi pemeriksaan mata modern dengan kurasi frame berkelas untuk kenyamanan visual sepanjang hari.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 items-stretch gap-6">
              {SERVICES.map((item) => (
                <article
                  key={item.id}
                  className="bg-surface rounded-[16px] border border-outline p-6 shadow-sm flex flex-col gap-4 h-full transition-transform duration-150 hover:-translate-y-0.5"
                >
                  <div className="w-12 h-12 rounded-[12px] bg-primary-soft text-on-primary-soft flex items-center justify-center shrink-0">
                    <ServiceIcon name={item.icon} />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <h3 className="font-title text-[20px] leading-[1.35] font-bold text-secondary">
                      {item.title}
                    </h3>
                    <p className="text-[14px] leading-[1.55] text-on-surface-variant">
                      {item.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Koleksi Unggulan Section */}
        <section
          id="koleksi"
          className="bg-surface-low py-16 md:py-20 border-y border-outline"
        >
          <div className="max-w-7xl mx-auto px-6 flex flex-col gap-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="flex flex-col gap-2 max-w-xl">
                <h2 className="font-headline text-[26px] md:text-[36px] leading-[1.22] tracking-[-0.015em] font-bold text-secondary">
                  Koleksi Unggulan
                </h2>
                <p className="text-[16px] leading-[1.6] text-on-surface-variant">
                  Pilihan frame kacamata dan sunglasses populer. Klik model untuk melihat detail spesifikasi, opsi lensa, dan menjadwalkan fitting di toko.
                </p>
              </div>

              {/* Filter Tabs */}
              <div className="shrink-0">
                <div
                  role="tablist"
                  aria-label="Filter koleksi kacamata"
                  className="inline-flex flex-wrap items-center gap-1 bg-surface p-1.5 rounded-full border border-outline"
                >
                  {FILTER_TABS.map((tab) => {
                    const isActive = filter === tab.value;
                    return (
                      <button
                        key={tab.value}
                        role="tab"
                        type="button"
                        aria-selected={isActive}
                        onClick={() => setFilter(tab.value)}
                        className={`px-5 py-2 rounded-full text-[13px] font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 ${
                          isActive
                            ? 'bg-primary text-on-primary'
                            : 'text-on-surface-variant hover:text-on-surface'
                        }`}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 items-stretch gap-6">
              {filteredCatalog.map((item) => (
                <article
                  key={item.id}
                  className="group bg-surface rounded-[16px] border border-outline overflow-hidden shadow-sm flex flex-col justify-between h-full transition-transform duration-150 hover:-translate-y-0.5"
                >
                  <div>
                    <button
                      type="button"
                      onClick={() => setSelectedProduct(item)}
                      className="w-full text-left block focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-primary"
                      aria-label={`Lihat detail ${item.title}`}
                    >
                      <div className="aspect-[4/3] bg-surface-low overflow-hidden border-b border-outline">
                        <FrameVisual
                          item={item}
                          className="transition-transform duration-200 group-hover:scale-[1.03]"
                        />
                      </div>
                      <div className="p-6 flex flex-col gap-2.5">
                        <div className="flex items-center gap-2 text-[12px] font-semibold text-on-surface-variant">
                          <span>{item.categoryLabel}</span>
                          <span aria-hidden="true">·</span>
                          <span className="text-primary">{item.subtitle}</span>
                        </div>
                        <div className="flex flex-col gap-1">
                          <h3 className="font-title text-[20px] leading-[1.35] font-bold text-secondary group-hover:text-primary transition-colors">
                            {item.title}
                          </h3>
                          <p className="text-[14px] leading-[1.55] text-on-surface-variant">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    </button>
                  </div>

                  <div className="px-6 pb-6 pt-1">
                    <button
                      type="button"
                      onClick={() => setSelectedProduct(item)}
                      className="w-full inline-flex items-center justify-center gap-2 bg-primary text-on-primary hover:bg-secondary rounded-full px-4 py-3 text-[13px] font-semibold transition-colors duration-150 whitespace-nowrap"
                    >
                      <span>Lihat Detail &amp; Opsi Lensa</span>
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Banner Callout Pemeriksaan Mata */}
        <section id="promo" className="bg-surface py-16 md:py-20">
          <div className="max-w-7xl mx-auto px-6">
            <div className="bg-secondary text-on-secondary rounded-[24px] p-8 md:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8 flex flex-col items-start gap-4">
                <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-primary-soft text-on-primary-soft text-[12px] font-semibold">
                  Promo Diskon 15%*
                </span>
                <h2 className="font-headline text-[26px] md:text-[36px] leading-[1.22] tracking-[-0.015em] font-bold text-on-secondary">
                  Pemeriksaan Mata dengan Alat Modern
                </h2>
                <p className="text-[16px] leading-[1.6] text-primary-soft/90 max-w-prose">
                  Dapatkan hasil pengecekan mata yang presisi menggunakan mesin autorefraktometer modern, lengkap dengan konsultasi lensa minus, plus, silinder, dan antiradiasi blue ray.
                </p>
                <p className="text-[14px] text-outline-strong">
                  *Syarat dan ketentuan promo berlaku di outlet NERO Optik.
                </p>
              </div>
              <div className="lg:col-span-4 flex lg:justify-end">
                <button
                  type="button"
                  onClick={() => openBooking(BOOKING_SERVICES[3], 'Tertarik klaim promo diskon 15%*')}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-primary text-on-primary hover:bg-surface hover:text-secondary rounded-full px-7 py-4 text-[15px] font-semibold transition-colors duration-150 whitespace-nowrap"
                >
                  <Calendar className="w-[18px] h-[18px]" aria-hidden="true" />
                  <span>Jadwalkan Cek Mata</span>
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Galeri Toko Section */}
        <section
          id="galeri"
          className="bg-surface-low py-16 md:py-20 border-t border-outline"
        >
          <div className="max-w-7xl mx-auto px-6 flex flex-col gap-8">
            <div className="flex flex-col gap-2 max-w-2xl">
              <h2 className="font-headline text-[26px] md:text-[36px] leading-[1.22] tracking-[-0.015em] font-bold text-secondary">
                Suasana &amp; Etalase Toko
              </h2>
              <p className="text-[16px] leading-[1.6] text-on-surface-variant">
                Kunjungi langsung outlet NERO Optik untuk mencoba berbagai koleksi frame dan berkonsultasi dengan tim kami.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {GALLERY.map((photo, index) => (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => setLightboxIndex(index)}
                  className="group relative rounded-[16px] overflow-hidden border border-outline bg-surface shadow-sm text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  aria-label={`Perbesar foto: ${photo.caption}`}
                >
                  <ResilientImage
                    src={photo.src}
                    alt={photo.alt}
                    fallbackTitle={photo.caption}
                    className="w-full aspect-[4/3] object-cover transition-transform duration-200 group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-secondary/80 via-secondary/35 to-transparent px-4 py-3 opacity-0 group-hover:opacity-100 transition-opacity duration-150">
                    <p className="text-[12px] font-medium text-on-secondary leading-snug">
                      {photo.caption}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Lokasi & Kontak Section */}
        <section
          id="kontak"
          className="bg-surface py-16 md:py-20 border-t border-outline"
        >
          <div className="max-w-7xl mx-auto px-6">
            <div className="bg-surface-low rounded-[24px] border border-outline p-8 md:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 flex flex-col gap-6">
                <div className="flex flex-col gap-2">
                  <h2 className="font-headline text-[26px] md:text-[36px] leading-[1.22] tracking-[-0.015em] font-bold text-secondary">
                    Kunjungi NERO Optik
                  </h2>
                  <p className="text-[16px] leading-[1.6] text-on-surface-variant">
                    Siap membantu kebutuhan penglihatan dan gaya Anda setiap hari.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-[12px] bg-primary-soft text-on-primary-soft flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div className="flex flex-col gap-1">
                      <h3 className="text-[15px] font-semibold text-secondary">
                        Alamat Outlet
                      </h3>
                      <p className="text-[14px] text-on-surface-variant">
                        {STORE_CONFIG.address}
                      </p>
                      <button
                        type="button"
                        onClick={handleCopyAddress}
                        className="inline-flex items-center gap-1 text-[12px] font-semibold text-primary hover:text-secondary w-fit transition-colors mt-0.5"
                      >
                        {addressCopied ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-whatsapp" />
                            <span>Alamat disalin</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>Salin alamat</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-[12px] bg-primary-soft text-on-primary-soft flex items-center justify-center shrink-0">
                      <Clock className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div className="flex flex-col gap-1">
                      <h3 className="text-[15px] font-semibold text-secondary">
                        Jam Operasional
                      </h3>
                      <p className="text-[14px] text-on-surface-variant">
                        {STORE_CONFIG.openingHours}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-[12px] bg-primary-soft text-on-primary-soft flex items-center justify-center shrink-0">
                      <Phone className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div className="flex flex-col gap-1">
                      <h3 className="text-[15px] font-semibold text-secondary">
                        WhatsApp
                      </h3>
                      <p className="text-[14px] text-muted">
                        {STORE_CONFIG.whatsappDisplay}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-[12px] bg-primary-soft text-on-primary-soft flex items-center justify-center shrink-0">
                      <Camera className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div className="flex flex-col gap-1">
                      <h3 className="text-[15px] font-semibold text-secondary">
                        Instagram
                      </h3>
                      <a
                        href={STORE_CONFIG.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[14px] text-on-surface-variant hover:text-primary transition-colors"
                      >
                        {STORE_CONFIG.instagram}
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 flex flex-col gap-4">
                <button
                  type="button"
                  onClick={() => openBooking(BOOKING_SERVICES[0], '')}
                  className="w-full inline-flex items-center justify-center gap-2 bg-primary text-on-primary hover:bg-secondary rounded-full px-6 py-3.5 text-[15px] font-semibold transition-colors duration-150 whitespace-nowrap"
                >
                  <Calendar className="w-[18px] h-[18px]" aria-hidden="true" />
                  <span>Jadwalkan Kunjungan</span>
                </button>

                <button
                  type="button"
                  onClick={handleWaNotConnected}
                  className="w-full inline-flex items-center justify-center gap-2 bg-surface-container/70 text-on-surface-variant border border-outline hover:bg-surface-container hover:text-secondary rounded-full px-6 py-3.5 text-[15px] font-semibold transition-colors duration-150 whitespace-nowrap"
                >
                  <MessageCircle className="w-[18px] h-[18px]" aria-hidden="true" />
                  <span>WhatsApp (Belum Terhubung)</span>
                </button>

                <a
                  href={STORE_CONFIG.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 bg-surface text-secondary border-2 border-secondary hover:bg-secondary hover:text-on-secondary rounded-full px-6 py-3.5 text-[15px] font-semibold transition-colors duration-150 whitespace-nowrap"
                >
                  <Map className="w-[18px] h-[18px]" aria-hidden="true" />
                  <span>Buka Google Maps</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-secondary text-on-secondary py-10">
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <p className="text-[14px] text-primary-soft">
            © 2026 NERO Optik — Vision Fashion Passion.
          </p>
          <p className="text-[14px] text-outline-strong">
            Optik Modern &amp; Koleksi Frame Pilihan
          </p>
        </div>
      </footer>

      {/* Modals */}
      <ProductDetailModal
        item={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onBookWithFrame={handleBookWithFrame}
        onToast={showToast}
      />

      <BookingModal
        isOpen={bookingOpen}
        initialService={bookingServicePreset}
        initialNote={bookingNotePreset}
        bookings={bookings}
        onClose={() => setBookingOpen(false)}
        onSaveBooking={handleSaveBooking}
        onDeleteBooking={handleDeleteBooking}
        onToast={showToast}
      />

      <LightboxModal
        photos={GALLERY}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
      />

      {/* Toast Notification */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="animate-toast-in fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-secondary text-on-secondary px-5 py-2.5 rounded-full text-[13px] font-semibold shadow-lg border border-outline-strong/25 whitespace-nowrap"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}
