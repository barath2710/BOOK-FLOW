import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { 
  Building2, 
  MapPin, 
  Mail, 
  Phone, 
  Clock,
  Calendar,
  Ticket,
  ArrowRight
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { BusinessCategory, BookingType } from '@/types';
import { categoryLabels } from '@/lib/mockData';

const categories: BusinessCategory[] = ['clinic', 'salon', 'restaurant', 'gym', 'tuition', 'events', 'consultant', 'services', 'other'];
const days = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];

export default function BusinessSetup() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    category: '' as BusinessCategory,
    location: '',
    email: '',
    phone: '',
    bookingType: 'appointment' as BookingType,
    workingHours: days.reduce((acc, day) => ({
      ...acc,
      [day]: { isOpen: day !== 'sunday', openTime: '09:00', closeTime: '17:00' }
    }), {} as Record<string, { isOpen: boolean; openTime: string; closeTime: string }>)
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.category) {
      toast({
        title: "Please select a category",
        description: "Choose a business category to continue.",
        variant: "destructive"
      });
      return;
    }

    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1000));

    toast({
      title: "Business profile created!",
      description: "Your business is now live. Start receiving bookings.",
    });

    navigate('/admin/dashboard');
    setIsLoading(false);
  };

  const updateWorkingHours = (day: string, field: string, value: string | boolean) => {
    setFormData(prev => ({
      ...prev,
      workingHours: {
        ...prev.workingHours,
        [day]: { ...prev.workingHours[day], [field]: value }
      }
    }));
  };

  return (
    <div className="min-h-screen gradient-hero py-8">
      <div className="container max-w-3xl">
        <div className="mb-8">
          <h1 className="font-display text-3xl font-bold text-foreground mb-2">
            Set Up Your Business
          </h1>
          <p className="text-muted-foreground">
            Tell us about your business so customers can find and book with you.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Basic Info */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Building2 className="h-5 w-5" />
                Basic Information
              </CardTitle>
              <CardDescription>
                The essential details about your business
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Business Name *</Label>
                <Input
                  id="name"
                  placeholder="e.g., Serenity Wellness Clinic"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description *</Label>
                <Textarea
                  id="description"
                  placeholder="Describe your business, services, and what makes you unique..."
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  rows={4}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label>Business Category *</Label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {categories.map((cat) => (
                    <Button
                      key={cat}
                      type="button"
                      variant={formData.category === cat ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => setFormData({ ...formData, category: cat })}
                      className="justify-start"
                    >
                      {categoryLabels[cat]}
                    </Button>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Contact Info */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MapPin className="h-5 w-5" />
                Contact & Location
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="location">Address *</Label>
                <Input
                  id="location"
                  placeholder="123 Main Street, City, Country"
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  required
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="email">Contact Email *</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="email"
                      type="email"
                      className="pl-10"
                      placeholder="contact@business.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number *</Label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="phone"
                      type="tel"
                      className="pl-10"
                      placeholder="+1 (555) 123-4567"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      required
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Booking Type */}
          <Card>
            <CardHeader>
              <CardTitle>Booking Type</CardTitle>
              <CardDescription>
                What type of bookings will you accept?
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid sm:grid-cols-3 gap-4">
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, bookingType: 'appointment' })}
                  className={`flex flex-col items-center gap-2 p-4 rounded-lg border-2 transition-all ${
                    formData.bookingType === 'appointment' 
                      ? 'border-primary bg-accent' 
                      : 'border-border hover:border-muted-foreground'
                  }`}
                >
                  <Calendar className={`h-8 w-8 ${formData.bookingType === 'appointment' ? 'text-primary' : 'text-muted-foreground'}`} />
                  <span className="font-medium">Appointments</span>
                  <span className="text-xs text-muted-foreground text-center">One-on-one bookings</span>
                </button>

                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, bookingType: 'ticket' })}
                  className={`flex flex-col items-center gap-2 p-4 rounded-lg border-2 transition-all ${
                    formData.bookingType === 'ticket' 
                      ? 'border-primary bg-accent' 
                      : 'border-border hover:border-muted-foreground'
                  }`}
                >
                  <Ticket className={`h-8 w-8 ${formData.bookingType === 'ticket' ? 'text-primary' : 'text-muted-foreground'}`} />
                  <span className="font-medium">Tickets</span>
                  <span className="text-xs text-muted-foreground text-center">Events & group sessions</span>
                </button>

                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, bookingType: 'both' })}
                  className={`flex flex-col items-center gap-2 p-4 rounded-lg border-2 transition-all ${
                    formData.bookingType === 'both' 
                      ? 'border-primary bg-accent' 
                      : 'border-border hover:border-muted-foreground'
                  }`}
                >
                  <div className="flex">
                    <Calendar className={`h-6 w-6 ${formData.bookingType === 'both' ? 'text-primary' : 'text-muted-foreground'}`} />
                    <Ticket className={`h-6 w-6 -ml-2 ${formData.bookingType === 'both' ? 'text-primary' : 'text-muted-foreground'}`} />
                  </div>
                  <span className="font-medium">Both</span>
                  <span className="text-xs text-muted-foreground text-center">Appointments & tickets</span>
                </button>
              </div>
            </CardContent>
          </Card>

          {/* Working Hours */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="h-5 w-5" />
                Working Hours
              </CardTitle>
              <CardDescription>
                Set your availability for each day
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {days.map((day) => (
                  <div key={day} className="flex items-center gap-4">
                    <div className="w-28">
                      <span className="font-medium capitalize text-foreground">{day}</span>
                    </div>
                    <Switch
                      checked={formData.workingHours[day].isOpen}
                      onCheckedChange={(checked) => updateWorkingHours(day, 'isOpen', checked)}
                    />
                    {formData.workingHours[day].isOpen ? (
                      <div className="flex items-center gap-2 flex-1">
                        <Input
                          type="time"
                          value={formData.workingHours[day].openTime}
                          onChange={(e) => updateWorkingHours(day, 'openTime', e.target.value)}
                          className="w-28"
                        />
                        <span className="text-muted-foreground">to</span>
                        <Input
                          type="time"
                          value={formData.workingHours[day].closeTime}
                          onChange={(e) => updateWorkingHours(day, 'closeTime', e.target.value)}
                          className="w-28"
                        />
                      </div>
                    ) : (
                      <span className="text-muted-foreground">Closed</span>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Submit */}
          <div className="flex gap-4">
            <Button type="submit" size="lg" className="flex-1" disabled={isLoading}>
              {isLoading ? 'Creating...' : 'Create Business Profile'}
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
