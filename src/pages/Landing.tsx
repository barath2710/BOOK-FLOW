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
  Briefcase,
  Lock,
  Zap,
  TrendingUp,
  Users,
  Clock,
  Star
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const features = [
  {
    icon: Zap,
    title: 'Instant Booking',
    description: 'Customers book in seconds. No phone calls, no back-and-forth emails. Real-time availability and instant confirmations.'
  },
  {
    icon: Lock,
    title: 'No Double Bookings',
    description: 'Automated scheduling prevents conflicts. Every slot is assigned only once, ensuring perfect calendar management.'
  },
  {
    icon: Users,
    title: 'Customer Management',
    description: 'Track customer preferences, booking history, and automate reminders to reduce no-shows by up to 80%.'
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
      <section className="relative overflow-hidden bg-gradient-to-b from-slate-50 to-white pt-20 md:pt-32 pb-20 md:pb-28">
        <div className="container relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <Badge variant="outline" className="mb-6 px-4 py-1.5 text-sm font-medium">
              ✨ The #1 Booking Platform for Service Businesses
            </Badge>
            
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-slate-900 tracking-tight mb-6 leading-tight">
              Appointment & Ticket Booking,{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-600">
                Perfected
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl text-slate-600 mb-12 max-w-3xl mx-auto leading-relaxed">
              Stop managing bookings with spreadsheets and missed calls. Let customers book 24/7, automate reminders, and watch no-shows disappear.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
              <Button size="lg" className="h-14 px-8 text-base font-semibold bg-blue-600 hover:bg-blue-700 text-white rounded-lg" asChild>
                <Link to="/auth/register">
                  Start Free Today
                  <ArrowRight className="h-5 w-5 ml-2" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="h-14 px-8 text-base font-semibold border-2 rounded-lg" asChild>
                <Link to="/businesses">See It In Action</Link>
              </Button>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-12 pt-8 border-t border-slate-200">
              <div className="text-center">
                <div className="text-3xl font-bold text-slate-900">10K+</div>
                <p className="text-slate-600 mt-1">Active Businesses</p>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-slate-900">2M+</div>
                <p className="text-slate-600 mt-1">Bookings Monthly</p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center gap-1 mb-1">
                  {[...Array(5)].map((_, i) => <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />)}
                </div>
                <p className="text-slate-600">4.9/5 Rating</p>
              </div>
            </div>
          </div>
        </div>
        
        {/* Subtle background elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 right-0 w-80 h-80 bg-blue-100 rounded-full blur-3xl opacity-30" />
          <div className="absolute -bottom-40 left-0 w-80 h-80 bg-cyan-100 rounded-full blur-3xl opacity-30" />
        </div>
      </section>

      {/* Industries Section */}
      <section className="py-16 border-b border-slate-200 bg-white">
        <div className="container">
          <p className="text-center text-sm font-semibold text-slate-600 mb-12 uppercase tracking-wide">
            Trusted by businesses in every industry
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12">
            {industries.map((industry) => (
              <div 
                key={industry.name}
                className="flex items-center gap-3"
              >
                <div className="p-2 bg-slate-100 rounded-lg">
                  <industry.icon className="h-5 w-5 text-slate-700" />
                </div>
                <span className="font-semibold text-slate-900">{industry.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-28 bg-white">
        <div className="container">
          <div className="text-center mb-20">
            <Badge variant="outline" className="mb-4 px-4 py-1.5">Why Choose BookFlow?</Badge>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6 leading-tight">
              Everything you need to run a modern booking system
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Reduce administrative overhead by 90% and give customers the experience they expect in 2025.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card 
                key={feature.title} 
                className="border border-slate-200 hover:border-blue-300 hover:shadow-lg transition-all duration-300 bg-white"
              >
                <CardContent className="p-8">
                  <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-gradient-to-br from-blue-100 to-cyan-100 text-blue-600 mb-6">
                    <feature.icon className="h-8 w-8" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-slate-600 leading-relaxed">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-28 bg-gradient-to-b from-slate-50 to-white border-t border-slate-200">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <Badge variant="outline" className="mb-6 px-4 py-1.5">For Business Owners</Badge>
              <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-8 leading-tight">
                Stop wasting time on booking logistics
              </h2>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                Let your customers book themselves 24/7. Set availability once, and BookFlow handles the rest—confirmations, reminders, and follow-ups all automatic.
              </p>
              
              <ul className="space-y-5 mb-12">
                {benefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-4">
                    <CheckCircle2 className="h-6 w-6 text-green-600 shrink-0 mt-0.5" />
                    <span className="text-slate-700 font-medium text-lg">{benefit}</span>
                  </li>
                ))}
              </ul>

              <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg h-14 px-8" asChild>
                <Link to="/auth/register?role=business">
                  Set Up Your Business
                  <ArrowRight className="h-5 w-5 ml-2" />
                </Link>
              </Button>
            </div>

            <div className="relative">
              <Card className="p-8 shadow-2xl border border-slate-200 bg-white">
                <div className="space-y-4">
                  <div className="flex items-center gap-4 pb-6 border-b border-slate-200">
                    <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-blue-100 to-cyan-100 flex items-center justify-center flex-shrink-0">
                      <Calendar className="h-6 w-6 text-blue-600" />
                    </div>
                    <div>
                      <p className="font-bold text-slate-900 text-lg">Today's Bookings</p>
                      <p className="text-sm text-slate-500">December 26, 2025</p>
                    </div>
                  </div>
                  
                  {[
                    { time: '09:00 AM', name: 'Sarah Johnson', service: 'Haircut & Styling', status: 'Confirmed' },
                    { time: '10:30 AM', name: 'Michael Chen', service: 'Consultation', status: 'Confirmed' },
                    { time: '02:00 PM', name: 'Emily Davis', service: 'Deep Tissue Massage', status: 'Confirmed' },
                    { time: '03:30 PM', name: 'James Wilson', service: 'Regular Checkup', status: 'Confirmed' },
                  ].map((booking, i) => (
                    <div key={i} className="flex items-center justify-between p-4 rounded-xl bg-slate-50 border border-slate-200 hover:border-blue-300 transition-colors">
                      <div className="flex items-center gap-4">
                        <div className="flex-shrink-0">
                          <span className="text-sm font-bold text-blue-600 bg-blue-50 px-3 py-1 rounded-md">{booking.time}</span>
                        </div>
                        <div>
                          <p className="font-semibold text-slate-900">{booking.name}</p>
                          <p className="text-sm text-slate-500">{booking.service}</p>
                        </div>
                      </div>
                      <Badge className="bg-green-100 text-green-800 hover:bg-green-100">
                        ✓ {booking.status}
                      </Badge>
                    </div>
                  ))}
                </div>
              </Card>
              
              {/* Decorative shadow */}
              <div className="absolute -z-10 -bottom-4 -right-4 w-full h-full rounded-2xl bg-gradient-to-br from-blue-50 to-cyan-50 blur-xl" />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-white border-t border-slate-200">
        <div className="container">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl md:text-5xl font-bold text-blue-600 mb-2">80%</div>
              <p className="text-slate-600">Fewer No-Shows</p>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold text-cyan-600 mb-2">90%</div>
              <p className="text-slate-600">Less Admin Work</p>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold text-blue-600 mb-2">24/7</div>
              <p className="text-slate-600">Booking Availability</p>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold text-cyan-600 mb-2">$0</div>
              <p className="text-slate-600">Setup Fee</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-28 bg-gradient-to-r from-blue-600 to-cyan-600">
        <div className="container">
          <Card className="border-0 bg-white shadow-2xl">
            <CardContent className="p-16 text-center">
              <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
                Ready to transform your bookings?
              </h2>
              <p className="text-xl text-slate-600 mb-10 max-w-3xl mx-auto leading-relaxed">
                Join thousands of thriving businesses using BookFlow. No credit card required. Start your free trial today.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg h-14 px-8" asChild>
                  <Link to="/auth/register">
                    Start Your Free Trial
                    <ArrowRight className="h-5 w-5 ml-2" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" className="font-semibold rounded-lg h-14 px-8 border-2 bg-white" asChild>
                  <Link to="/businesses">Book a Demo</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
