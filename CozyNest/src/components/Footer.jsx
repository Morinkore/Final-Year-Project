import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Linkedin, MapPin, Phone, Mail } from 'lucide-react';

function Footer() {
  return (
    <footer id="contact" className="bg-[#1a1a2e] text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-[#b48458] text-xl font-semibold mb-4">Cozy Nest</h3>
            <p className="text-gray-400 mb-6 text-sm leading-relaxed">
              Your journey begins here. We provide the best hotel booking experience with comfort and luxury at heart.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-[#DFBB73] hover:text-[#b48458] transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-[#DFBB73] hover:text-[#b48458] transition-colors">
                <Twitter size={20} />
              </a>
              <a href="#" className="text-[#DFBB73] hover:text-[#b48458] transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-[#DFBB73] hover:text-[#b48458] transition-colors">
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="text-center">
            <h3 className="text-[#b48458] text-xl font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-[#b48458] hover:text-[#DDB984] transition-colors text-sm">
                  Home
                </Link>
              </li>
              <li>
                <a href="#accommodation" className="text-[#b48458] hover:text-[#DDB984] transition-colors text-sm">
                  Accommodation
                </a>
              </li>
              <li>
                <a href="#about" className="text-[#b48458] hover:text-[#DDB984] transition-colors text-sm">
                  About Us
                </a>
              </li>
              <li>
                <a href="#contact" className="text-[#b48458] hover:text-[#DDB984] transition-colors text-sm">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="text-right">
            <h3 className="text-[#b48458] text-xl font-semibold mb-4">Contact Us</h3>
            <div className="space-y-3">
              <p className="text-gray-400 text-sm flex items-center justify-end gap-2">
                <MapPin size={16} className="text-[#b48458]" />
                123 Hotel St, Metropolis, USA
              </p>
              <p className="text-gray-400 text-sm flex items-center justify-end gap-2">
                <Phone size={16} className="text-[#b48458]" />
                +1 (123) 456-7890
              </p>
              <p className="text-gray-400 text-sm flex items-center justify-end gap-2">
                <Mail size={16} className="text-[#b48458]" />
                info@cozynest.com
              </p>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-800 mt-10 pt-6 text-center">
          <p className="text-gray-500 text-sm">&copy; 2025 CozyNest. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
