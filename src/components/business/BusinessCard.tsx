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

  return (
    <Card className="group hover:shadow-lg transition-all duration-300 overflow-hidden">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent text-accent-foreground">
              {categoryIconMap[business.category]}
            </div>
            <div>
              <h3 className="font-display font-semibold text-lg text-foreground group-hover:text-primary transition-colors">
                {business.name}
              </h3>
              <Badge variant="secondary" className="mt-1">
                {categoryLabels[business.category]}
              </Badge>
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-sm text-muted-foreground line-clamp-2">
          {business.description}
        </p>
        
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin className="h-4 w-4 shrink-0" />
            <span className="line-clamp-1">{business.location}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Clock className="h-4 w-4 shrink-0" />
            <span>{getTodayHours()}</span>
          </div>
        </div>

        <div className="flex items-center gap-2 pt-2">
          {business.bookingType === 'appointment' && (
            <Badge variant="outline" className="text-xs">Appointments</Badge>
          )}
          {business.bookingType === 'ticket' && (
            <Badge variant="outline" className="text-xs">Tickets</Badge>
          )}
          {business.bookingType === 'both' && (
            <>
              <Badge variant="outline" className="text-xs">Appointments</Badge>
              <Badge variant="outline" className="text-xs">Tickets</Badge>
            </>
          )}
        </div>

        <Button asChild className="w-full mt-2" variant="secondary">
          <Link to={`/businesses/${business.id}`}>
            View Details
            <ArrowRight className="h-4 w-4" />
          </Link>
        </Button>
      </CardContent>
    </Card>
  );
}
