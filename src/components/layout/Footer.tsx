import { Link } from 'react-router-dom';
import { Calendar } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="container py-12 md:py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
                <Calendar className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="font-display text-xl font-bold text-foreground">BookFlow</span>
            </Link>
            <p className="text-sm text-muted-foreground">
              The universal platform for appointments and ticket bookings. One solution for every business.
            </p>
          </div>

          {/* Platform */}
          <div>
            <h4 className="font-display font-semibold text-foreground mb-4">Platform</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/businesses" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Browse Businesses
                </Link>
              </li>
              <li>
                <Link to="/for-business" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  For Businesses
                </Link>
              </li>
              <li>
                <Link to="/how-it-works" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  How It Works
                </Link>
              </li>
            </ul>
          </div>

          {/* Industries */}
          <div>
            <h4 className="font-display font-semibold text-foreground mb-4">Industries</h4>
            <ul className="space-y-2">
              <li className="text-sm text-muted-foreground">Healthcare</li>
              <li className="text-sm text-muted-foreground">Beauty & Wellness</li>
              <li className="text-sm text-muted-foreground">Restaurants</li>
              <li className="text-sm text-muted-foreground">Events</li>
              <li className="text-sm text-muted-foreground">Education</li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-display font-semibold text-foreground mb-4">Support</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/help" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Help Center
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border">
          <p className="text-sm text-muted-foreground text-center">
            © {new Date().getFullYear()} BookFlow. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
