import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { PhotoWork } from '../data/portfolioData';

interface LightboxModalProps {
  photos: PhotoWork[];
  activePhoto: PhotoWork | null;
  onClose: () => void;
  onNavigate: (photo: PhotoWork) => void;
}

export default function LightboxModal({
  photos,
  activePhoto,
  onClose,
  onNavigate,
}: LightboxModalProps) {
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [activePhoto?.id]);

  useEffect(() => {
    if (!activePhoto) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      const currentIdx = photos.findIndex((p) => p.id === activePhoto.id);
      if (currentIdx === -1) return;

      if (e.key === 'ArrowRight') {
        const next = photos[(currentIdx + 1) % photos.length];
        onNavigate(next);
      } else if (e.key === 'ArrowLeft') {
        const prev = photos[(currentIdx - 1 + photos.length) % photos.length];
        onNavigate(prev);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activePhoto, photos, onClose, onNavigate]);

  if (!activePhoto) return null;

  const currentIdx = photos.findIndex((p) => p.id === activePhoto.id);
  const prevPhoto = photos[(currentIdx - 1 + photos.length) % photos.length];
  const nextPhoto = photos[(currentIdx + 1) % photos.length];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${activePhoto.title} lightbox preview`}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/92 p-4 backdrop-blur-md sm:p-8"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl border border-zinc-800 bg-[#0D0D10] lg:grid lg:grid-cols-12"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top-Right Close Control */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close lightbox"
          className="absolute top-4 right-4 z-30 inline-flex h-11 w-11 items-center justify-center rounded-lg border border-zinc-700 bg-black/70 text-zinc-100 transition-colors hover:border-white hover:bg-black cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Media Stage */}
        <div className="relative flex min-h-[340px] flex-1 items-center justify-center bg-[#050507] p-4 sm:p-8 lg:col-span-8 lg:min-h-[600px]">
          {!imgFailed ? (
            <img
              src={activePhoto.imageSrc}
              alt={`${activePhoto.title} — ${activePhoto.client}`}
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="max-h-[65vh] w-auto rounded-lg object-contain lg:max-h-[78vh]"
            />
          ) : (
            <div className="flex h-72 w-full max-w-md flex-col items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900 p-6 text-center">
              <span className="font-serif text-2xl text-zinc-200">{activePhoto.title}</span>
              <span className="mt-2 text-xs text-zinc-400">{activePhoto.client}</span>
            </div>
          )}

          {/* Previous / Next Navigation Controls */}
          {photos.length > 1 && (
            <>
              <button
                type="button"
                onClick={() => onNavigate(prevPhoto)}
                aria-label="Previous photograph"
                className="absolute left-4 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/20 bg-black/65 text-white transition-colors hover:border-white/50 hover:bg-black cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate(nextPhoto)}
                aria-label="Next photograph"
                className="absolute right-4 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/20 bg-black/65 text-white transition-colors hover:border-white/50 hover:bg-black cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}
        </div>

        {/* Editorial Monograph Details Pane */}
        <div className="flex flex-col justify-between border-t border-zinc-800/80 p-6 lg:col-span-4 lg:border-t-0 lg:border-l lg:p-8">
          <div className="space-y-6 pr-8 lg:pr-0">
            <div className="space-y-2">
              <p className="font-mono text-xs text-zinc-400 tabular-nums">
                Plate {String(currentIdx + 1).padStart(2, '0')} /{' '}
                {String(photos.length).padStart(2, '0')} <span aria-hidden="true">·</span>{' '}
                {activePhoto.category}
              </p>
              <h2 className="font-serif text-3xl font-normal text-zinc-50">
                {activePhoto.title}
              </h2>
            </div>

            <p className="text-sm leading-relaxed text-zinc-300">{activePhoto.notes}</p>

            <dl className="divide-y divide-zinc-800/80 border-y border-zinc-800/80 text-xs">
              <div className="flex items-center justify-between py-3">
                <dt className="text-zinc-400">Client / Publication</dt>
                <dd className="font-medium text-zinc-100 text-right">{activePhoto.client}</dd>
              </div>
              <div className="flex items-center justify-between py-3">
                <dt className="text-zinc-400">Photographer</dt>
                <dd className="font-medium text-zinc-100 text-right">{activePhoto.photographer}</dd>
              </div>
              <div className="flex items-center justify-between py-3">
                <dt className="text-zinc-400">Location &amp; Year</dt>
                <dd className="font-mono text-zinc-100 tabular-nums text-right">
                  {activePhoto.location} · {activePhoto.year}
                </dd>
              </div>
              <div className="flex flex-col gap-1 py-3">
                <dt className="text-zinc-400">Camera &amp; Stock</dt>
                <dd className="font-mono text-zinc-200 tabular-nums">{activePhoto.cameraSpec}</dd>
              </div>
            </dl>
          </div>

          <div className="mt-6 flex items-center justify-between text-xs text-zinc-400">
            <span>Use ← / → arrows or ESC to close</span>
          </div>
        </div>
      </div>
    </div>
  );
}
