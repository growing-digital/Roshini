
import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  GALLERY_PHOTOS,
  GalleryCategory,
  PhotoWork,
} from '../data/portfolioData';

interface PhotoGalleryProps {
  activeCategory: GalleryCategory;
  onCategoryChange: (category: GalleryCategory) => void;
  onSelectPhoto: (photo: PhotoWork) => void;
}

const CATEGORIES: GalleryCategory[] = [
  'All',
  'Editorial',
  'Cinema',
  'Runway',
  'Beauty',
];

export default function PhotoGallery({
  activeCategory,
  onCategoryChange,
  onSelectPhoto,
}: PhotoGalleryProps) {
  const [imageErrors, setImageErrors] = useState<Record<string, boolean>>({});

  const filteredPhotos =
    activeCategory === 'All'
      ? GALLERY_PHOTOS
      : GALLERY_PHOTOS.filter(
          (photo) => photo.category === activeCategory
        );

  return (
    <section
      id="gallery"
      className="border-b border-zinc-800/80 bg-[#070709] py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">

        {/* Section Header */}
        <div className="flex flex-col gap-6 border-b border-zinc-800/80 pb-8 md:flex-row md:items-end md:justify-between">

          <div className="space-y-2">
            <p className="text-xs font-medium text-zinc-400">
              <span>01. Curated Archive</span>
              <span className="mx-2 text-zinc-600">·</span>
              <span className="font-mono tabular-nums">
                {filteredPhotos.length} Works
              </span>
            </p>

            <h2 className="font-serif text-3xl font-normal tracking-tight text-zinc-50 sm:text-4xl">
              Professional Photography Gallery
            </h2>

            <p className="max-w-xl text-sm leading-relaxed text-zinc-500">
              A curated collection of fashion, beauty, editorial and
              creative portrait photography.
            </p>
          </div>

          {/* Category Filters */}
          <div
            role="group"
            aria-label="Filter photography by category"
            className="flex flex-wrap items-center gap-1 self-start rounded-lg border border-zinc-800/80 bg-[#111114] p-1 md:self-auto"
          >
            {CATEGORIES.map((category) => {
              const active = activeCategory === category;

              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => onCategoryChange(category)}
                  aria-pressed={active}
                  className={`min-h-[38px] rounded-md px-3.5 py-1.5 text-xs font-medium whitespace-nowrap transition-all duration-200 ${
                    active
                      ? 'bg-[#E11D48] text-white'
                      : 'text-zinc-300 hover:bg-zinc-800/70 hover:text-white'
                  }`}
                >
                  {category === 'All' ? 'All Works' : category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Empty State */}
        {filteredPhotos.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-zinc-800/80 bg-[#111114] p-12 text-center">
            <p className="font-serif text-2xl text-zinc-200">
              No photographs in this category
            </p>

            <button
              type="button"
              onClick={() => onCategoryChange('All')}
              className="mt-4 rounded-lg bg-[#E11D48] px-5 py-3 text-xs font-medium text-white transition-colors hover:bg-[#BE123C]"
            >
              Show All Works
            </button>
          </div>
        ) : (

          /* Portrait Photography Grid */
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">

            {filteredPhotos.map((photo) => (
              <button
                key={photo.id}
                type="button"
                onClick={() => onSelectPhoto(photo)}
                aria-label={`View ${photo.title}`}
                className="group relative overflow-hidden rounded-xl border border-zinc-800/80 bg-[#111114] text-left transition-all duration-300 hover:border-zinc-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E11D48]"
              >

                {/* Portrait Image */}
                {!imageErrors[photo.id] ? (
                  <img
                    src={photo.imageSrc}
                    alt={`${photo.title} — ${photo.client}`}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setImageErrors((prev) => ({
                        ...prev,
                        [photo.id]: true,
                      }))
                    }
                    className={`aspect-[4/5] w-full object-cover ${
                      photo.objectPosition || 'object-top'
                    } transition-transform duration-700 ease-out group-hover:scale-105`}
                  />
                ) : (
                  <div className="flex aspect-[4/5] flex-col items-center justify-center bg-gradient-to-br from-zinc-900 via-[#151519] to-black">
                    <span className="font-serif text-xl text-white">
                      {photo.title}
                    </span>

                    <span className="mt-2 text-xs text-zinc-400">
                      {photo.client}
                    </span>
                  </div>
                )}

                {/* Image Overlay */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/15 to-transparent opacity-90 transition-opacity duration-300 group-hover:opacity-100"
                />

                {/* Image Details */}
                <div className="absolute bottom-0 left-0 right-0 flex items-end justify-between gap-3 p-5 sm:p-6">

                  <div className="min-w-0 space-y-1">

                    <p className="text-xs text-zinc-300">
                      {photo.category}
                      <span className="mx-2 text-zinc-500">·</span>
                      {photo.location}
                      <span className="mx-2 text-zinc-500">·</span>
                      {photo.year}
                    </p>

                    <h3 className="truncate font-serif text-2xl font-normal text-white">
                      {photo.title}
                    </h3>

                    <p className="truncate text-xs text-zinc-400">
                      {photo.client} — Ph. {photo.photographer}
                    </p>

                  </div>

                  {/* View Icon */}
                  <span
                    aria-hidden="true"
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/30 bg-black/40 text-white transition-all duration-300 group-hover:border-[#E11D48] group-hover:bg-[#E11D48]"
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </span>

                </div>
              </button>
            ))}

          </div>
        )}

      </div>
    </section>
  );
}
