import { useRef, useState } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { ArrowRight, Calendar, Users, Wifi, Car, Clock } from 'lucide-react';
import { HERO_AMENITIES, HOTEL_BRAND } from '@/src/data/hotelData';
import { getOffsetIsoDate, getTodayIsoDate } from '@/src/utils/whatsappBooking';

interface HeroSectionProps {
  onQuickBook: (params: { checkInDate: string; checkOutDate: string; guests: number }) => void;
}

export function HeroSection({ onQuickBook }: HeroSectionProps) {
  const heroRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const today = getTodayIsoDate();
  const [checkInDate, setCheckInDate] = useState<string>(today);
  const [checkOutDate, setCheckOutDate] = useState<string>(getOffsetIsoDate(1));
  const [guests, setGuests] = useState<number>(2);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  // Gentle, restrained architectural drift (no excessive zoom)
  const imageY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? ['0%', '0%'] : ['0%', '3.5%']
  );

  const handleCheckInChange = (nextCheckIn: string) => {
    setCheckInDate(nextCheckIn);
    if (checkOutDate <= nextCheckIn) {
      const nextDay = new Date(`${nextCheckIn}T00:00:00`);
      nextDay.setDate(nextDay.getDate() + 1);
      const y = nextDay.getFullYear();
      const m = String(nextDay.getMonth() + 1).padStart(2, '0');
      const d = String(nextDay.getDate()).padStart(2, '0');
      setCheckOutDate(`${y}-${m}-${d}`);
    }
  };

  const scrollToSection = (id: string) => {
    const target = document.querySelector(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const amenityIcons = {
    wifi: Wifi,
    parking: Car,
    service: Clock,
  } as const;

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative bg-[#F8F5EF] pt-14 sm:pt-[60px]"
    >
      {/* Campaign Photograph Frame */}
      <div className="relative mx-auto max-w-[1600px] overflow-hidden">
        <div className="relative min-h-[560px] sm:min-h-[640px] lg:min-h-[700px]">
          <motion.div
            style={{ y: imageY }}
            className="absolute inset-0 will-change-transform"
          >
            <img
              src={HOTEL_BRAND.heroExteriorUrl}
              alt="Exterior architecture and courtyard of De Bekens View Hotel"
              className="h-full w-full object-cover object-[center_45%]"
              referrerPolicy="no-referrer"
            />
          </motion.div>

          {/* Subtle localized gradient ONLY behind left & lower typography, preserving sky and architecture clarity */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#231710]/68 via-[#231710]/24 to-transparent"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#231710]/58 via-transparent to-transparent"
          />

          {/* Refined Editorial Composition */}
          <div className="relative z-10 mx-auto flex min-h-[560px] max-w-7xl flex-col justify-between px-5 pt-16 pb-20 sm:min-h-[640px] sm:px-8 sm:pt-24 sm:pb-24 lg:min-h-[700px]">
            <div className="max-w-xl">
              <motion.p
                initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
                className="text-[11px] font-medium tracking-[0.28em] text-[#E9DFC9] uppercase"
              >
                WELCOME TO
              </motion.p>

              <motion.h1
                initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.12, duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
                className="mt-3 font-serif text-[2.35rem] leading-[1.08] font-light tracking-[0.01em] text-[#F8F5EF] [text-wrap:balance] sm:text-5xl lg:text-[3.4rem]"
              >
                De Bekens View Hotel
              </motion.h1>

              <motion.div
                initial={{ scaleX: 0, opacity: 0 }}
                animate={{ scaleX: 1, opacity: 1 }}
                transition={{ delay: 0.24, duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
                className="my-5 h-px w-14 origin-left bg-[#D8C7AB]/80"
              />

              <motion.p
                initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.28, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="font-serif text-xl font-normal italic tracking-wide text-[#F8F5EF]/95 sm:text-2xl"
              >
                Comfortable Stay, Affordable Luxury.
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.36, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="mt-3 max-w-md text-sm leading-relaxed font-light text-[#F8F5EF]/90 sm:text-[15px]"
              >
                Experience warm hospitality, serene comfort and modern convenience.
              </motion.p>

              {/* Restrained Action Buttons */}
              <motion.div
                initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.45, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="mt-8 flex flex-wrap items-center gap-3"
              >
                <button
                  type="button"
                  onClick={() => scrollToSection('#rooms')}
                  className="group inline-flex min-h-[42px] items-center gap-2 rounded-sm bg-[#F8F5EF] px-5 py-2.5 text-[13px] font-medium tracking-[0.06em] text-[#493020] transition-colors duration-200 hover:bg-[#E9DFC9] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F8F5EF]"
                >
                  <span>Explore Rooms</span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#A58A61] transition-transform duration-200 group-hover:translate-x-0.5" />
                </button>

                <button
                  type="button"
                  onClick={() => scrollToSection('#contact')}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-sm border border-[#F8F5EF]/55 bg-[#231710]/25 px-5 py-2.5 text-[13px] font-medium tracking-[0.06em] text-[#F8F5EF] backdrop-blur-[2px] transition-colors duration-200 hover:border-[#E9DFC9] hover:bg-[#231710]/45 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F8F5EF]"
                >
                  <span>Contact Us</span>
                </button>
              </motion.div>
            </div>

            {/* Subtle Floating Amenities Strip (Strictly Free Wi-Fi, Ample Parking, 24/7 Service) */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.55, duration: 0.7 }}
              className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2.5 border-t border-[#F8F5EF]/20 pt-4 sm:justify-end"
            >
              {HERO_AMENITIES.map((amenity, index) => {
                const IconComponent = amenityIcons[amenity.id];
                return (
                  <div key={amenity.id} className="flex items-center gap-2 text-[#F8F5EF]/95">
                    <IconComponent className="h-3.5 w-3.5 text-[#E9DFC9]" aria-hidden="true" />
                    <span className="text-xs font-normal tracking-wide sm:text-[13px]">
                      {amenity.label}
                    </span>
                    {index < HERO_AMENITIES.length - 1 && (
                      <span
                        aria-hidden="true"
                        className="ml-3 hidden h-3 w-px bg-[#F8F5EF]/30 sm:inline-block"
                      />
                    )}
                  </div>
                );
              })}
            </motion.div>
          </div>
        </div>
      </div>

      {/* Restrained Quick Reservation Bar */}
      <div className="relative z-20 mx-auto -mt-10 max-w-5xl px-4 sm:-mt-11 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45, duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-sm border border-[#D8C7AB]/80 bg-[#FFFFFF] p-4 shadow-[0_12px_36px_rgba(73,48,32,0.06)] sm:p-5"
        >
          <div className="grid grid-cols-1 items-end gap-4 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_0.85fr_auto]">
            <label className="block">
              <span className="mb-1.5 flex items-center gap-1.5 text-[11px] font-medium tracking-[0.16em] text-[#393530]/75 uppercase">
                <Calendar className="h-3.5 w-3.5 text-[#A58A61]" />
                Check-in
              </span>
              <input
                type="date"
                min={today}
                value={checkInDate}
                onChange={(e) => handleCheckInChange(e.target.value)}
                className="min-h-[42px] w-full rounded-sm border border-[#D8C7AB] bg-[#F8F5EF] px-3 py-2 text-[13px] font-normal text-[#493020] tabular-nums transition-colors focus:border-[#493020] focus:outline-none"
              />
            </label>

            <label className="block">
              <span className="mb-1.5 flex items-center gap-1.5 text-[11px] font-medium tracking-[0.16em] text-[#393530]/75 uppercase">
                <Calendar className="h-3.5 w-3.5 text-[#A58A61]" />
                Check-out
              </span>
              <input
                type="date"
                min={checkInDate || today}
                value={checkOutDate}
                onChange={(e) => setCheckOutDate(e.target.value)}
                className="min-h-[42px] w-full rounded-sm border border-[#D8C7AB] bg-[#F8F5EF] px-3 py-2 text-[13px] font-normal text-[#493020] tabular-nums transition-colors focus:border-[#493020] focus:outline-none"
              />
            </label>

            <label className="block">
              <span className="mb-1.5 flex items-center gap-1.5 text-[11px] font-medium tracking-[0.16em] text-[#393530]/75 uppercase">
                <Users className="h-3.5 w-3.5 text-[#A58A61]" />
                Guests
              </span>
              <select
                value={guests}
                onChange={(e) => setGuests(Number(e.target.value))}
                className="min-h-[42px] w-full rounded-sm border border-[#D8C7AB] bg-[#F8F5EF] px-3 py-2 text-[13px] font-normal text-[#493020] tabular-nums transition-colors focus:border-[#493020] focus:outline-none"
              >
                {[1, 2, 3, 4, 5, 6].map((count) => (
                  <option key={count} value={count}>
                    {count} {count === 1 ? 'Guest' : 'Guests'}
                  </option>
                ))}
              </select>
            </label>

            <button
              type="button"
              onClick={() => onQuickBook({ checkInDate, checkOutDate, guests })}
              className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-sm bg-[#493020] px-5 py-2 text-[13px] font-medium tracking-[0.06em] whitespace-nowrap text-[#F8F5EF] transition-colors duration-200 hover:bg-[#372317] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#493020] lg:w-auto"
            >
              <span>Book a Room</span>
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
