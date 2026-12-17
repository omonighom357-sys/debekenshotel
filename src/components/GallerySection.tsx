import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Expand, X, ChevronLeft, ChevronRight } from 'lucide-react';
import {
  GALLERY_CATEGORIES,
  GALLERY_ITEMS,
  type GalleryCategory,
} from '@/src/data/hotelData';

export function GallerySection() {
  const prefersReducedMotion = useReducedMotion();
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems =
    activeCategory === 'all'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  useEffect(() => {
    if (lightboxIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLightboxIndex(null);
      } else if (event.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length
        );
      } else if (event.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, filteredItems.length]);

  const activePhoto =
    lightboxIndex !== null && filteredItems[lightboxIndex]
      ? filteredItems[lightboxIndex]
      : null;

  return (
    <section
      id="gallery"
      className="relative bg-[#F8F5EF] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Heading + Filter Row */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <motion.div
            initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-xl"
          >
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="h-px w-8 bg-[#D8C7AB]" />
              <p className="text-[11px] font-medium tracking-[0.26em] text-[#A58A61] uppercase">
                Visual Gallery
              </p>
            </div>

            <h2 className="mt-3 font-serif text-3xl font-light tracking-tight text-[#493020] [text-wrap:balance] sm:text-[2.75rem]">
              Inside De Bekens View Hotel
            </h2>

            <p className="mt-3.5 text-sm leading-relaxed font-light text-[#393530]/85 sm:text-[15px]">
              Explore authentic views of our exterior architecture, guest rooms, suite lounge, and courtyard grounds. Select any frame to inspect in full detail.
            </p>
          </motion.div>

          {/* Subtle Editorial Filter Tabs */}
          <div
            role="tablist"
            aria-label="Gallery categories"
            className="flex flex-wrap items-center gap-1 rounded-sm border border-[#D8C7AB]/80 bg-[#FFFFFF] p-1"
          >
            {GALLERY_CATEGORIES.map((category) => {
              const isSelected = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => {
                    setActiveCategory(category.id);
                    setLightboxIndex(null);
                  }}
                  className={`min-h-[38px] rounded-sm px-3.5 py-1.5 text-xs font-medium tracking-wide whitespace-nowrap transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#493020] ${
                    isSelected
                      ? 'bg-[#493020] text-[#F8F5EF]'
                      : 'text-[#393530]/80 hover:bg-[#F8F5EF] hover:text-[#493020]'
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Clean Unobstructed Editorial Grid */}
        <motion.div
          layout={!prefersReducedMotion}
          className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8"
        >
          {filteredItems.map((item, idx) => {
            const isFeatureTile = activeCategory === 'all' && idx === 0;
            const isRoomPortrait =
              item.category === 'rooms' || item.id === 'suite-living' || item.id === 'standard-comfort-photo';

            return (
              <motion.button
                key={item.id}
                type="button"
                layout={!prefersReducedMotion}
                initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{
                  delay: prefersReducedMotion ? 0 : Math.min(idx * 0.04, 0.2),
                  duration: 0.65,
                  ease: [0.16, 1, 0.3, 1],
                }}
                onClick={() => setLightboxIndex(idx)}
                aria-label={`View ${item.title} in fullscreen`}
                className={`group flex flex-col overflow-hidden rounded-sm border border-[#D8C7AB]/75 bg-[#FFFFFF] text-left shadow-[0_4px_20px_rgba(73,48,32,0.03)] transition-shadow duration-300 hover:shadow-[0_12px_30px_rgba(73,48,32,0.07)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#493020] ${
                  isFeatureTile ? 'sm:col-span-2 lg:col-span-2' : ''
                }`}
              >
                {/* Unobstructed Crisp Photograph — Zero Darkening Overlays */}
                <div
                  className={`relative w-full overflow-hidden bg-[#E9DFC9]/30 ${
                    isFeatureTile
                      ? 'aspect-[16/10]'
                      : isRoomPortrait
                        ? 'aspect-[3/4]'
                        : 'aspect-[4/3]'
                  }`}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                  />

                  <span
                    aria-hidden="true"
                    className="absolute top-3 right-3 inline-flex h-8 w-8 items-center justify-center rounded-sm border border-[#F8F5EF]/60 bg-[#493020]/65 text-[#F8F5EF] opacity-0 backdrop-blur-[2px] transition-opacity duration-200 group-hover:opacity-100"
                  >
                    <Expand className="h-3.5 w-3.5" />
                  </span>
                </div>

                {/* Clean Editorial Caption Below Photo */}
                <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
                  <div>
                    <p className="text-[10px] font-medium tracking-[0.2em] text-[#A58A61] uppercase">
                      {item.categoryLabel}
                    </p>
                    <h3 className="mt-1 font-serif text-xl font-normal text-[#493020]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed font-light text-[#393530]/80">
                      {item.caption}
                    </p>
                  </div>
                </div>
              </motion.button>
            );
          })}
        </motion.div>
      </div>

      {/* Fullscreen Lightbox Modal */}
      <AnimatePresence>
        {activePhoto && lightboxIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#231710]/90 p-4 backdrop-blur-sm sm:p-8"
            onClick={() => setLightboxIndex(null)}
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close gallery lightbox"
              className="absolute top-4 right-4 z-20 inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-sm border border-[#D8C7AB]/40 bg-[#231710]/80 text-[#F8F5EF] transition-colors hover:border-[#F8F5EF] hover:bg-[#493020] sm:top-6 sm:right-6"
            >
              <X className="h-5 w-5" />
            </button>

            {filteredItems.length > 1 && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIndex(
                    (lightboxIndex - 1 + filteredItems.length) %
                      filteredItems.length
                  );
                }}
                aria-label="Previous photograph"
                className="absolute left-3 z-20 inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-sm border border-[#D8C7AB]/40 bg-[#231710]/80 text-[#F8F5EF] transition-colors hover:border-[#F8F5EF] hover:bg-[#493020] sm:left-6"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
            )}

            {filteredItems.length > 1 && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIndex((lightboxIndex + 1) % filteredItems.length);
                }}
                aria-label="Next photograph"
                className="absolute right-3 z-20 inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-sm border border-[#D8C7AB]/40 bg-[#231710]/80 text-[#F8F5EF] transition-colors hover:border-[#F8F5EF] hover:bg-[#493020] sm:right-6"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            )}

            <motion.div
              key={activePhoto.id}
              initial={{ opacity: 0, scale: prefersReducedMotion ? 1 : 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: prefersReducedMotion ? 1 : 0.97 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[88vh] w-full max-w-5xl flex-col overflow-hidden rounded-sm border border-[#D8C7AB]/40 bg-[#F8F5EF] shadow-2xl"
            >
              <div className="flex max-h-[72vh] items-center justify-center overflow-hidden bg-[#1D130D]">
                <img
                  src={activePhoto.image}
                  alt={activePhoto.title}
                  referrerPolicy="no-referrer"
                  className="max-h-[72vh] w-auto max-w-full object-contain"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#D8C7AB] bg-[#F8F5EF] px-5 py-4">
                <div>
                  <p className="text-[11px] font-medium tracking-[0.2em] text-[#A58A61] uppercase">
                    {activePhoto.categoryLabel}
                  </p>
                  <h3 className="mt-0.5 font-serif text-xl font-normal text-[#493020] sm:text-2xl">
                    {activePhoto.title}
                  </h3>
                  <p className="mt-0.5 text-xs font-light text-[#393530] sm:text-sm">
                    {activePhoto.caption}
                  </p>
                </div>

                <span className="text-xs font-medium tracking-widest text-[#493020] tabular-nums">
                  {lightboxIndex + 1} / {filteredItems.length}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
