import { useEffect, useState } from 'react';
import { Calendar, Check, Copy, Ruler, X } from 'lucide-react';
import { LENS_OPTIONS, type CatalogItem } from '../data/neroData';
import { FrameVisual } from './FrameVisual';

interface ProductDetailModalProps {
  item: CatalogItem | null;
  onClose: () => void;
  onBookWithFrame: (item: CatalogItem, lensLabel: string) => void;
  onToast: (message: string) => void;
}

export function ProductDetailModal({
  item,
  onClose,
  onBookWithFrame,
  onToast,
}: ProductDetailModalProps) {
  const [selectedLensId, setSelectedLensId] = useState(LENS_OPTIONS[0].id);
  const [selectedColor, setSelectedColor] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!item) return;
    setSelectedLensId(LENS_OPTIONS[0].id);
    setSelectedColor(item.colorways[0] ?? '');
    setCopied(false);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [item, onClose]);

  if (!item) return null;

  const selectedLens =
    LENS_OPTIONS.find((opt) => opt.id === selectedLensId) ?? LENS_OPTIONS[0];

  const inquiryText = `Halo NERO Optik, saya tertarik dengan ${item.title} (${item.subtitle}) warna ${selectedColor} dengan opsi ${selectedLens.label}. Boleh info ketersediaan dan harganya?`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(inquiryText);
      setCopied(true);
      onToast('Catatan pertanyaan disalin ke clipboard');
      setTimeout(() => setCopied(false), 2000);
    } catch {
      onToast('Tidak dapat menyalin pesan secara otomatis');
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-secondary/65 backdrop-blur-[2px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
    >
      <div
        className="animate-modal-in bg-surface rounded-[20px] border border-outline shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto grid grid-cols-1 md:grid-cols-12"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Visual Side */}
        <div className="md:col-span-6 bg-surface-low flex flex-col justify-between border-b md:border-b-0 md:border-r border-outline relative">
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup detail produk"
            className="md:hidden absolute top-3 right-3 z-10 w-10 h-10 rounded-full bg-surface/90 border border-outline flex items-center justify-center text-secondary hover:bg-surface-container"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="aspect-[4/3] md:aspect-auto md:h-full md:min-h-[380px] overflow-hidden">
            <FrameVisual item={item} />
          </div>
        </div>

        {/* Spec & Action Side */}
        <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div className="flex flex-col gap-5">
            <div className="flex items-start justify-between gap-4">
              <div className="flex flex-col gap-1.5">
                <div className="flex items-center gap-2 text-[12px] font-semibold text-on-surface-variant">
                  <span>{item.categoryLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-primary">{item.subtitle}</span>
                </div>
                <h2
                  id="product-modal-title"
                  className="font-headline text-[24px] font-bold text-secondary leading-tight"
                >
                  {item.title}
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Tutup detail produk"
                className="hidden md:inline-flex w-9 h-9 rounded-full bg-surface-low border border-outline items-center justify-center text-on-surface-variant hover:text-secondary hover:bg-surface-container transition-colors shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-[14px] text-on-surface-variant leading-relaxed">
              {item.description}
            </p>

            {/* Technical Specs Grid */}
            <div className="grid grid-cols-2 gap-x-4 gap-y-3 py-4 border-y border-outline">
              <div>
                <p className="text-[11px] font-semibold text-muted">Material</p>
                <p className="text-[13px] font-semibold text-secondary mt-0.5">
                  {item.material}
                </p>
              </div>
              <div>
                <p className="text-[11px] font-semibold text-muted flex items-center gap-1">
                  <Ruler className="w-3 h-3" aria-hidden="true" />
                  Dimensi Frame
                </p>
                <p className="text-[13px] font-semibold text-secondary mt-0.5 tabular-nums">
                  {item.dimensions} ({item.weight})
                </p>
              </div>
              <div className="col-span-2">
                <p className="text-[11px] font-semibold text-muted">
                  Rekomendasi Bentuk Wajah
                </p>
                <p className="text-[13px] font-medium text-on-surface-variant mt-0.5">
                  {item.faceShapes.join(' · ')}
                </p>
              </div>
            </div>

            {/* Color Selection */}
            <div className="flex flex-col gap-2">
              <p className="text-[12px] font-semibold text-secondary">
                Pilihan Warna
              </p>
              <div className="flex flex-wrap gap-2">
                {item.colorways.map((color) => {
                  const active = color === selectedColor;
                  return (
                    <button
                      key={color}
                      type="button"
                      onClick={() => setSelectedColor(color)}
                      className={`px-3.5 py-1.5 rounded-full text-[12px] font-semibold border transition-colors whitespace-nowrap ${
                        active
                          ? 'bg-secondary text-on-secondary border-secondary'
                          : 'bg-surface text-on-surface-variant border-outline hover:border-outline-strong hover:text-secondary'
                      }`}
                    >
                      {color}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Lens Selection */}
            <div className="flex flex-col gap-2">
              <p className="text-[12px] font-semibold text-secondary">
                Opsi Pemasangan Lensa
              </p>
              <div className="grid grid-cols-1 gap-2">
                {LENS_OPTIONS.map((opt) => {
                  const active = opt.id === selectedLensId;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setSelectedLensId(opt.id)}
                      className={`text-left px-3.5 py-2.5 rounded-[10px] border transition-colors flex items-center justify-between gap-3 ${
                        active
                          ? 'border-primary bg-surface-container/60'
                          : 'border-outline bg-surface hover:bg-surface-low'
                      }`}
                    >
                      <div>
                        <p className="text-[13px] font-semibold text-secondary">
                          {opt.label}
                        </p>
                        <p className="text-[11px] text-on-surface-variant">
                          {opt.detail}
                        </p>
                      </div>
                      <span
                        className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${
                          active
                            ? 'bg-primary border-primary text-on-primary'
                            : 'border-outline-strong'
                        }`}
                      >
                        {active && <Check className="w-2.5 h-2.5" strokeWidth={3} />}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Actions (No active WA link until connected) */}
          <div className="flex flex-col gap-2.5 pt-2">
            <button
              type="button"
              onClick={() => onBookWithFrame(item, selectedLens.label)}
              className="w-full inline-flex items-center justify-center gap-2 bg-primary text-on-primary hover:bg-secondary rounded-full px-5 py-3 text-[14px] font-semibold transition-colors"
            >
              <Calendar className="w-4 h-4" aria-hidden="true" />
              <span>Jadwalkan Coba Frame di Toko</span>
            </button>

            <button
              type="button"
              onClick={handleCopy}
              className="w-full inline-flex items-center justify-center gap-1.5 bg-surface-low text-on-surface-variant hover:text-secondary hover:bg-surface-container rounded-full px-4 py-2.5 text-[13px] font-semibold transition-colors whitespace-nowrap"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-whatsapp" />
                  <span>Catatan Tersalin</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  <span>Salin Spesifikasi Pilihan</span>
                </>
              )}
            </button>

            <p className="text-[11px] text-center text-muted">
              Nomor WhatsApp belum dihubungkan — jadwal kunjungan tersimpan langsung di aplikasi.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
