export type BusinessCategory = 
  | 'clinic'
  | 'salon'
  | 'restaurant'
  | 'gym'
  | 'tuition'
  | 'events'
  | 'consultant'
  | 'services'
  | 'other';

export type BookingType = 'appointment' | 'ticket' | 'both';

export type BookingStatus = 'pending' | 'confirmed' | 'completed' | 'cancelled';

export type UserRole = 'user' | 'business';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  avatar?: string;
  createdAt: Date;
}

export interface Business {
  id: string;
  ownerId: string;
  name: string;
  description: string;
  category: BusinessCategory;
  location: string;
  contactEmail: string;
  contactPhone: string;
  workingHours: WorkingHours;
  logo?: string;
  bookingType: BookingType;
  createdAt: Date;
}

export interface WorkingHours {
  monday: DayHours;
  tuesday: DayHours;
  wednesday: DayHours;
  thursday: DayHours;
  friday: DayHours;
  saturday: DayHours;
  sunday: DayHours;
}

export interface DayHours {
  isOpen: boolean;
  openTime: string;
  closeTime: string;
}

export interface TimeSlot {
  id: string;
  businessId: string;
  date: string;
  startTime: string;
  endTime: string;
  maxBookings: number;
  currentBookings: number;
  isAvailable: boolean;
}

export interface Booking {
  id: string;
  businessId: string;
  businessName: string;
  userId: string;
  userName: string;
  userEmail: string;
  slotId: string;
  date: string;
  time: string;
  type: 'appointment' | 'ticket';
  status: BookingStatus;
  notes?: string;
  createdAt: Date;
}
