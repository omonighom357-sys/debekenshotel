import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { ROOM_CATEGORIES } from '@/src/data/hotelData';
import {
  type BookingFormValues,
  getOffsetIsoDate,
  getTodayIsoDate,
} from '@/src/utils/whatsappBooking';
import { CinematicIntro } from '@/src/components/CinematicIntro';
import { Navbar } from '@/src/components/Navbar';
import { HeroSection } from '@/src/components/HeroSection';
import { MarqueeBand } from '@/src/components/MarqueeBand';
import { RoomsSection } from '@/src/components/RoomsSection';
import { ExperienceSection } from '@/src/components/ExperienceSection';
import { GallerySection } from '@/src/components/GallerySection';
import { ContactFooter } from '@/src/components/ContactFooter';
import { BookingModal } from '@/src/components/BookingModal';

const PRIMARY_MARQUEE_PHRASES = [
  'DE BEKENS VIEW HOTEL',
  'COMFORTABLE STAY',
  'AFFORDABLE LUXURY',
  'WARM HOSPITALITY',
  'YOUR COMFORT IS OUR PRIORITY',
];

const SECONDARY_MARQUEE_PHRASES = [
  'FREE WI-FI',
  'AMPLE PARKING',
  '24/7 SERVICE',
  'SERENE ACCOMMODATION',
  'DIRECT WHATSAPP RESERVATIONS',
];

export default function App() {
  const [showIntro, setShowIntro] = useState<boolean>(true);
  const [bookingOpen, setBookingOpen] = useState<boolean>(false);

  const [bookingValues, setBookingValues] = useState<BookingFormValues>(() => ({
    fullName: '',
    phoneNumber: '',
    email: '',
    roomId: ROOM_CATEGORIES[0].id,
    checkInDate: getTodayIsoDate(),
    checkOutDate: getOffsetIsoDate(1),
    guests: 2,
    rooms: 1,
    arrivalTime: '',
    specialRequests: '',
  }));

  const handleOpenBooking = (roomId?: string) => {
    if (roomId) {
      setBookingValues((prev) => ({ ...prev, roomId }));
    }
    setBookingOpen(true);
  };

  const handleQuickBook = (params: {
    checkInDate: string;
    checkOutDate: string;
    guests: number;
  }) => {
    setBookingValues((prev) => ({
      ...prev,
      checkInDate: params.checkInDate,
      checkOutDate: params.checkOutDate,
      guests: params.guests,
    }));
    setBookingOpen(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen overflow-x-clip bg-[#F8F5EF] text-[#393530]">
        <CinematicIntro
          isVisible={showIntro}
          onComplete={() => setShowIntro(false)}
        />

        <Navbar onBookNow={() => handleOpenBooking()} />

        <main>
          <HeroSection onQuickBook={handleQuickBook} />

          <div className="mt-12 sm:mt-16">
            <MarqueeBand
              variant="champagne"
              phrases={PRIMARY_MARQUEE_PHRASES}
            />
          </div>

          <RoomsSection onSelectRoom={(roomId) => handleOpenBooking(roomId)} />

          <ExperienceSection onBookNow={() => handleOpenBooking()} />

          <MarqueeBand
            variant="ivory"
            reverse
            phrases={SECONDARY_MARQUEE_PHRASES}
          />

          <GallerySection />
        </main>

        <ContactFooter onBookNow={() => handleOpenBooking()} />

        <BookingModal
          isOpen={bookingOpen}
          onClose={() => setBookingOpen(false)}
          values={bookingValues}
          onChangeValues={setBookingValues}
        />
      </div>
    </MotionConfig>
  );
}
