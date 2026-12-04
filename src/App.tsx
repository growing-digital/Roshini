/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import EditorialMarquee from './components/EditorialMarquee';
import PhotoGallery from './components/PhotoGallery';
import RepresentationSection from './components/RepresentationSection';
import LightboxModal from './components/LightboxModal';
import CompCardModal from './components/CompCardModal';
import { GALLERY_PHOTOS, GalleryCategory, PhotoWork } from './data/portfolioData';

export default function App() {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('All');
  const [lightboxPhoto, setLightboxPhoto] = useState<PhotoWork | null>(null);
  const [isCompCardOpen, setIsCompCardOpen] = useState(false);

  const visibleGalleryPhotos =
    activeCategory === 'All'
      ? GALLERY_PHOTOS
      : GALLERY_PHOTOS.filter((photo) => photo.category === activeCategory);

  const handleInspectPhotoById = (photoId: string) => {
    const match = GALLERY_PHOTOS.find((photo) => photo.id === photoId) ?? GALLERY_PHOTOS[0];
    setActiveCategory('All');
    setLightboxPhoto(match);
  };

  const handleRequestBooking = () => {
    const target = document.getElementById('representation');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#070709] text-zinc-100">
      <Navbar onRequestBooking={handleRequestBooking} />

      <main>
        <HeroSection
          onOpenCompCard={() => setIsCompCardOpen(true)}
          onInspectPhoto={handleInspectPhotoById}
        />

        <EditorialMarquee />

        <PhotoGallery
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          onSelectPhoto={(photo) => setLightboxPhoto(photo)}
        />


        <RepresentationSection onOpenCompCard={() => setIsCompCardOpen(true)} />
      </main>

      <footer className="border-t border-zinc-800/80 bg-[#050507] py-10">
        <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-4 px-6 text-xs text-zinc-400 sm:flex-row sm:items-center lg:px-12">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="font-serif text-base text-zinc-200">Roshini</span>
            <span aria-hidden="true" className="text-zinc-600">
              ·
            </span>
            <span>Tamil Nadu· India </span>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            <a href="#gallery" className="hover:text-zinc-200 transition-colors">
              Gallery
            </a>
           
            <a href="#comp-card" className="hover:text-zinc-200 transition-colors">
              Comp Card
            </a>
          </div>
        </div>
      </footer>

      <LightboxModal
        photos={visibleGalleryPhotos.length > 0 ? visibleGalleryPhotos : GALLERY_PHOTOS}
        activePhoto={lightboxPhoto}
        onClose={() => setLightboxPhoto(null)}
        onNavigate={(photo) => setLightboxPhoto(photo)}
      />

      <CompCardModal
        isOpen={isCompCardOpen}
        onClose={() => setIsCompCardOpen(false)}
      />
    </div>
  );
}
