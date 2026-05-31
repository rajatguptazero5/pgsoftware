import { Link } from 'react-router-dom';
import { Sun, MapPin, Phone, Mail, Clock } from 'lucide-react';

const Footer = () => {
  const quickLinks = [
    { path: '/', label: 'Home' },
    { path: '/rooms', label: 'Rooms & Pricing' },
    { path: '/amenities', label: 'Amenities' },
    { path: '/gallery', label: 'Gallery' },
    { path: '/rules', label: 'Rules & Policies' },
    { path: '/contact', label: 'Contact' },
  ];

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-primary-500 rounded-lg flex items-center justify-center">
                <Sun className="w-6 h-6 text-white" />
              </div>
              <div>
                <span className="text-xl font-bold text-white">Sunrise</span>
                <span className="text-xl font-bold text-primary-400"> PG</span>
              </div>
            </Link>
            <p className="text-sm text-gray-400 leading-relaxed">
              Your home away from home. Experience comfortable living with modern
              amenities in a safe and welcoming environment.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-sm text-gray-400 hover:text-primary-400 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary-400 shrink-0 mt-0.5" />
                <span className="text-sm text-gray-400">
                  12, MG Road, Sector 15, Noida, UP
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-primary-400 shrink-0" />
                <a
                  href="tel:+919876543210"
                  className="text-sm text-gray-400 hover:text-primary-400 transition-colors"
                >
                  +91 98765 43210
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-primary-400 shrink-0" />
                <a
                  href="mailto:info@sunrisepg.com"
                  className="text-sm text-gray-400 hover:text-primary-400 transition-colors"
                >
                  info@sunrisepg.com
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-primary-400 shrink-0" />
                <span className="text-sm text-gray-400">
                  Mon - Sat: 9AM - 8PM
                </span>
              </li>
            </ul>
          </div>

          {/* Room Types */}
          <div>
            <h3 className="text-white font-semibold mb-4">Room Options</h3>
            <ul className="space-y-2">
              <li className="text-sm text-gray-400">Single Occupancy</li>
              <li className="text-sm text-gray-400">Double Sharing</li>
              <li className="text-sm text-gray-400">Triple Sharing</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-sm text-gray-500">
            &copy; {new Date().getFullYear()} Sunrise PG. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
