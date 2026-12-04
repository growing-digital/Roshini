
import { useEffect } from 'react';
import { Printer, X, Mail, MapPin } from 'lucide-react';

import {
  GALLERY_PHOTOS,
  MEASUREMENTS,
} from '../data/portfolioData';

interface CompCardModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CompCardModal({
  isOpen,
  onClose,
}: CompCardModalProps) {
  useEffect(() => {
    if (!isOpen) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', handleKey);

    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const primaryHeadshot = GALLERY_PHOTOS[0];
  const secondaryLooks = GALLERY_PHOTOS.slice(1, 4);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Printable Model Comp Card"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-md sm:p-6 print:static print:block print:bg-white print:p-0"
      onClick={onClose}
    >
      <div
        className="max-h-[92vh] w-full max-w-5xl overflow-y-auto rounded-2xl border border-zinc-800 bg-[#F7F6F3] p-6 text-zinc-900 shadow-2xl sm:p-10 print:max-h-none print:max-w-none print:overflow-visible print:rounded-none print:border-0 print:p-6 print:shadow-none"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-300 pb-5">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-zinc-500">
              Fashion Model Portfolio
            </p>

            <h2 className="mt-2 font-serif text-4xl font-medium tracking-tight text-zinc-950 sm:text-5xl">
              Roshini
            </h2>

            <p className="mt-2 text-xs uppercase tracking-[0.2em] text-zinc-500">
              Model · Fashion · Editorial
            </p>
          </div>

          <div className="flex items-center gap-2 print:hidden">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-zinc-950 px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-zinc-800"
            >
              <Printer className="h-4 w-4" />
              <span>Print / Save PDF</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close Comp Card"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-300 text-zinc-800 transition-colors hover:bg-zinc-200"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Main Comp Card */}
        <div className="mt-7 grid grid-cols-1 gap-7 md:grid-cols-12">

          {/* Main Portrait */}
          <div className="md:col-span-6">
            {primaryHeadshot && (
              <div className="aspect-[3/4] overflow-hidden rounded-xl bg-zinc-200">
                <img
                  src={primaryHeadshot.image}
                  alt={primaryHeadshot.title}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-top"
                />
              </div>
            )}

            <div className="mt-4">
              <p className="font-serif text-2xl text-zinc-950">
                The Art of Elegance
              </p>

              <p className="mt-1 text-xs uppercase tracking-[0.2em] text-zinc-500">
                Confidence · Grace · Expression
              </p>
            </div>
          </div>

          {/* Details */}
          <div className="flex flex-col justify-between gap-7 md:col-span-6">

            {/* Secondary photographs */}
            <div>
              <p className="mb-3 text-[10px] uppercase tracking-[0.2em] text-zinc-500">
                Selected Portfolio
              </p>

              <div className="grid grid-cols-3 gap-3">
                {secondaryLooks.map((look, index) => (
                  <div
                    key={`${look.title}-${index}`}
                    className="aspect-[3/4] overflow-hidden rounded-lg bg-zinc-200"
                  >
                    <img
                      src={look.image}
                      alt={look.title}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Measurements */}
            <div>
              <p className="mb-3 text-[10px] uppercase tracking-[0.2em] text-zinc-500">
                Physical Specifications
              </p>

              <dl className="grid grid-cols-2 gap-x-6 gap-y-3 border-y border-zinc-300 py-5 text-xs">
                {MEASUREMENTS.map((measurement) => (
                  <div
                    key={measurement.label}
                    className="flex items-baseline justify-between gap-2"
                  >
                    <dt className="text-zinc-600">
                      {measurement.label}
                    </dt>

                    <dd className="font-mono font-medium text-zinc-950 tabular-nums">
                      {measurement.metric} / {measurement.imperial}
                    </dd>
                  </div>
                ))}
              </dl>

              <p className="mt-2 text-[10px] text-zinc-500">
                Measurements shown in cm / inches
              </p>
            </div>

            {/* Location and representation */}
            <div className="space-y-4 border-b border-zinc-300 pb-5">
              <div className="flex items-start gap-3">
                <MapPin
                  size={17}
                  className="mt-0.5 shrink-0 text-rose-700"
                />

                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-zinc-500">
                    Based in
                  </p>

                  <p className="mt-1 text-sm font-medium text-zinc-950">
                    Tamil Nadu, India
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail
                  size={17}
                  className="mt-0.5 shrink-0 text-rose-700"
                />

                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-zinc-500">
                    Booking & Collaborations
                  </p>

                  <p className="mt-1 text-sm font-medium text-zinc-950">
                    Direct Enquiries
                  </p>
                </div>
              </div>
            </div>

            {/* Portfolio categories */}
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-zinc-500">
                Available For
              </p>

              <p className="mt-2 text-xs leading-6 text-zinc-700">
                Fashion Photography · Editorial Campaigns · Beauty
                Projects · Commercial Modelling · Brand Collaborations
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-8 flex flex-col justify-between gap-3 border-t border-zinc-300 pt-5 sm:flex-row sm:items-center">
          <p className="font-serif text-lg text-zinc-950">
            Roshini
          </p>

          <p className="text-[10px] uppercase tracking-[0.2em] text-zinc-500">
            Fashion · Beauty · Visual Storytelling
          </p>
        </div>
      </div>
    </div>
  );
}
