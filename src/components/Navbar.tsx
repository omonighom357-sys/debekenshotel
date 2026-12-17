import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { HOTEL_BRAND } from '@/src/data/hotelData';

interface NavbarProps {
  onBookNow: () => void;
}

const NAV_LINKS = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'rooms', label: 'Rooms', href: '#rooms' },
  { id: 'gallery', label: 'Gallery', href: '#gallery' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export function Navbar({ onBookNow }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>('home');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);

      const offsets = NAV_LINKS.map((link) => {
        const el = document.getElementById(link.id);
        if (!el) return { id: link.id, top: Infinity };
        return { id: link.id, top: Math.abs(el.getBoundingClientRect().top - 120) };
      });
      offsets.sort((a, b) => a.top - b.top);
      if (offsets[0] && offsets[0].top !== Infinity) {
        setActiveId(offsets[0].id);
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (href: string, id: string) => {
    setActiveId(id);
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'border-b border-[#D8C7AB]/70 bg-[#F8F5EF]/95 py-2.5 backdrop-blur-md'
          : 'border-b border-transparent bg-[#F8F5EF]/82 py-3 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 sm:gap-8 sm:px-8">
        {/* Zone 1: Original-proportioned Logo + Refined Brand Wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('#home', 'home');
          }}
          className="flex shrink-0 items-center gap-2.5 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#493020]"
        >
          <img
            src={HOTEL_BRAND.logoUrl}
            alt="De Bekens View Hotel Crest"
            className="h-8 w-8 shrink-0 object-contain mix-blend-multiply sm:h-9 sm:w-9"
          />
          <span className="font-serif text-lg font-normal tracking-[0.03em] text-[#493020] sm:text-[19px]">
            De Bekens View Hotel
          </span>
        </a>

        {/* Zone 2: Refined Minimalist Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-9 md:flex"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href, link.id);
                }}
                className={`group relative shrink-0 whitespace-nowrap py-1 text-[13px] font-normal tracking-[0.06em] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#493020] ${
                  isActive
                    ? 'font-medium text-[#493020]'
                    : 'text-[#393530]/80 hover:text-[#493020]'
                }`}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={`absolute right-0 bottom-0 left-0 h-px bg-[#A58A61] transition-transform duration-200 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Understated Book Now CTA + Compact Mobile Toggle */}
        <div className="flex shrink-0 items-center gap-2.5">
          <button
            type="button"
            onClick={onBookNow}
            className="inline-flex min-h-[38px] shrink-0 items-center justify-center whitespace-nowrap rounded-sm border border-[#493020] bg-[#493020] px-4 py-1.5 text-xs font-medium tracking-[0.1em] text-[#F8F5EF] transition-colors duration-200 hover:bg-[#372317] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#493020]"
          >
            Book Now
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-sm border border-[#D8C7AB] bg-[#F8F5EF] text-[#493020] transition-colors hover:border-[#A58A61] md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Compact Editorial Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="mx-4 mt-2 overflow-hidden rounded-sm border border-[#D8C7AB] bg-[#F8F5EF] p-4 shadow-lg md:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-[#D8C7AB]/50">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.href, link.id);
                  }}
                  className={`flex min-h-[44px] items-center justify-between py-2 text-sm tracking-wide transition-colors ${
                    activeId === link.id
                      ? 'font-medium text-[#493020]'
                      : 'text-[#393530] hover:text-[#493020]'
                  }`}
                >
                  <span>{link.label}</span>
                  <span
                    aria-hidden="true"
                    className={`h-1.5 w-1.5 rounded-full ${
                      activeId === link.id ? 'bg-[#A58A61]' : 'bg-transparent'
                    }`}
                  />
                </a>
              ))}
            </nav>

            <div className="mt-3 border-t border-[#D8C7AB]/70 pt-3">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onBookNow();
                }}
                className="flex min-h-[42px] w-full items-center justify-center rounded-sm bg-[#493020] px-4 py-2 text-xs font-medium tracking-[0.12em] text-[#F8F5EF] uppercase transition-colors hover:bg-[#372317]"
              >
                Reserve Your Stay
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
