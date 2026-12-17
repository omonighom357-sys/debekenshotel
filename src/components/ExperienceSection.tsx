import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { ArrowRight, Wifi, Car, Clock } from 'lucide-react';
import { EXPERIENCE_PILLARS, HOTEL_BRAND } from '@/src/data/hotelData';

interface ExperienceSectionProps {
  onBookNow: () => void;
}

export function ExperienceSection({ onBookNow }: ExperienceSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const secondaryPhotoY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [12, -12]
  );

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative overflow-hidden border-y border-[#D8C7AB]/65 bg-[#E9DFC9]/35 py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Layered Architectural Photography */}
          <div className="relative lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
              className="relative pb-10 sm:pr-12 sm:pb-16"
            >
              {/* Primary Hotel Entrance & Courtyard Frame */}
              <div className="overflow-hidden rounded-sm border border-[#D8C7AB]/80 bg-[#FFFFFF] p-2 shadow-[0_8px_30px_rgba(73,48,32,0.05)]">
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src="/images/gallery-entrance.jpg"
                    alt="Main reception entrance and paved courtyard at De Bekens View Hotel"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>

              {/* Offset Secondary Crisp 3:4 Suite Frame */}
              <motion.div
                style={{ y: secondaryPhotoY }}
                className="relative z-10 -mt-16 ml-auto w-[58%] max-w-[230px] overflow-hidden rounded-sm border border-[#D8C7AB] bg-[#FFFFFF] p-2 shadow-[0_12px_36px_rgba(73,48,32,0.09)] sm:absolute sm:right-0 sm:bottom-0 sm:mt-0 sm:w-[44%]"
              >
                <div className="aspect-[3/4] overflow-hidden">
                  <img
                    src="/src/assets/images/room_suite_hd_1797509503325.jpg"
                    alt="De Bekens Suite interior lounge and bedding"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                </div>
              </motion.div>
            </motion.div>

            {/* Quiet Hospitality Standard Statement */}
            <motion.div
              initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: 0.12, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="mt-4 flex items-center gap-4 rounded-sm border border-[#D8C7AB]/80 bg-[#F8F5EF] p-4 sm:p-5"
            >
              <img
                src={HOTEL_BRAND.logoUrl}
                alt="De Bekens View Hotel Seal"
                className="h-12 w-12 shrink-0 object-contain mix-blend-multiply"
              />
              <div>
                <p className="text-[11px] font-medium tracking-[0.2em] text-[#A58A61] uppercase">
                  The De Bekens Standard
                </p>
                <p className="mt-1 font-serif text-lg leading-snug font-normal text-[#493020]">
                  Serene rest, spotless rooms, and attentive round-the-clock care.
                </p>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Editorial Numbered Hospitality Pillars */}
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="flex items-center gap-3">
                <span aria-hidden="true" className="h-px w-8 bg-[#D8C7AB]" />
                <p className="text-[11px] font-medium tracking-[0.24em] text-[#A58A61] uppercase">
                  The Hotel Experience
                </p>
              </div>

              <h2 className="mt-3 font-serif text-3xl font-light tracking-tight text-[#493020] [text-wrap:balance] sm:text-[2.65rem]">
                Warm Hospitality Meets Everyday Serenity
              </h2>

              <p className="mt-4 text-sm leading-relaxed font-light text-[#393530]/90 sm:text-[15px]">
                Designed around quiet comfort and genuine value, every detail at De Bekens View Hotel helps you unwind from the moment you arrive.
              </p>

              {/* Editorial Numbered List */}
              <div className="mt-8 divide-y divide-[#D8C7AB]/70 border-y border-[#D8C7AB]/70">
                {EXPERIENCE_PILLARS.map((pillar, idx) => (
                  <motion.div
                    key={pillar.index}
                    initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 8 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      delay: prefersReducedMotion ? 0 : idx * 0.06,
                      duration: 0.6,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="flex gap-4 py-4 sm:gap-6 sm:py-5"
                  >
                    <span className="font-serif text-xl font-normal text-[#A58A61] tabular-nums">
                      {pillar.index}.
                    </span>
                    <div>
                      <h3 className="font-serif text-xl font-normal text-[#493020]">
                        {pillar.title}
                      </h3>
                      <p className="mt-1 text-[13px] leading-relaxed font-light text-[#393530]/85 sm:text-sm">
                        {pillar.detail}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Essential Amenities & Restrained Action */}
              <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-5 text-xs font-normal text-[#393530] sm:text-[13px]">
                  <span className="inline-flex items-center gap-1.5">
                    <Wifi className="h-3.5 w-3.5 text-[#A58A61]" aria-hidden="true" />
                    Free Wi-Fi
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Car className="h-3.5 w-3.5 text-[#A58A61]" aria-hidden="true" />
                    Ample Parking
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5 text-[#A58A61]" aria-hidden="true" />
                    24/7 Service
                  </span>
                </div>

                <button
                  type="button"
                  onClick={onBookNow}
                  className="group inline-flex min-h-[42px] items-center gap-2 rounded-sm border border-[#493020] bg-[#493020] px-5 py-2 text-[13px] font-medium tracking-[0.04em] text-[#F8F5EF] transition-colors duration-200 hover:bg-[#372317] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#493020]"
                >
                  <span>Reserve a Room</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
