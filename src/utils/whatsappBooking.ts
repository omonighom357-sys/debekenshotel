import { HOTEL_BRAND, ROOM_CATEGORIES } from '@/src/data/hotelData';

export interface BookingFormValues {
  fullName: string;
  phoneNumber: string;
  email: string;
  roomId: string;
  checkInDate: string;
  checkOutDate: string;
  guests: number;
  rooms: number;
  arrivalTime: string;
  specialRequests: string;
}

export interface BookingValidationErrors {
  fullName?: string;
  phoneNumber?: string;
  email?: string;
  roomId?: string;
  checkInDate?: string;
  checkOutDate?: string;
  guests?: string;
  rooms?: string;
}

export function getTodayIsoDate(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function getOffsetIsoDate(daysFromToday: number): string {
  const date = new Date();
  date.setDate(date.getDate() + daysFromToday);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function calculateNights(checkInDate: string, checkOutDate: string): number {
  if (!checkInDate || !checkOutDate) return 0;
  const start = new Date(`${checkInDate}T00:00:00`);
  const end = new Date(`${checkOutDate}T00:00:00`);
  const diffMs = end.getTime() - start.getTime();
  if (Number.isNaN(diffMs) || diffMs <= 0) return 0;
  return Math.round(diffMs / (1000 * 60 * 60 * 24));
}

export function formatNaira(amount: number): string {
  return `₦${amount.toLocaleString('en-NG')}`;
}

export function formatReadableDate(isoDate: string): string {
  if (!isoDate) return 'Not specified';
  const parsed = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return parsed.toLocaleDateString('en-NG', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export function validateBookingForm(values: BookingFormValues): BookingValidationErrors {
  const errors: BookingValidationErrors = {};
  const today = getTodayIsoDate();

  if (!values.fullName.trim() || values.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name.';
  }

  const digitsOnly = values.phoneNumber.replace(/[^\d+]/g, '');
  if (!digitsOnly || digitsOnly.length < 7) {
    errors.phoneNumber = 'Please enter a valid phone number so the hotel can reach you.';
  }

  if (values.email.trim()) {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(values.email.trim())) {
      errors.email = 'Please enter a valid email address or leave this field blank.';
    }
  }

  if (!values.roomId) {
    errors.roomId = 'Please choose a room category.';
  }

  if (!values.checkInDate) {
    errors.checkInDate = 'Please select your check-in date.';
  } else if (values.checkInDate < today) {
    errors.checkInDate = 'Check-in date cannot be in the past.';
  }

  if (!values.checkOutDate) {
    errors.checkOutDate = 'Please select your check-out date.';
  } else if (values.checkInDate && values.checkOutDate <= values.checkInDate) {
    errors.checkOutDate = 'Check-out date must be after your check-in date.';
  }

  if (!values.guests || values.guests < 1 || values.guests > 20) {
    errors.guests = 'Please specify at least 1 guest.';
  }

  if (!values.rooms || values.rooms < 1 || values.rooms > 10) {
    errors.rooms = 'Please specify at least 1 room.';
  }

  return errors;
}

export function buildWhatsAppBookingMessage(values: BookingFormValues): string {
  const selectedRoom = ROOM_CATEGORIES.find((r) => r.id === values.roomId);
  const roomDisplay = selectedRoom
    ? `${selectedRoom.name} (${selectedRoom.formattedRate}/night)`
    : values.roomId;

  const lines = [
    'Hello De Bekens View Hotel,',
    '',
    'I would like to make a room reservation.',
    '',
    `Guest Name: ${values.fullName.trim()}`,
    `Phone Number: ${values.phoneNumber.trim()}`,
    `Email: ${values.email.trim() || 'Not provided'}`,
    `Room Category: ${roomDisplay}`,
    `Check-in Date: ${formatReadableDate(values.checkInDate)}`,
    `Check-out Date: ${formatReadableDate(values.checkOutDate)}`,
    `Number of Guests: ${values.guests}`,
    `Number of Rooms: ${values.rooms}`,
    `Estimated Arrival Time: ${values.arrivalTime.trim() || 'Not specified'}`,
    `Special Requests: ${values.specialRequests.trim() || 'None'}`,
    '',
    'Please confirm the availability of my selected room and assist me with the reservation.',
    '',
    'Thank you.',
  ];

  return lines.join('\n');
}

export function buildWhatsAppBookingUrl(values: BookingFormValues): string {
  const message = buildWhatsAppBookingMessage(values);
  return `${HOTEL_BRAND.whatsappUrl}?text=${encodeURIComponent(message)}`;
}
