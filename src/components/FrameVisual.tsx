import { useState } from 'react';
import { Glasses } from 'lucide-react';
import type { CatalogItem } from '../data/neroData';

interface FrameVisualProps {
  item: CatalogItem;
  className?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle,
}: {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-surface-low via-surface-container to-outline/50 text-secondary p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Glasses className="w-10 h-10 text-primary mb-2" strokeWidth={1.5} />
        <span className="text-xs font-medium text-on-surface-variant">
          {fallbackTitle ?? alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}

export function FrameVisual({ item, className = '' }: FrameVisualProps) {
  return (
    <ResilientImage
      src={item.image}
      alt={`${item.title} — ${item.subtitle}`}
      fallbackTitle={item.title}
      className={`w-full h-full object-cover ${item.imagePosition} ${className}`}
    />
  );
}
