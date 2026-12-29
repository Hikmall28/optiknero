import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { GalleryPhoto } from '../data/neroData';
import { ResilientImage } from './FrameVisual';

interface LightboxModalProps {
  photos: GalleryPhoto[];
  currentIndex: number | null;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
}

export function LightboxModal({
  photos,
  currentIndex,
  onClose,
  onNavigate,
}: LightboxModalProps) {
  useEffect(() => {
    if (currentIndex === null) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        onNavigate((currentIndex + 1) % photos.length);
      } else if (e.key === 'ArrowLeft') {
        onNavigate((currentIndex - 1 + photos.length) % photos.length);
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [currentIndex, photos.length, onClose, onNavigate]);

  if (currentIndex === null) return null;

  const photo = photos[currentIndex];
  if (!photo) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-secondary/92 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={photo.alt}
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Tutup galeri"
        className="absolute top-5 right-5 w-11 h-11 rounded-full bg-surface/12 text-on-secondary hover:bg-surface/25 flex items-center justify-center transition-colors"
      >
        <X className="w-5 h-5" />
      </button>

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onNavigate((currentIndex - 1 + photos.length) % photos.length);
        }}
        aria-label="Foto sebelumnya"
        className="hidden sm:flex absolute left-6 w-11 h-11 rounded-full bg-surface/12 text-on-secondary hover:bg-surface/25 items-center justify-center transition-colors"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>

      <div
        className="animate-modal-in max-w-4xl w-full flex flex-col items-center gap-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="w-full rounded-[16px] overflow-hidden border border-outline-strong/25 bg-secondary shadow-2xl">
          <ResilientImage
            src={photo.src}
            alt={photo.alt}
            fallbackTitle={photo.caption}
            className="w-full max-h-[72vh] object-contain bg-secondary"
          />
        </div>
        <div className="flex items-center justify-between w-full px-1 text-on-secondary/90 text-[13px] gap-4">
          <p className="font-medium">{photo.caption}</p>
          <span className="tabular-nums text-primary-soft shrink-0">
            {currentIndex + 1} / {photos.length}
          </span>
        </div>

        <div className="flex sm:hidden items-center gap-4">
          <button
            type="button"
            onClick={() => onNavigate((currentIndex - 1 + photos.length) % photos.length)}
            className="px-4 py-2 rounded-full bg-surface/15 text-on-secondary text-[13px] font-medium"
          >
            Sebelumnya
          </button>
          <button
            type="button"
            onClick={() => onNavigate((currentIndex + 1) % photos.length)}
            className="px-4 py-2 rounded-full bg-surface/15 text-on-secondary text-[13px] font-medium"
          >
            Berikutnya
          </button>
        </div>
      </div>

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onNavigate((currentIndex + 1) % photos.length);
        }}
        aria-label="Foto berikutnya"
        className="hidden sm:flex absolute right-6 w-11 h-11 rounded-full bg-surface/12 text-on-secondary hover:bg-surface/25 items-center justify-center transition-colors"
      >
        <ChevronRight className="w-6 h-6" />
      </button>
    </div>
  );
}
