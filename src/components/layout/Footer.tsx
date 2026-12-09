import { Link } from 'react-router-dom';
import { Container } from '../ui/Container';
import { MapPin, Phone, Mail, Lock } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-brand-900 text-white pt-16 pb-8 mt-auto border-t-4 border-brand-600">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Column 1: Brand */}
          <div>
            <h3 className="font-serif text-2xl font-bold mb-4">FECAE</h3>
            <p className="text-brand-100 text-sm mb-4 leading-relaxed">
              Family & Early Childhood Anglophone East Inc. Supporting families and children aged 0-8 across New Brunswick.
            </p>
            <p className="text-brand-200 text-xs font-semibold tracking-wider uppercase">Partners in Parenting</p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4 tracking-wide">Quick Links</h4>
            <ul className="space-y-3 text-sm text-brand-100">
              <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="/programs" className="hover:text-white transition-colors">Programs & Services</Link></li>
              <li><Link to="/locations" className="hover:text-white transition-colors">Locations</Link></li>
              <li><Link to="/referrals" className="hover:text-white transition-colors">Referrals</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* Column 3: Contact */}
          <div>
            <h4 className="text-white font-semibold mb-4 tracking-wide">Contact</h4>
            <ul className="space-y-3 text-sm text-brand-100">
              <li className="flex items-start">
                <MapPin className="w-4 h-4 mr-2 mt-0.5 text-brand-300 flex-shrink-0" />
                <span>50 Cameron St, Suite 102<br />Moncton, NB E1C 9A9</span>
              </li>
              <li className="flex items-center">
                <Phone className="w-4 h-4 mr-2 text-brand-300 flex-shrink-0" />
                <span>(506) 853-3061</span>
              </li>
              <li className="flex items-center">
                <Mail className="w-4 h-4 mr-2 text-brand-300 flex-shrink-0" />
                <span>reception@fecae.ca</span>
              </li>
            </ul>
          </div>

          {/* Column 4: Demo Disclaimer */}
          <div className="bg-brand-800 p-6 rounded-lg border border-brand-700">
            <h4 className="text-white font-semibold mb-2 text-sm">Demonstration Notice</h4>
            <p className="text-brand-200 text-xs leading-relaxed mb-4">
              This is a private concept demonstration website. It is not affiliated with, endorsed by, or an official website of FECAE. All imagery and data are for demonstration purposes only.
            </p>
            <p className="text-brand-300 text-xs">
              Developed by Topzero Group
            </p>
          </div>

        </div>

        <div className="border-t border-brand-800 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-brand-300 gap-4">
          
          {/* Left Side: Copyright & Admin Link */}
          <div className="flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
            <p>© {new Date().getFullYear()} FECAE Redesign Demo. All rights reserved.</p>
            
            {/* The Admin Link - Now highly visible */}
            <Link to="/admin/login" className="flex items-center bg-brand-800 px-3 py-1.5 rounded hover:bg-brand-700 hover:text-white transition-colors border border-brand-700" title="Administrator Portal">
              <Lock className="w-3 h-3 mr-2" /> Admin Portal
            </Link>
          </div>

          {/* Right Side: Legal Links */}
          <div className="flex space-x-4">
            <span>Privacy Policy (Demo)</span>
            <span>Accessibility (Demo)</span>
          </div>
          
        </div>
      </Container>
    </footer>
  );
}
