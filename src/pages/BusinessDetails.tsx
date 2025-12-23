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
    <div className="min-h-screen">
      {/* Back Button */}
      <div className="container py-6">
        <Button variant="ghost" asChild>
          <Link to="/businesses">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Businesses
          </Link>
        </Button>
      </div>

      <div className="container pb-16">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Header */}
            <div className="flex items-start gap-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-accent text-primary">
                {categoryIconMap[business.category]}
              </div>
              <div>
                <h1 className="font-display text-3xl font-bold text-foreground mb-2">
                  {business.name}
                </h1>
                <div className="flex items-center gap-2 flex-wrap">
                  <Badge variant="secondary">
                    {categoryLabels[business.category]}
                  </Badge>
                  {business.bookingType === 'appointment' && (
                    <Badge variant="outline">Appointments</Badge>
                  )}
                  {business.bookingType === 'ticket' && (
                    <Badge variant="outline">Tickets</Badge>
                  )}
                  {business.bookingType === 'both' && (
                    <>
                      <Badge variant="outline">Appointments</Badge>
                      <Badge variant="outline">Tickets</Badge>
                    </>
                  )}
                </div>
              </div>
            </div>

            {/* About */}
            <Card>
              <CardHeader>
                <CardTitle>About</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{business.description}</p>
              </CardContent>
            </Card>

            {/* Contact Info */}
            <Card>
              <CardHeader>
                <CardTitle>Contact Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-muted-foreground shrink-0 mt-0.5" />
                  <span className="text-foreground">{business.location}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="h-5 w-5 text-muted-foreground" />
                  <a href={`mailto:${business.contactEmail}`} className="text-primary hover:underline">
                    {business.contactEmail}
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="h-5 w-5 text-muted-foreground" />
                  <a href={`tel:${business.contactPhone}`} className="text-primary hover:underline">
                    {business.contactPhone}
                  </a>
                </div>
              </CardContent>
            </Card>

            {/* Working Hours */}
            <Card>
              <CardHeader>
                <CardTitle>Working Hours</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                  {Object.entries(business.workingHours).map(([day, hours]) => (
                    <div key={day} className="p-3 rounded-lg bg-secondary/50">
                      <p className="font-medium text-foreground capitalize mb-1">{day}</p>
                      <p className="text-sm text-muted-foreground">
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
            <Card className="sticky top-24">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="h-5 w-5" />
                  Book Now
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Date Selection */}
                <div>
                  <p className="text-sm font-medium text-foreground mb-3">Select a Date</p>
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
                          className="text-xs"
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
                    <p className="text-sm font-medium text-foreground mb-3">Select a Time</p>
                    {slotsForDate.length > 0 ? (
                      <div className="grid grid-cols-2 gap-2">
                        {slotsForDate.map((slot) => (
                          <Button
                            key={slot.id}
                            variant={selectedSlot === slot.id ? 'default' : 'outline'}
                            size="sm"
                            onClick={() => setSelectedSlot(slot.id)}
                          >
                            {slot.startTime}
                          </Button>
                        ))}
                      </div>
                    ) : (
                      <p className="text-sm text-muted-foreground text-center py-4">
                        No available slots for this date
                      </p>
                    )}
                  </div>
                )}

                {/* Book Button */}
                <Button 
                  className="w-full" 
                  size="lg"
                  disabled={!selectedSlot}
                  onClick={handleBooking}
                >
                  {business.bookingType === 'ticket' ? 'Get Ticket' : 'Book Appointment'}
                </Button>

                <p className="text-xs text-muted-foreground text-center">
                  You'll need to sign in to complete your booking
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
