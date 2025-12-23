import { useState } from 'react';
import { Link } from 'react-router-dom';
import { mockBookings } from '@/lib/mockData';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Calendar, 
  Clock, 
  MapPin, 
  ArrowLeft,
  CalendarCheck,
  CalendarX,
  CalendarClock
} from 'lucide-react';
import { Booking, BookingStatus } from '@/types';

const statusConfig: Record<BookingStatus, { label: string; variant: 'default' | 'secondary' | 'success' | 'warning' | 'destructive' }> = {
  pending: { label: 'Pending', variant: 'warning' },
  confirmed: { label: 'Confirmed', variant: 'success' },
  completed: { label: 'Completed', variant: 'secondary' },
  cancelled: { label: 'Cancelled', variant: 'destructive' },
};

export default function UserDashboard() {
  const [filter, setFilter] = useState<'all' | 'upcoming' | 'past'>('all');

  // In a real app, this would filter by logged-in user
  const userBookings = mockBookings;

  const filteredBookings = userBookings.filter((booking) => {
    if (filter === 'all') return true;
    const bookingDate = new Date(booking.date);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    if (filter === 'upcoming') return bookingDate >= today;
    return bookingDate < today;
  });

  const stats = {
    total: userBookings.length,
    upcoming: userBookings.filter(b => new Date(b.date) >= new Date()).length,
    confirmed: userBookings.filter(b => b.status === 'confirmed').length,
  };

  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="gradient-hero py-8 border-b border-border">
        <div className="container">
          <Button variant="ghost" asChild className="mb-4">
            <Link to="/businesses">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Browse Businesses
            </Link>
          </Button>
          
          <h1 className="font-display text-3xl font-bold text-foreground mb-2">
            My Bookings
          </h1>
          <p className="text-muted-foreground">
            Manage and view all your appointments and tickets
          </p>
        </div>
      </section>

      <div className="container py-8">
        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          <Card>
            <CardContent className="p-4 flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg bg-accent flex items-center justify-center">
                <Calendar className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{stats.total}</p>
                <p className="text-xs text-muted-foreground">Total Bookings</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg bg-accent flex items-center justify-center">
                <CalendarClock className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{stats.upcoming}</p>
                <p className="text-xs text-muted-foreground">Upcoming</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg bg-success/10 flex items-center justify-center">
                <CalendarCheck className="h-5 w-5 text-success" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{stats.confirmed}</p>
                <p className="text-xs text-muted-foreground">Confirmed</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filter Tabs */}
        <div className="flex gap-2 mb-6">
          {(['all', 'upcoming', 'past'] as const).map((f) => (
            <Button
              key={f}
              variant={filter === f ? 'default' : 'outline'}
              size="sm"
              onClick={() => setFilter(f)}
              className="capitalize"
            >
              {f}
            </Button>
          ))}
        </div>

        {/* Bookings List */}
        {filteredBookings.length > 0 ? (
          <div className="space-y-4">
            {filteredBookings.map((booking) => (
              <BookingCard key={booking.id} booking={booking} />
            ))}
          </div>
        ) : (
          <Card>
            <CardContent className="py-16 text-center">
              <CalendarX className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="font-semibold text-lg text-foreground mb-2">No bookings found</h3>
              <p className="text-muted-foreground mb-4">
                {filter === 'upcoming' 
                  ? "You don't have any upcoming bookings"
                  : filter === 'past'
                  ? "You don't have any past bookings"
                  : "You haven't made any bookings yet"
                }
              </p>
              <Button asChild>
                <Link to="/businesses">Browse Businesses</Link>
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}

function BookingCard({ booking }: { booking: Booking }) {
  const status = statusConfig[booking.status];

  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardContent className="p-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <h3 className="font-display font-semibold text-lg text-foreground">
                {booking.businessName}
              </h3>
              <Badge variant={status.variant}>{status.label}</Badge>
              <Badge variant="outline" className="capitalize">{booking.type}</Badge>
            </div>
            
            <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-1.5">
                <Calendar className="h-4 w-4" />
                <span>{new Date(booking.date).toLocaleDateString('en-US', { 
                  weekday: 'short', 
                  month: 'short', 
                  day: 'numeric',
                  year: 'numeric'
                })}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Clock className="h-4 w-4" />
                <span>{booking.time}</span>
              </div>
            </div>

            {booking.notes && (
              <p className="text-sm text-muted-foreground">
                Note: {booking.notes}
              </p>
            )}
          </div>

          <div className="flex gap-2">
            {booking.status === 'pending' && (
              <Button variant="outline" size="sm">
                Cancel
              </Button>
            )}
            <Button variant="secondary" size="sm" asChild>
              <Link to={`/businesses/${booking.businessId}`}>
                View Business
              </Link>
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
