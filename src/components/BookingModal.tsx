import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  X,
  MessageCircle,
  ArrowLeft,
  ArrowRight,
  Check,
  Copy,
  AlertCircle,
  BedDouble,
} from 'lucide-react';
import { HOTEL_BRAND, ROOM_CATEGORIES } from '@/src/data/hotelData';
import {
  type BookingFormValues,
  type BookingValidationErrors,
  buildWhatsAppBookingMessage,
  buildWhatsAppBookingUrl,
  calculateNights,
  formatNaira,
  formatReadableDate,
  getTodayIsoDate,
  validateBookingForm,
} from '@/src/utils/whatsappBooking';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  values: BookingFormValues;
  onChangeValues: (next: BookingFormValues) => void;
}

export function BookingModal({
  isOpen,
  onClose,
  values,
  onChangeValues,
}: BookingModalProps) {
  const prefersReducedMotion = useReducedMotion();
  const [step, setStep] = useState<'form' | 'summary'>('form');
  const [errors, setErrors] = useState<BookingValidationErrors>({});
  const [copied, setCopied] = useState(false);

  const today = getTodayIsoDate();
  const selectedRoom =
    ROOM_CATEGORIES.find((room) => room.id === values.roomId) ||
    ROOM_CATEGORIES[0];
  const nights = calculateNights(values.checkInDate, values.checkOutDate);
  const estimatedTotal = nights * selectedRoom.rate * values.rooms;

  useEffect(() => {
    if (!isOpen) return;
    setStep('form');
    setErrors({});
    setCopied(false);
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const updateField = <K extends keyof BookingFormValues>(
    field: K,
    value: BookingFormValues[K]
  ) => {
    const nextValues = { ...values, [field]: value };

    if (
      field === 'checkInDate' &&
      typeof value === 'string' &&
      nextValues.checkOutDate <= value
    ) {
      const nextDay = new Date(`${value}T00:00:00`);
      if (!Number.isNaN(nextDay.getTime())) {
        nextDay.setDate(nextDay.getDate() + 1);
        const y = nextDay.getFullYear();
        const m = String(nextDay.getMonth() + 1).padStart(2, '0');
        const d = String(nextDay.getDate()).padStart(2, '0');
        nextValues.checkOutDate = `${y}-${m}-${d}`;
      }
    }

    onChangeValues(nextValues);

    if (field in errors) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleReviewSummary = (event: React.FormEvent) => {
    event.preventDefault();
    const validationErrors = validateBookingForm(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length === 0) {
      setStep('summary');
    }
  };

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(buildWhatsAppBookingMessage(values));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const whatsappUrl = buildWhatsAppBookingUrl(values);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="booking-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-50 flex items-end justify-center bg-[#231710]/65 p-0 backdrop-blur-[2px] sm:items-center sm:p-6"
          onClick={onClose}
        >
          <motion.div
            initial={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 16 }
            }
            animate={{ opacity: 1, y: 0 }}
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 12 }
            }
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[94vh] w-full max-w-2xl flex-col overflow-hidden rounded-t-md border border-[#D8C7AB] bg-[#F8F5EF] shadow-2xl sm:rounded-sm"
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between gap-4 border-b border-[#D8C7AB] bg-[#FFFFFF] px-5 py-4 sm:px-7">
              <div>
                <p className="text-[11px] font-medium tracking-[0.2em] text-[#A58A61] uppercase">
                  {step === 'form' ? 'Step 1 of 2 · Reservation Request' : 'Step 2 of 2 · Booking Summary'}
                </p>
                <h2
                  id="booking-modal-title"
                  className="font-serif text-2xl font-normal text-[#493020] sm:text-3xl"
                >
                  {step === 'form' ? 'Reserve Your Stay' : 'Review & Send via WhatsApp'}
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close booking modal"
                className="inline-flex min-h-[42px] min-w-[42px] items-center justify-center rounded-sm border border-[#D8C7AB] bg-[#F8F5EF] text-[#493020] transition-colors hover:border-[#493020]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto px-5 py-5 sm:px-7 sm:py-6">
              {/* Selected Room Highlight Strip */}
              <div className="mb-6 flex items-center gap-4 rounded-sm border border-[#D8C7AB]/80 bg-[#FFFFFF] p-3.5">
                <img
                  src={selectedRoom.image}
                  alt={selectedRoom.name}
                  className="h-20 w-15 shrink-0 rounded-sm object-cover"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5 text-xs text-[#A58A61]">
                    <BedDouble className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{selectedRoom.bedType}</span>
                  </div>
                  <p className="truncate font-serif text-xl font-normal text-[#493020]">
                    {selectedRoom.name}
                  </p>
                  <p className="text-xs text-[#393530] tabular-nums">
                    {selectedRoom.formattedRate} / night
                    {nights > 0 && (
                      <>
                        {' · '}
                        <span className="font-medium text-[#493020]">
                          {nights} {nights === 1 ? 'night' : 'nights'} ({formatNaira(estimatedTotal)} est.)
                        </span>
                      </>
                    )}
                  </p>
                </div>
              </div>

              {step === 'form' ? (
                <form onSubmit={handleReviewSummary} noValidate className="space-y-6">
                  {/* Guest Information */}
                  <div>
                    <h3 className="border-b border-[#D8C7AB]/70 pb-2 font-serif text-xl font-normal text-[#493020]">
                      Guest Information
                    </h3>

                    <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <label className="block sm:col-span-2">
                        <span className="mb-1.5 block text-[11px] font-medium tracking-[0.14em] text-[#393530] uppercase">
                          Full Name <span className="text-[#8E352E]">*</span>
                        </span>
                        <input
                          type="text"
                          required
                          placeholder="Enter your full name"
                          value={values.fullName}
                          onChange={(e) => updateField('fullName', e.target.value)}
                          className={`min-h-[42px] w-full rounded-sm border bg-[#FFFFFF] px-3.5 py-2 text-sm text-[#493020] placeholder:text-[#393530]/45 focus:outline-none ${
                            errors.fullName
                              ? 'border-[#8E352E] focus:border-[#8E352E]'
                              : 'border-[#D8C7AB] focus:border-[#493020]'
                          }`}
                        />
                        {errors.fullName && (
                          <span className="mt-1 flex items-center gap-1 text-xs text-[#8E352E]">
                            <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                            {errors.fullName}
                          </span>
                        )}
                      </label>

                      <label className="block">
                        <span className="mb-1.5 block text-[11px] font-medium tracking-[0.14em] text-[#393530] uppercase">
                          Phone Number <span className="text-[#8E352E]">*</span>
                        </span>
                        <input
                          type="tel"
                          required
                          placeholder="e.g. 0803 000 0000"
                          value={values.phoneNumber}
                          onChange={(e) => updateField('phoneNumber', e.target.value)}
                          className={`min-h-[42px] w-full rounded-sm border bg-[#FFFFFF] px-3.5 py-2 text-sm text-[#493020] tabular-nums placeholder:text-[#393530]/45 focus:outline-none ${
                            errors.phoneNumber
                              ? 'border-[#8E352E] focus:border-[#8E352E]'
                              : 'border-[#D8C7AB] focus:border-[#493020]'
                          }`}
                        />
                        {errors.phoneNumber && (
                          <span className="mt-1 flex items-center gap-1 text-xs text-[#8E352E]">
                            <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                            {errors.phoneNumber}
                          </span>
                        )}
                      </label>

                      <label className="block">
                        <span className="mb-1.5 block text-[11px] font-medium tracking-[0.14em] text-[#393530] uppercase">
                          Email Address <span className="font-normal text-[#393530]/60">(Optional)</span>
                        </span>
                        <input
                          type="email"
                          placeholder="you@example.com"
                          value={values.email}
                          onChange={(e) => updateField('email', e.target.value)}
                          className={`min-h-[42px] w-full rounded-sm border bg-[#FFFFFF] px-3.5 py-2 text-sm text-[#493020] placeholder:text-[#393530]/45 focus:outline-none ${
                            errors.email
                              ? 'border-[#8E352E] focus:border-[#8E352E]'
                              : 'border-[#D8C7AB] focus:border-[#493020]'
                          }`}
                        />
                        {errors.email && (
                          <span className="mt-1 flex items-center gap-1 text-xs text-[#8E352E]">
                            <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                            {errors.email}
                          </span>
                        )}
                      </label>
                    </div>
                  </div>

                  {/* Reservation Information */}
                  <div>
                    <h3 className="border-b border-[#D8C7AB]/70 pb-2 font-serif text-xl font-normal text-[#493020]">
                      Reservation Details
                    </h3>

                    <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <label className="block sm:col-span-2">
                        <span className="mb-1.5 block text-[11px] font-medium tracking-[0.14em] text-[#393530] uppercase">
                          Room Category <span className="text-[#8E352E]">*</span>
                        </span>
                        <select
                          value={values.roomId}
                          onChange={(e) => updateField('roomId', e.target.value)}
                          className="min-h-[42px] w-full rounded-sm border border-[#D8C7AB] bg-[#FFFFFF] px-3.5 py-2 text-sm text-[#493020] focus:border-[#493020] focus:outline-none"
                        >
                          {ROOM_CATEGORIES.map((room) => (
                            <option key={room.id} value={room.id}>
                              {room.name} — {room.formattedRate} / night
                            </option>
                          ))}
                        </select>
                      </label>

                      <label className="block">
                        <span className="mb-1.5 block text-[11px] font-medium tracking-[0.14em] text-[#393530] uppercase">
                          Check-in Date <span className="text-[#8E352E]">*</span>
                        </span>
                        <input
                          type="date"
                          required
                          min={today}
                          value={values.checkInDate}
                          onChange={(e) => updateField('checkInDate', e.target.value)}
                          className={`min-h-[42px] w-full rounded-sm border bg-[#FFFFFF] px-3.5 py-2 text-sm text-[#493020] tabular-nums focus:outline-none ${
                            errors.checkInDate
                              ? 'border-[#8E352E] focus:border-[#8E352E]'
                              : 'border-[#D8C7AB] focus:border-[#493020]'
                          }`}
                        />
                        {errors.checkInDate && (
                          <span className="mt-1 flex items-center gap-1 text-xs text-[#8E352E]">
                            <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                            {errors.checkInDate}
                          </span>
                        )}
                      </label>

                      <label className="block">
                        <span className="mb-1.5 block text-[11px] font-medium tracking-[0.14em] text-[#393530] uppercase">
                          Check-out Date <span className="text-[#8E352E]">*</span>
                        </span>
                        <input
                          type="date"
                          required
                          min={values.checkInDate || today}
                          value={values.checkOutDate}
                          onChange={(e) => updateField('checkOutDate', e.target.value)}
                          className={`min-h-[42px] w-full rounded-sm border bg-[#FFFFFF] px-3.5 py-2 text-sm text-[#493020] tabular-nums focus:outline-none ${
                            errors.checkOutDate
                              ? 'border-[#8E352E] focus:border-[#8E352E]'
                              : 'border-[#D8C7AB] focus:border-[#493020]'
                          }`}
                        />
                        {errors.checkOutDate && (
                          <span className="mt-1 flex items-center gap-1 text-xs text-[#8E352E]">
                            <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                            {errors.checkOutDate}
                          </span>
                        )}
                      </label>

                      <label className="block">
                        <span className="mb-1.5 block text-[11px] font-medium tracking-[0.14em] text-[#393530] uppercase">
                          Number of Guests <span className="text-[#8E352E]">*</span>
                        </span>
                        <input
                          type="number"
                          min={1}
                          max={20}
                          required
                          value={values.guests}
                          onChange={(e) =>
                            updateField('guests', Math.max(1, Number(e.target.value) || 1))
                          }
                          className="min-h-[42px] w-full rounded-sm border border-[#D8C7AB] bg-[#FFFFFF] px-3.5 py-2 text-sm text-[#493020] tabular-nums focus:border-[#493020] focus:outline-none"
                        />
                      </label>

                      <label className="block">
                        <span className="mb-1.5 block text-[11px] font-medium tracking-[0.14em] text-[#393530] uppercase">
                          Number of Rooms <span className="text-[#8E352E]">*</span>
                        </span>
                        <input
                          type="number"
                          min={1}
                          max={10}
                          required
                          value={values.rooms}
                          onChange={(e) =>
                            updateField('rooms', Math.max(1, Number(e.target.value) || 1))
                          }
                          className="min-h-[42px] w-full rounded-sm border border-[#D8C7AB] bg-[#FFFFFF] px-3.5 py-2 text-sm text-[#493020] tabular-nums focus:border-[#493020] focus:outline-none"
                        />
                      </label>

                      <label className="block sm:col-span-2">
                        <span className="mb-1.5 block text-[11px] font-medium tracking-[0.14em] text-[#393530] uppercase">
                          Estimated Arrival Time <span className="font-normal text-[#393530]/60">(Optional)</span>
                        </span>
                        <input
                          type="text"
                          placeholder="e.g. 2:00 PM"
                          value={values.arrivalTime}
                          onChange={(e) => updateField('arrivalTime', e.target.value)}
                          className="min-h-[42px] w-full rounded-sm border border-[#D8C7AB] bg-[#FFFFFF] px-3.5 py-2 text-sm text-[#493020] placeholder:text-[#393530]/45 focus:border-[#493020] focus:outline-none"
                        />
                      </label>
                    </div>
                  </div>

                  {/* Additional Information */}
                  <div>
                    <label className="block">
                      <span className="mb-1.5 block text-[11px] font-medium tracking-[0.14em] text-[#393530] uppercase">
                        Special Requests or Additional Instructions{' '}
                        <span className="font-normal text-[#393530]/60">(Optional)</span>
                      </span>
                      <textarea
                        rows={3}
                        placeholder="Late check-in preference, extra pillows, ground-floor preference, or questions..."
                        value={values.specialRequests}
                        onChange={(e) => updateField('specialRequests', e.target.value)}
                        className="w-full rounded-sm border border-[#D8C7AB] bg-[#FFFFFF] px-3.5 py-2 text-sm text-[#493020] placeholder:text-[#393530]/45 focus:border-[#493020] focus:outline-none"
                      />
                    </label>
                  </div>

                  {/* Form Submit */}
                  <div className="flex flex-col gap-3 border-t border-[#D8C7AB] pt-5 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-xs text-[#393530]/75">
                      Availability is confirmed directly by our front desk on WhatsApp.
                    </p>
                    <button
                      type="submit"
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-sm bg-[#493020] px-6 py-2.5 text-[13px] font-medium tracking-[0.05em] text-[#F8F5EF] transition-colors hover:bg-[#372317] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#493020]"
                    >
                      <span>Review Booking Summary</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </form>
              ) : (
                <div className="space-y-5">
                  <div className="rounded-sm border border-[#D8C7AB] bg-[#FFFFFF] p-5">
                    <h3 className="border-b border-[#D8C7AB]/70 pb-3 font-serif text-xl font-normal text-[#493020]">
                      Your Reservation Details
                    </h3>

                    <dl className="mt-4 grid grid-cols-1 gap-x-6 gap-y-3 text-sm sm:grid-cols-2">
                      <div>
                        <dt className="text-xs text-[#393530]/65">Guest Name</dt>
                        <dd className="mt-0.5 font-medium text-[#493020]">{values.fullName}</dd>
                      </div>
                      <div>
                        <dt className="text-xs text-[#393530]/65">Phone Number</dt>
                        <dd className="mt-0.5 font-medium text-[#493020] tabular-nums">
                          {values.phoneNumber}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-[#393530]/65">Email</dt>
                        <dd className="mt-0.5 font-medium text-[#493020]">
                          {values.email.trim() || 'Not provided'}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-[#393530]/65">Room Category</dt>
                        <dd className="mt-0.5 font-medium text-[#493020]">
                          {selectedRoom.name} ({selectedRoom.formattedRate}/night)
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-[#393530]/65">Check-in Date</dt>
                        <dd className="mt-0.5 font-medium text-[#493020] tabular-nums">
                          {formatReadableDate(values.checkInDate)}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-[#393530]/65">Check-out Date</dt>
                        <dd className="mt-0.5 font-medium text-[#493020] tabular-nums">
                          {formatReadableDate(values.checkOutDate)}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-[#393530]/65">Guests &amp; Rooms</dt>
                        <dd className="mt-0.5 font-medium text-[#493020] tabular-nums">
                          {values.guests} {values.guests === 1 ? 'Guest' : 'Guests'} ·{' '}
                          {values.rooms} {values.rooms === 1 ? 'Room' : 'Rooms'}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-[#393530]/65">Estimated Arrival</dt>
                        <dd className="mt-0.5 font-medium text-[#493020]">
                          {values.arrivalTime.trim() || 'Not specified'}
                        </dd>
                      </div>
                      {values.specialRequests.trim() && (
                        <div className="sm:col-span-2">
                          <dt className="text-xs text-[#393530]/65">Special Requests</dt>
                          <dd className="mt-0.5 font-medium text-[#493020]">
                            {values.specialRequests}
                          </dd>
                        </div>
                      )}
                    </dl>

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[#D8C7AB]/70 pt-4">
                      <span className="text-xs text-[#393530]">
                        Estimated Accommodation ({nights}{' '}
                        {nights === 1 ? 'night' : 'nights'} × {values.rooms}{' '}
                        {values.rooms === 1 ? 'room' : 'rooms'})
                      </span>
                      <span className="font-serif text-2xl font-normal text-[#493020] tabular-nums">
                        {formatNaira(estimatedTotal)}
                      </span>
                    </div>
                  </div>

                  <div className="rounded-sm border border-[#D8C7AB] bg-[#E9DFC9]/45 p-4 text-xs leading-relaxed text-[#393530]">
                    <p className="font-medium text-[#493020]">
                      Subject to Hotel Confirmation
                    </p>
                    <p className="mt-1">
                      This request is not yet a confirmed reservation. Clicking below opens WhatsApp ({HOTEL_BRAND.whatsappDisplay}) with your booking details pre-filled so our front desk can confirm room availability and assist you directly.
                    </p>
                  </div>

                  <div className="flex flex-col gap-3 pt-1">
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-sm bg-[#2D6240] px-6 py-3 text-center text-[13px] font-medium tracking-[0.1em] text-[#F8F5EF] uppercase transition-colors duration-200 hover:bg-[#224C31] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2D6240]"
                    >
                      <MessageCircle className="h-4 w-4 shrink-0" />
                      <span>CONFIRM &amp; CONTINUE TO WHATSAPP</span>
                    </a>

                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => setStep('form')}
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-sm border border-[#D8C7AB] bg-[#FFFFFF] px-4 py-2 text-xs font-medium text-[#393530] transition-colors hover:border-[#493020] hover:text-[#493020]"
                      >
                        <ArrowLeft className="h-3.5 w-3.5" />
                        <span>Edit Details</span>
                      </button>

                      <button
                        type="button"
                        onClick={handleCopyMessage}
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-sm border border-[#D8C7AB] bg-[#FFFFFF] px-4 py-2 text-xs font-medium text-[#393530] transition-colors hover:border-[#493020] hover:text-[#493020]"
                      >
                        {copied ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-[#2D6240]" />
                            <span>Message Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" />
                            <span>Copy Booking Text</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
