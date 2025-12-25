import { useParams, Link, useNavigate } from 'react-router-dom';
import { mockBusinesses, mockTimeSlots, categoryLabels } from '@/lib/mockData';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  MapPin, 
  Clock, 
  Mail, 
  Phone, 
  ArrowLeft,
  Calendar,
  Ticket,
  Stethoscope,
  Scissors,
  UtensilsCrossed,
  Dumbbell,
  GraduationCap,
  Briefcase,
  Wrench,
  Building2
} from 'lucide-react';
import { BusinessCategory } from '@/types';
import { useState } from 'react';
import { format, addDays } from 'date-fns';
import { useToast } from '@/hooks/use-toast';

const categoryIconMap: Record<BusinessCategory, React.ReactNode> = {
  clinic: <Stethoscope className="h-6 w-6" />,
  salon: <Scissors className="h-6 w-6" />,
  restaurant: <UtensilsCrossed className="h-6 w-6" />,
  gym: <Dumbbell className="h-6 w-6" />,
  tuition: <GraduationCap className="h-6 w-6" />,
  events: <Ticket className="h-6 w-6" />,
  consultant: <Briefcase className="h-6 w-6" />,
  services: <Wrench className="h-6 w-6" />,
  other: <Building2 className="h-6 w-6" />,
};

const dayLabels = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

