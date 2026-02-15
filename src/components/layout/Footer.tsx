
import { Link } from 'react-router-dom';
import { Train, Facebook, Twitter, Instagram, Mail, Phone, Clock } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-white border-t border-border/50 pt-16 pb-8">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-5">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-rail-500 to-rail-600 flex items-center justify-center text-white">
                <Train size={16} />
              </div>
              <span className="text-lg font-semibold tracking-tight">RailPass Express</span>
            </div>
            <p className="text-muted-foreground mb-4">
              A modern railway booking platform offering seamless travel experiences across destinations.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-foreground/60 hover:text-rail-500 transition-colors" aria-label="Facebook">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-foreground/60 hover:text-rail-500 transition-colors" aria-label="Twitter">
                <Twitter size={20} />
              </a>
              <a href="#" className="text-foreground/60 hover:text-rail-500 transition-colors" aria-label="Instagram">
                <Instagram size={20} />
              </a>
            </div>
          </div>
          
          <div>
            <h3 className="text-base font-semibold mb-5">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <Link to="/" className="text-muted-foreground hover:text-rail-500 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/search" className="text-muted-foreground hover:text-rail-500 transition-colors">
                  Find Trains
                </Link>
              </li>
              <li>
                <Link to="/profile" className="text-muted-foreground hover:text-rail-500 transition-colors">
                  My Tickets
                </Link>
              </li>
              <li>
                <Link to="/login" className="text-muted-foreground hover:text-rail-500 transition-colors">
                  Sign In
                </Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-base font-semibold mb-5">Travel Resources</h3>
            <ul className="space-y-3">
              <li>
                <Link to="#" className="text-muted-foreground hover:text-rail-500 transition-colors">
                  PNR Status
                </Link>
              </li>
              <li>
                <Link to="#" className="text-muted-foreground hover:text-rail-500 transition-colors">
                  Train Schedule
                </Link>
              </li>
              <li>
                <Link to="#" className="text-muted-foreground hover:text-rail-500 transition-colors">
                  Fare Calculator
                </Link>
              </li>
              <li>
                <Link to="#" className="text-muted-foreground hover:text-rail-500 transition-colors">
                  Travel Insurance
                </Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-base font-semibold mb-5">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start">
                <Mail size={18} className="mt-0.5 mr-3 text-rail-500 flex-shrink-0" />
                <span className="text-muted-foreground">support@railpass.com</span>
              </li>
              <li className="flex items-start">
                <Phone size={18} className="mt-0.5 mr-3 text-rail-500 flex-shrink-0" />
                <span className="text-muted-foreground">+1 (555) 123-4567</span>
              </li>
              <li className="flex items-start">
                <Clock size={18} className="mt-0.5 mr-3 text-rail-500 flex-shrink-0" />
                <span className="text-muted-foreground">24/7 Customer Support</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-border/50 mt-12 pt-8 text-center text-sm text-muted-foreground">
          <p>© {currentYear} RailPass Express. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
