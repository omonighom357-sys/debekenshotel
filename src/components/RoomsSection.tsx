import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, BedDouble, Tv, Wind, Wifi } from 'lucide-react';
import { ROOM_CATEGORIES, type RoomCategory } from '@/src/data/hotelData';

interface RoomsSectionProps {
  onSelectRoom: (roomId: string) => void;
}

export function RoomsSection({ onSelectRoom }: RoomsSectionProps) {
  const prefersReducedMotion = useReducedMotion();

  const standardRooms = ROOM_CATEGORIES.filter((room) => !room.isSignature);
  const signatureSuite = ROOM_CATEGORIES.find((room) => room.isSignature);

  return (
    <section
      id="rooms"
      className="relative bg-[#F8F5EF] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Editorial Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto max-w-2xl text-center"
        >
          <div className="flex items-center justify-center gap-3">
            <span aria-hidden="true" className="h-px w-8 bg-[#D8C7AB]" />
            <p className="text-[11px] font-medium tracking-[0.26em] text-[#A58A61] uppercase">
              Our Rooms &amp; Rates
            </p>
            <span aria-hidden="true" className="h-px w-8 bg-[#D8C7AB]" />
          </div>

          <h2 className="mt-3 font-serif text-3xl font-light tracking-tight text-[#493020] [text-wrap:balance] sm:text-[2.75rem]">
            Choose Your Comfort
          </h2>

          <p className="mt-4 text-sm leading-relaxed font-light text-[#393530]/85 sm:text-[15px]">
            Clean, spacious and well-equipped rooms designed for a relaxing stay at an affordable price.
          </p>
        </motion.div>

        {/* Accommodation Editorial Grid */}
        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          {standardRooms.map((room, index) => {
            const spanClass =
              index < 3 ? 'lg:col-span-4' : 'lg:col-span-5';

            return (
              <RoomCard
                key={room.id}
                room={room}
                index={index}
                spanClass={spanClass}
                onSelectRoom={onSelectRoom}
                prefersReducedMotion={Boolean(prefersReducedMotion)}
              />
            );
          })}

          {/* Signature De Bekens Suite */}
          {signatureSuite && (
            <motion.article
              initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ delay: 0.12, duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
              className="group flex flex-col overflow-hidden rounded-sm border border-[#D8C7AB] bg-[#FFFFFF] shadow-[0_4px_24px_rgba(73,48,32,0.035)] transition-shadow duration-300 hover:shadow-[0_12px_36px_rgba(73,48,32,0.07)] md:col-span-2 lg:col-span-7 lg:flex-row"
            >
              {/* Crisp 3:4 Photograph — Zero Overlays or Blur */}
              <div className="aspect-[3/4] w-full shrink-0 overflow-hidden bg-[#E9DFC9]/30 lg:w-[48%]">
                <img
                  src={signatureSuite.image}
                  alt={signatureSuite.name}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                />
              </div>

              {/* Quiet Editorial Suite Details */}
              <div className="flex flex-1 flex-col justify-between p-6 sm:p-8 lg:p-9">
                <div>
                  <p className="text-[11px] font-medium tracking-[0.22em] text-[#A58A61] uppercase">
                    Signature Accommodation
                  </p>

                  <h3 className="mt-2 font-serif text-2xl font-normal text-[#493020] sm:text-3xl">
                    {signatureSuite.name}
                  </h3>

                  <p className="mt-3.5 text-[13px] leading-relaxed font-light text-[#393530]/90 sm:text-sm">
                    {signatureSuite.description}
                  </p>

                  {/* Understated Room Features */}
                  <div className="mt-6 grid grid-cols-2 gap-y-2.5 border-t border-[#D8C7AB]/60 pt-5 text-xs text-[#393530]/85">
                    <span className="inline-flex items-center gap-2">
                      <BedDouble className="h-3.5 w-3.5 text-[#A58A61]" aria-hidden="true" />
                      {signatureSuite.highlights[0]}
                    </span>
                    <span className="inline-flex items-center gap-2">
                      <Wind className="h-3.5 w-3.5 text-[#A58A61]" aria-hidden="true" />
                      {signatureSuite.highlights[1]}
                    </span>
                    <span className="inline-flex items-center gap-2">
                      <Tv className="h-3.5 w-3.5 text-[#A58A61]" aria-hidden="true" />
                      {signatureSuite.highlights[2]}
                    </span>
                    <span className="inline-flex items-center gap-2">
                      <Wifi className="h-3.5 w-3.5 text-[#A58A61]" aria-hidden="true" />
                      Free Wi-Fi
                    </span>
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap items-end justify-between gap-4 border-t border-[#D8C7AB]/60 pt-5">
                  <div>
                    <span className="block text-[11px] tracking-[0.14em] text-[#393530]/65 uppercase">
                      Nightly Rate
                    </span>
                    <div className="mt-0.5 flex items-baseline gap-1.5">
                      <span className="font-serif text-3xl font-normal text-[#493020] tabular-nums">
                        {signatureSuite.formattedRate}
                      </span>
                      <span className="text-xs text-[#393530]/70">/ night</span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectRoom(signatureSuite.id)}
                    className="group/btn inline-flex min-h-[42px] items-center gap-2 rounded-sm border border-[#493020] bg-[#493020] px-5 py-2 text-[13px] font-medium tracking-[0.04em] whitespace-nowrap text-[#F8F5EF] transition-colors duration-200 hover:bg-[#372317] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#493020]"
                  >
                    <span>Book This Room</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover/btn:translate-x-0.5" />
                  </button>
                </div>
              </div>
            </motion.article>
          )}
        </div>
      </div>
    </section>
  );
}