export default function BusinessDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);

  const business = mockBusinesses.find((b) => b.id === id);

  if (!business) {
    return (
      <div className="container py-20 text-center">
        <h1 className="text-2xl font-bold mb-4">Business not found</h1>
        <Button asChild>
          <Link to="/businesses">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Businesses
          </Link>
        </Button>
      </div>
    );
  }

  // Generate next 7 days for date selection
  const availableDates = Array.from({ length: 7 }, (_, i) => {
    const date = addDays(new Date(), i + 1);
    return {
      date: format(date, 'yyyy-MM-dd'),
      display: format(date, 'EEE, MMM d'),
      dayName: dayLabels[date.getDay()].toLowerCase(),
    };
  });

  // Filter slots for selected date and business
  const slotsForDate = mockTimeSlots.filter(
    (slot) => slot.businessId === business.id && slot.date === selectedDate && slot.isAvailable
  );

  const handleBooking = () => {
    if (!selectedSlot) {
      toast({
        title: "Please select a time slot",
        description: "Choose an available time to continue with your booking.",
        variant: "destructive"
      });
      return;
    }

    // In a real app, this would navigate to a booking confirmation page or trigger a modal
    toast({
      title: "Booking Request Sent!",
      description: "You'll receive a confirmation email shortly. Please sign in to view your bookings.",
    });
    
    navigate('/auth/login');
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Back Button */}
      <div className="container py-6 border-b border-slate-200">
        <Button variant="ghost" className="text-slate-700 hover:text-slate-900 hover:bg-slate-100 font-semibold" asChild>
          <Link to="/businesses">
            <ArrowLeft className="h-5 w-5 mr-2" />
            Back to Services
          </Link>
        </Button>
      </div>

      <div className="container py-12 pb-20">
        <div className="grid lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-10">
            {/* Header */}
            <div className="flex items-start gap-6">
              <div className="flex h-20 w-20 items-center justify-center rounded-xl bg-gradient-to-br from-blue-100 to-cyan-100 text-blue-600 flex-shrink-0">
                {categoryIconMap[business.category]}
              </div>
              <div>
                <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
                  {business.name}
                </h1>
                <div className="flex items-center gap-3 flex-wrap">
                  <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-100 font-semibold">
                    {categoryLabels[business.category]}
                  </Badge>
                  {business.bookingType === 'appointment' && (
                    <Badge className="bg-green-100 text-green-700 hover:bg-green-100 font-semibold">
                      📅 Appointments
                    </Badge>
                  )}
                  {business.bookingType === 'ticket' && (
                    <Badge className="bg-purple-100 text-purple-700 hover:bg-purple-100 font-semibold">
                      🎫 Tickets
                    </Badge>
                  )}
                  {business.bookingType === 'both' && (
                    <>
                      <Badge className="bg-green-100 text-green-700 hover:bg-green-100 font-semibold">
                        📅 Appointments
                      </Badge>
                      <Badge className="bg-purple-100 text-purple-700 hover:bg-purple-100 font-semibold">
                        🎫 Tickets
                      </Badge>
                    </>
                  )}
                </div>
              </div>
            </div>

            {/* About */}
            <Card className="border border-slate-200 bg-slate-50">
              <CardHeader className="border-b border-slate-200">
                <CardTitle className="text-xl text-slate-900">About</CardTitle>
              </CardHeader>
              <CardContent className="pt-6">
                <p className="text-slate-700 text-lg leading-relaxed">{business.description}</p>
              </CardContent>
            </Card>

            {/* Contact Info */}
            <Card className="border border-slate-200">
              <CardHeader className="border-b border-slate-200">
                <CardTitle className="text-xl text-slate-900">Contact Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-5 pt-6">
                <div className="flex items-start gap-4">
                  <MapPin className="h-6 w-6 text-blue-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-slate-900">Location</p>
                    <p className="text-slate-600 mt-1">{business.location}</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Mail className="h-6 w-6 text-blue-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-slate-900">Email</p>
                    <a href={`mailto:${business.contactEmail}`} className="text-blue-600 hover:text-blue-700 font-medium mt-1 block">
                      {business.contactEmail}
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Phone className="h-6 w-6 text-blue-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-slate-900">Phone</p>
                    <a href={`tel:${business.contactPhone}`} className="text-blue-600 hover:text-blue-700 font-medium mt-1 block">
                      {business.contactPhone}
                    </a>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Working Hours */}
            <Card className="border border-slate-200">
              <CardHeader className="border-b border-slate-200">
                <CardTitle className="text-xl text-slate-900">Working Hours</CardTitle>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                  {Object.entries(business.workingHours).map(([day, hours]) => (
                    <div key={day} className="p-4 rounded-lg bg-gradient-to-br from-slate-50 to-slate-100 border border-slate-200 hover:border-blue-300 transition-colors">
                      <p className="font-bold text-slate-900 capitalize mb-2">{day}</p>
                      <p className="text-sm font-medium text-slate-700">
                        {hours.isOpen ? `${hours.openTime} - ${hours.closeTime}` : 'Closed'}
                      </p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Booking Sidebar */}
          <div className="lg:col-span-1">
            <Card className="border-2 border-blue-300 sticky top-24 shadow-xl bg-white">
              <CardHeader className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-t-lg">
                <CardTitle className="flex items-center gap-2 text-xl text-white">
                  <Calendar className="h-6 w-6" />
                  Book Your {business.bookingType === 'ticket' ? 'Ticket' : 'Appointment'}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6 pt-6">
                {/* Date Selection */}
                <div>
                  <label className="text-sm font-bold text-slate-900 mb-3 block">📅 Select a Date</label>
                  <div className="grid grid-cols-2 gap-2">
                    {availableDates.map((d) => {
                      const dayHours = business.workingHours[d.dayName as keyof typeof business.workingHours];
                      const isOpen = dayHours?.isOpen;
                      
                      return (
                        <Button
                          key={d.date}
                          variant={selectedDate === d.date ? 'default' : 'outline'}
                          size="sm"
                          disabled={!isOpen}
                          onClick={() => {
                            setSelectedDate(d.date);
                            setSelectedSlot(null);
                          }}
                          className={`text-xs font-semibold rounded-lg ${
                            selectedDate === d.date
                              ? 'bg-blue-600 hover:bg-blue-700 text-white border-0'
                              : 'border-slate-300 text-slate-700 hover:border-blue-400'
                          }`}
                        >
                          {d.display}
                        </Button>
                      );
                    })}
                  </div>
                </div>

                {/* Time Slot Selection */}
                {selectedDate && (
                  <div>
                    <label className="text-sm font-bold text-slate-900 mb-3 block">🕐 Select a Time</label>
                    {slotsForDate.length > 0 ? (
                      <div className="grid grid-cols-2 gap-2 max-h-80 overflow-y-auto">
                        {slotsForDate.map((slot) => (
                          <Button
                            key={slot.id}
                            variant={selectedSlot === slot.id ? 'default' : 'outline'}
                            size="sm"
                            onClick={() => setSelectedSlot(slot.id)}
                            className={`text-xs font-semibold rounded-lg ${
                              selectedSlot === slot.id
                                ? 'bg-blue-600 hover:bg-blue-700 text-white border-0'
                                : 'border-slate-300 text-slate-700 hover:border-blue-400'
                            }`}
                          >
                            {slot.startTime}
                          </Button>
                        ))}
                      </div>
                    ) : (
                      <p className="text-sm text-slate-600 text-center py-6 bg-slate-50 rounded-lg border border-slate-200">
                        ❌ No available slots for this date. Try another date.
                      </p>
                    )}
                  </div>
                )}

                {/* Summary */}
                {selectedSlot && selectedDate && (
                  <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                    <p className="text-sm font-semibold text-green-900">✓ Booking Summary</p>
                    <p className="text-sm text-green-800 mt-2">
                      Date: <span className="font-bold">{availableDates.find(d => d.date === selectedDate)?.display}</span>
                    </p>
                    <p className="text-sm text-green-800">
                      Time: <span className="font-bold">{slotsForDate.find(s => s.id === selectedSlot)?.startTime}</span>
                    </p>
                  </div>
                )}

                {/* Book Button */}
                <Button 
                  className={`w-full font-bold text-base h-14 rounded-lg ${
                    selectedSlot
                      ? 'bg-blue-600 hover:bg-blue-700 text-white'
                      : 'bg-slate-300 text-slate-500 cursor-not-allowed'
                  }`}
                  disabled={!selectedSlot}
                  onClick={handleBooking}
                >
                  {business.bookingType === 'ticket' ? '🎫 Get Ticket' : '📅 Confirm Booking'}
                </Button>

                <p className="text-xs text-slate-600 text-center font-medium">
                  Sign in required to complete your booking
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
