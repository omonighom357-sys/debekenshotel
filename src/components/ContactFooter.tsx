import { motion, useReducedMotion } from 'framer-motion';
import { MessageCircle, Calendar, Clock, ArrowUpRight } from 'lucide-react';
import { HOTEL_BRAND } from '@/src/data/hotelData';

interface ContactFooterProps {
  onBookNow: () => void;
}

export function ContactFooter({ onBookNow }: ContactFooterProps) {
  const prefersReducedMotion = useReducedMotion();
  const currentYear = new Date().getFullYear();

  const scrollToSection = (href: string) => {
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Quiet Contact & Direct Enquiries Section */}
      <section
        id="contact"
        className="relative border-t border-[#D8C7AB]/70 bg-[#F8F5EF] py-20 sm:py-28"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <motion.div
            initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden rounded-sm border border-[#D8C7AB] bg-[#FFFFFF] shadow-[0_8px_32px_rgba(73,48,32,0.04)]"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Left Narrative Column */}
              <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-7 lg:p-12">
                <div>
                  <div className="flex items-center gap-3">
                    <span aria-hidden="true" className="h-px w-8 bg-[#D8C7AB]" />
                    <p className="text-[11px] font-medium tracking-[0.24em] text-[#A58A61] uppercase">
                      Reservations &amp; Enquiries
                    </p>
                  </div>

                  <h2 className="mt-3 font-serif text-3xl font-light tracking-tight text-[#493020] [text-wrap:balance] sm:text-[2.65rem]">
                    Plan Your Stay With Us
                  </h2>

                  <p className="mt-4 max-w-lg text-sm leading-relaxed font-light text-[#393530]/85 sm:text-[15px]">
                    Have a question about room availability, group stays, or arrival times? Connect directly with our front desk team on WhatsApp for prompt, personal assistance.
                  </p>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={onBookNow}
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-sm bg-[#493020] px-5 py-2.5 text-[13px] font-medium tracking-[0.04em] text-[#F8F5EF] transition-colors hover:bg-[#372317] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#493020]"
                  >
                    <Calendar className="h-3.5 w-3.5 text-[#E9DFC9]" />
                    <span>Complete Booking Form</span>
                  </button>

                  <a
                    href={HOTEL_BRAND.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-sm border border-[#493020]/35 bg-transparent px-5 py-2.5 text-[13px] font-medium tracking-[0.04em] text-[#493020] transition-colors hover:border-[#493020] hover:bg-[#F8F5EF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#493020]"
                  >
                    <MessageCircle className="h-3.5 w-3.5 text-[#A58A61]" />
                    <span>Chat on WhatsApp</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>

              {/* Right Direct Desk Panel */}
              <div className="flex flex-col justify-between border-t border-[#D8C7AB]/70 bg-[#F8F5EF]/60 p-7 sm:p-10 lg:col-span-5 lg:border-t-0 lg:border-l lg:p-12">
                <div className="flex items-center gap-3.5">
                  <img
                    src={HOTEL_BRAND.logoUrl}
                    alt={HOTEL_BRAND.name}
                    className="h-12 w-12 shrink-0 object-contain mix-blend-multiply"
                  />
                  <div>
                    <h3 className="font-serif text-xl font-normal text-[#493020]">
                      {HOTEL_BRAND.name}
                    </h3>
                    <p className="text-xs italic text-[#393530]/75">
                      {HOTEL_BRAND.tagline}
                    </p>
                  </div>
                </div>

                <div className="my-7 space-y-5 border-y border-[#D8C7AB]/70 py-6">
                  <div>
                    <p className="text-[11px] font-medium tracking-[0.16em] text-[#A58A61] uppercase">
                      Official Booking WhatsApp
                    </p>
                    <a
                      href={HOTEL_BRAND.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-flex items-center gap-2 font-serif text-2xl font-normal text-[#493020] tabular-nums transition-colors hover:text-[#A58A61] sm:text-3xl"
                    >
                      <MessageCircle className="h-4 w-4 text-[#A58A61]" />
                      <span>{HOTEL_BRAND.whatsappDisplay}</span>
                    </a>
                  </div>

                  <div className="flex items-start gap-2.5 text-sm text-[#393530]">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#A58A61]" aria-hidden="true" />
                    <div>
                      <p className="font-medium text-[#493020]">24/7 Reception &amp; Support</p>
                      <p className="text-xs font-light text-[#393530]/80">
                        Direct room reservation enquiries and arrival assistance.
                      </p>
                    </div>
                  </div>
                </div>

                <p className="text-xs leading-relaxed font-light text-[#393530]/75">
                  All room bookings are verified and confirmed directly by our hotel desk via WhatsApp.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Airy Warm Champagne Footer */}
      <footer className="border-t border-[#D8C7AB] bg-[#E9DFC9]/55 text-[#393530]">
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-16">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-start">
            {/* Brand Column */}
            <div className="md:col-span-5">
              <div className="flex items-center gap-3">
                <img
                  src={HOTEL_BRAND.logoUrl}
                  alt={HOTEL_BRAND.name}
                  className="h-11 w-11 shrink-0 object-contain mix-blend-multiply"
                />
                <div>
                  <p className="font-serif text-xl font-normal tracking-wide text-[#493020]">
                    {HOTEL_BRAND.name}
                  </p>
                  <p className="font-serif text-sm italic text-[#A58A61]">
                    {HOTEL_BRAND.tagline}
                  </p>
                </div>
              </div>
              <p className="mt-4 max-w-sm text-xs leading-relaxed font-light text-[#393530]/85">
                Experience warm hospitality, serene comfort and modern convenience with Free Wi-Fi, Ample Parking, and 24/7 Service.
              </p>
            </div>

            {/* Quick Navigation */}
            <div className="md:col-span-3">
              <p className="text-[11px] font-medium tracking-[0.22em] text-[#A58A61] uppercase">
                Navigation
              </p>
              <ul className="mt-4 space-y-2.5 text-[13px] font-normal text-[#393530]">
                {[
                  { label: 'Home', href: '#home' },
                  { label: 'Rooms & Rates', href: '#rooms' },
                  { label: 'Hotel Experience', href: '#experience' },
                  { label: 'Gallery', href: '#gallery' },
                  { label: 'Contact', href: '#contact' },
                ].map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollToSection(link.href);
                      }}
                      className="transition-colors hover:text-[#493020]"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* WhatsApp Booking Contact */}
            <div className="md:col-span-4">
              <p className="text-[11px] font-medium tracking-[0.22em] text-[#A58A61] uppercase">
                WhatsApp Reservations
              </p>
              <div className="mt-4 space-y-3">
                <a
                  href={HOTEL_BRAND.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-serif text-2xl font-normal text-[#493020] tabular-nums transition-colors hover:text-[#A58A61]"
                >
                  <MessageCircle className="h-4 w-4 text-[#A58A61]" />
                  <span>{HOTEL_BRAND.whatsappDisplay}</span>
                </a>
                <p className="text-xs font-light text-[#393530]/80">
                  Available 24/7 for room enquiries and reservation assistance.
                </p>
                <button
                  type="button"
                  onClick={onBookNow}
                  className="inline-flex min-h-[38px] items-center rounded-sm border border-[#493020]/40 px-4 py-1.5 text-xs font-medium tracking-[0.06em] text-[#493020] transition-colors hover:border-[#493020] hover:bg-[#493020] hover:text-[#F8F5EF]"
                >
                  Book a Room
                </button>
              </div>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-[#D8C7AB] pt-6 text-xs font-light text-[#393530]/75 sm:flex-row">
            <p>© {currentYear} De Bekens View Hotel. All rights reserved.</p>
            <p>Comfortable Stay, Affordable Luxury.</p>
          </div>
        </div>
      </footer>
    </>
  );
}