interface RoomCardProps {
  room: RoomCategory;
  index: number;
  spanClass: string;
  onSelectRoom: (roomId: string) => void;
  prefersReducedMotion: boolean;
}

function RoomCard({
  room,
  index,
  spanClass,
  onSelectRoom,
  prefersReducedMotion,
}: RoomCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        delay: prefersReducedMotion ? 0 : index * 0.06,
        duration: 0.7,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={`group flex flex-col overflow-hidden rounded-sm border border-[#D8C7AB]/75 bg-[#FFFFFF] shadow-[0_4px_24px_rgba(73,48,32,0.03)] transition-shadow duration-300 hover:shadow-[0_12px_32px_rgba(73,48,32,0.07)] ${spanClass}`}
    >
      {/* Crisp 3:4 Photograph — Pure & Unobstructed */}
      <div className="aspect-[3/4] w-full overflow-hidden bg-[#E9DFC9]/30">
        <img
          src={room.image}
          alt={room.name}
          loading="lazy"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.02]"
        />
      </div>

      {/* Editorial Room Copy */}
      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <h3 className="font-serif text-2xl font-normal text-[#493020]">
            {room.name}
          </h3>

          <p className="mt-2 text-[13px] leading-relaxed font-light text-[#393530]/85">
            {room.description}
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-x-2.5 gap-y-1.5 border-t border-[#D8C7AB]/55 pt-3.5 text-xs text-[#393530]/80">
            <span className="inline-flex items-center gap-1.5">
              <BedDouble className="h-3.5 w-3.5 text-[#A58A61]" aria-hidden="true" />
              {room.bedType}
            </span>
            <span aria-hidden="true" className="text-[#D8C7AB]">·</span>
            <span>{room.highlights[1]}</span>
            <span aria-hidden="true" className="text-[#D8C7AB]">·</span>
            <span>{room.highlights[2]}</span>
          </div>
        </div>

        <div className="mt-6 flex items-end justify-between gap-3 border-t border-[#D8C7AB]/55 pt-4">
          <div>
            <span className="block text-[11px] tracking-[0.12em] text-[#393530]/60 uppercase">
              From
            </span>
            <div className="flex items-baseline gap-1">
              <span className="font-serif text-2xl font-normal text-[#493020] tabular-nums">
                {room.formattedRate}
              </span>
              <span className="text-xs text-[#393530]/70">/ night</span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onSelectRoom(room.id)}
            className="group/btn inline-flex min-h-[40px] items-center gap-1.5 rounded-sm border border-[#493020]/40 bg-transparent px-4 py-2 text-xs font-medium tracking-[0.04em] whitespace-nowrap text-[#493020] transition-colors duration-200 hover:border-[#493020] hover:bg-[#493020] hover:text-[#F8F5EF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#493020]"
          >
            <span>Book This Room</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover/btn:translate-x-0.5" />
          </button>
        </div>
      </div>
    </motion.article>
  );
}
