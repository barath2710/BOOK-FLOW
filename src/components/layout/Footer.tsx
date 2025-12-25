import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-900 text-white">
      <div className="container py-16 md:py-20">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <Link to="/" className="flex items-center gap-3 mb-6">
              <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-blue-600 to-cyan-600 flex items-center justify-center text-white font-bold text-lg">
                B
              </div>
              <span className="font-bold text-xl">BookFlow</span>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed">
              The #1 appointment and ticket booking platform trusted by thousands of businesses worldwide.
            </p>
          </div>

          {/* Platform */}
          <div>
            <h4 className="font-bold text-white mb-5 text-sm uppercase tracking-wide">Product</h4>
            <ul className="space-y-3">
              <li>
                <Link to="/businesses" className="text-sm text-slate-400 hover:text-white transition-colors font-medium">
                  Browse Services
                </Link>
              </li>
              <li>
                <a href="#" className="text-sm text-slate-400 hover:text-white transition-colors font-medium">
                  For Business
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-slate-400 hover:text-white transition-colors font-medium">
                  Pricing
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-slate-400 hover:text-white transition-colors font-medium">
                  Features
                </a>
              </li>
            </ul>
          </div>

          {/* Industries */}
          <div>
            <h4 className="font-bold text-white mb-5 text-sm uppercase tracking-wide">Industries</h4>
            <ul className="space-y-3">
              <li className="text-sm text-slate-400 font-medium hover:text-white transition-colors cursor-pointer">Healthcare</li>
              <li className="text-sm text-slate-400 font-medium hover:text-white transition-colors cursor-pointer">Beauty & Spa</li>
              <li className="text-sm text-slate-400 font-medium hover:text-white transition-colors cursor-pointer">Fitness</li>
              <li className="text-sm text-slate-400 font-medium hover:text-white transition-colors cursor-pointer">Events</li>
              <li className="text-sm text-slate-400 font-medium hover:text-white transition-colors cursor-pointer">Education</li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-bold text-white mb-5 text-sm uppercase tracking-wide">Company</h4>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-sm text-slate-400 hover:text-white transition-colors font-medium">
                  About Us
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-slate-400 hover:text-white transition-colors font-medium">
                  Blog
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-slate-400 hover:text-white transition-colors font-medium">
                  Contact
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-slate-400 hover:text-white transition-colors font-medium">
                  Careers
                </a>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-bold text-white mb-5 text-sm uppercase tracking-wide">Legal</h4>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-sm text-slate-400 hover:text-white transition-colors font-medium">
                  Privacy
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-slate-400 hover:text-white transition-colors font-medium">
                  Terms
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-slate-400 hover:text-white transition-colors font-medium">
                  Security
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-slate-400 hover:text-white transition-colors font-medium">
                  Cookies
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-slate-700 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <p className="text-sm text-slate-400 font-medium">
              © 2025 BookFlow. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <a href="#" className="text-slate-400 hover:text-white transition-colors text-sm font-medium">
                Twitter
              </a>
              <a href="#" className="text-slate-400 hover:text-white transition-colors text-sm font-medium">
                LinkedIn
              </a>
              <a href="#" className="text-slate-400 hover:text-white transition-colors text-sm font-medium">
                Facebook
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
