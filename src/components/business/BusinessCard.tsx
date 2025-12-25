import { Business, BusinessCategory } from '@/types';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { MapPin, Clock, ArrowRight, Stethoscope, Scissors, UtensilsCrossed, Dumbbell, GraduationCap, Ticket, Briefcase, Wrench, Building2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { categoryLabels } from '@/lib/mockData';

interface BusinessCardProps {
  business: Business;
}

const categoryIconMap: Record<BusinessCategory, React.ReactNode> = {
  clinic: <Stethoscope className="h-5 w-5" />,
  salon: <Scissors className="h-5 w-5" />,
  restaurant: <UtensilsCrossed className="h-5 w-5" />,
  gym: <Dumbbell className="h-5 w-5" />,
  tuition: <GraduationCap className="h-5 w-5" />,
  events: <Ticket className="h-5 w-5" />,
  consultant: <Briefcase className="h-5 w-5" />,
  services: <Wrench className="h-5 w-5" />,
  other: <Building2 className="h-5 w-5" />,
};

export function BusinessCard({ business }: BusinessCardProps) {
  const getTodayHours = () => {
    const days = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
    const today = days[new Date().getDay()] as keyof typeof business.workingHours;
    const hours = business.workingHours[today];
    
    if (!hours.isOpen) return 'Closed today';
    return `${hours.openTime} - ${hours.closeTime}`;
  };

  const isOpen = () => {
    const days = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
    const today = days[new Date().getDay()] as keyof typeof business.workingHours;
    return business.workingHours[today].isOpen;
  };

  return (
    <Card className="group border border-slate-200 hover:border-blue-300 hover:shadow-2xl transition-all duration-300 overflow-hidden bg-white rounded-xl">
      <CardHeader className="pb-4 border-b border-slate-100">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-4 flex-1">
            <div className="flex h-14 w-14 items-center justify-center rounded-lg bg-gradient-to-br from-blue-100 to-cyan-100 text-blue-600 flex-shrink-0">
              {categoryIconMap[business.category]}
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-lg text-slate-900 group-hover:text-blue-600 transition-colors">
                {business.name}
              </h3>
              <Badge className="mt-2 bg-blue-100 text-blue-700 hover:bg-blue-100 font-semibold">
                {categoryLabels[business.category]}
              </Badge>
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-5 pt-5">
        <p className="text-sm text-slate-600 line-clamp-2 leading-relaxed">
          {business.description}
        </p>
        
        <div className="space-y-3">
          <div className="flex items-center gap-3 text-sm text-slate-700">
            <MapPin className="h-5 w-5 shrink-0 text-blue-600" />
            <span className="line-clamp-1 font-medium">{business.location}</span>
          </div>
          <div className="flex items-center gap-3 text-sm text-slate-700">
            <Clock className="h-5 w-5 shrink-0 text-blue-600" />
            <span className="font-medium">
              {getTodayHours()}
              {isOpen() && <span className="text-green-600 ml-2 font-bold">● Open</span>}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2 pt-2 flex-wrap">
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

        <Button asChild className="w-full mt-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg h-12 group-hover:shadow-lg transition-all">
          <Link to={`/businesses/${business.id}`}>
            Book Now
            <ArrowRight className="h-5 w-5 ml-2" />
          </Link>
        </Button>
      </CardContent>
    </Card>
  );
}
