import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  ArrowRight, 
  Calendar, 
  Ticket, 
  Building2, 
  CheckCircle2,
  Stethoscope,
  Scissors,
  UtensilsCrossed,
  Dumbbell,
  GraduationCap,
  Briefcase
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const features = [
  {
    icon: Calendar,
    title: 'Smart Scheduling',
    description: 'Automated booking system that prevents double bookings and optimizes your calendar.'
  },
  {
    icon: Ticket,
    title: 'Ticket Sales',
    description: 'Sell tickets for events, classes, or any capacity-limited services with ease.'
  },
  {
    icon: Building2,
    title: 'Any Business Type',
    description: 'From clinics to restaurants, gyms to consultants — one platform for all industries.'
  },
];

const industries = [
  { icon: Stethoscope, name: 'Healthcare', color: 'bg-red-50 text-red-600' },
  { icon: Scissors, name: 'Beauty & Spa', color: 'bg-pink-50 text-pink-600' },
  { icon: UtensilsCrossed, name: 'Restaurants', color: 'bg-orange-50 text-orange-600' },
  { icon: Dumbbell, name: 'Fitness', color: 'bg-green-50 text-green-600' },
  { icon: GraduationCap, name: 'Education', color: 'bg-blue-50 text-blue-600' },
  { icon: Briefcase, name: 'Consulting', color: 'bg-purple-50 text-purple-600' },
];

const benefits = [
  'No booking conflicts or double bookings',
  'Real-time availability updates',
  'Automated confirmation & reminders',
  'Customer booking history',
  'Simple dashboard for all bookings',
  'Works on any device',
];

export default function Landing() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden gradient-hero">
        <div className="container relative z-10 py-20 md:py-32">
          <div className="max-w-3xl mx-auto text-center">
            <Badge variant="secondary" className="mb-6 px-4 py-1.5 text-sm">
              One platform for every business
            </Badge>
            
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-foreground tracking-tight mb-6 text-balance animate-fade-in">
              Appointments & Tickets,{' '}
              <span className="text-primary">Simplified</span>
            </h1>
            
            <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto text-balance animate-fade-in" style={{ animationDelay: '0.1s' }}>
              The universal booking platform trusted by clinics, salons, restaurants, gyms, and businesses worldwide. Start accepting bookings in minutes.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in" style={{ animationDelay: '0.2s' }}>
              <Button size="xl" variant="hero" asChild>
                <Link to="/auth/register">
                  Get Started Free
                  <ArrowRight className="h-5 w-5" />
                </Link>
              </Button>
              <Button size="xl" variant="hero-secondary" asChild>
                <Link to="/businesses">Browse Businesses</Link>
              </Button>
            </div>
          </div>
        </div>
        
        {/* Decorative elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-1/2 -right-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
          <div className="absolute -bottom-1/2 -left-1/4 w-96 h-96 bg-accent/30 rounded-full blur-3xl" />
        </div>
      </section>

      {/* Industries Section */}
      <section className="py-16 border-b border-border bg-card">
        <div className="container">
          <p className="text-center text-sm text-muted-foreground mb-8">
            Trusted by businesses across all industries
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 md:gap-8">
            {industries.map((industry) => (
              <div 
                key={industry.name}
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/50"
              >
                <industry.icon className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm font-medium text-foreground">{industry.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 md:py-28">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
              Everything you need to manage bookings
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              A complete solution designed for simplicity, built for scale.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card 
                key={feature.title} 
                className="relative group hover:shadow-lg transition-all duration-300 animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardContent className="p-8">
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-accent text-primary mb-6 group-hover:scale-110 transition-transform duration-300">
                    <feature.icon className="h-7 w-7" />
                  </div>
                  <h3 className="font-display text-xl font-semibold text-foreground mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 md:py-28 bg-card">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge variant="secondary" className="mb-4">For Business Owners</Badge>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-6">
                Focus on your business, not your bookings
              </h2>
              <p className="text-lg text-muted-foreground mb-8">
                Set up your business profile, define your availability, and let customers book instantly. We handle the complexity so you can focus on what you do best.
              </p>
              
              <ul className="space-y-4 mb-8">
                {benefits.map((benefit) => (
                  <li key={benefit} className="flex items-center gap-3">
                    <CheckCircle2 className="h-5 w-5 text-success shrink-0" />
                    <span className="text-foreground">{benefit}</span>
                  </li>
                ))}
              </ul>

              <Button size="lg" asChild>
                <Link to="/auth/register?role=business">
                  Register Your Business
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>

            <div className="relative">
              <Card className="p-8 shadow-xl">
                <div className="space-y-4">
                  <div className="flex items-center gap-3 pb-4 border-b border-border">
                    <div className="h-10 w-10 rounded-full bg-accent flex items-center justify-center">
                      <Calendar className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">Today's Bookings</p>
                      <p className="text-sm text-muted-foreground">December 23, 2025</p>
                    </div>
                  </div>
                  
                  {[
                    { time: '09:00 AM', name: 'Sarah Johnson', status: 'Confirmed' },
                    { time: '10:30 AM', name: 'Michael Chen', status: 'Pending' },
                    { time: '02:00 PM', name: 'Emily Davis', status: 'Confirmed' },
                  ].map((booking, i) => (
                    <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-secondary/50">
                      <div className="flex items-center gap-3">
                        <span className="text-sm font-medium text-foreground">{booking.time}</span>
                        <span className="text-sm text-muted-foreground">{booking.name}</span>
                      </div>
                      <Badge variant={booking.status === 'Confirmed' ? 'success' : 'warning'}>
                        {booking.status}
                      </Badge>
                    </div>
                  ))}
                </div>
              </Card>
              
              {/* Decorative */}
              <div className="absolute -z-10 -top-4 -right-4 w-full h-full rounded-xl bg-accent/50" />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-28">
        <div className="container">
          <Card className="relative overflow-hidden gradient-primary text-primary-foreground">
            <CardContent className="p-12 md:p-16 text-center">
              <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
                Ready to streamline your bookings?
              </h2>
              <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
                Join thousands of businesses using BookFlow to manage appointments and sell tickets effortlessly.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Button size="xl" variant="hero-secondary" asChild>
                  <Link to="/auth/register">
                    Start Free Today
                    <ArrowRight className="h-5 w-5" />
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
