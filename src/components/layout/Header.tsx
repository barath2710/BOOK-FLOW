import { Link, useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const isAuthPage = location.pathname.includes('/auth') || location.pathname.includes('/login');

  return (
    <header className="sticky top-0 z-50 w-full bg-white border-b border-slate-200">
      <div className="container flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center gap-3 font-bold text-xl text-slate-900 hover:text-blue-600 transition-colors">
          <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-blue-600 to-cyan-600 flex items-center justify-center text-white font-bold text-lg">
            B
          </div>
          <span>BookFlow</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          <Link 
            to="/businesses" 
            className="text-sm font-semibold text-slate-600 hover:text-slate-900 transition-colors"
          >
            Browse Services
          </Link>
          <a 
            href="#" 
            className="text-sm font-semibold text-slate-600 hover:text-slate-900 transition-colors"
          >
            For Business
          </a>
          <a 
            href="#" 
            className="text-sm font-semibold text-slate-600 hover:text-slate-900 transition-colors"
          >
            Pricing
          </a>
          <a 
            href="#" 
            className="text-sm font-semibold text-slate-600 hover:text-slate-900 transition-colors"
          >
            Contact
          </a>
        </nav>

        {/* Desktop Auth Buttons */}
        {!isAuthPage && (
          <div className="hidden md:flex items-center gap-3">
            <Button variant="ghost" className="text-slate-700 hover:text-slate-900 hover:bg-slate-100 font-semibold" asChild>
              <Link to="/auth/login">Sign In</Link>
            </Button>
            <Button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg" asChild>
              <Link to="/auth/register">Get Started</Link>
            </Button>
          </div>
        )}

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white">
          <nav className="container py-4 flex flex-col gap-4">
            <Link 
              to="/businesses" 
              className="text-sm font-semibold text-slate-700 hover:text-slate-900 py-2 transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Browse Services
            </Link>
            <a 
              href="#" 
              className="text-sm font-semibold text-slate-700 hover:text-slate-900 py-2 transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              For Business
            </a>
            <a 
              href="#" 
              className="text-sm font-semibold text-slate-700 hover:text-slate-900 py-2 transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Pricing
            </a>
            <a 
              href="#" 
              className="text-sm font-semibold text-slate-700 hover:text-slate-900 py-2 transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Contact
            </a>
            {!isAuthPage && (
              <div className="flex flex-col gap-2 pt-4 border-t border-slate-200">
                <Button variant="outline" className="border-slate-300 text-slate-700 hover:bg-slate-50 font-semibold rounded-lg" asChild>
                  <Link to="/auth/login" onClick={() => setMobileMenuOpen(false)}>Sign In</Link>
                </Button>
                <Button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg" asChild>
                  <Link to="/auth/register" onClick={() => setMobileMenuOpen(false)}>Get Started</Link>
                </Button>
              </div>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}
