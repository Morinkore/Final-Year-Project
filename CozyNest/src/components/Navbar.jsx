import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const { isAuthenticated, user, logout } = useAuth();

  const isHome = location.pathname === '/';

  const navLinks = [
    { name: 'HOME', href: '#' },
    { name: 'ACCOMMODATION', href: '#accommodation' },
    { name: 'FACILITIES', href: '#facilities' },
    { name: 'REVIEWS', href: '#reviews' },
    { name: 'ABOUT US', href: '#about' },
    { name: 'CONTACT', href: '#contact' },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full bg-black/60 backdrop-blur-md shadow-lg z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex-shrink-0">
            <img 
              src="/images/Logo-nb.png" 
              alt="Cozy Nest Logo" 
              className="h-12 w-auto"
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {isHome ? (
              navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-white text-sm font-medium hover:text-[#DDB984] transition-colors duration-300"
                >
                  {link.name}
                </a>
              ))
            ) : (
              <>
                <Link to="/" className="text-white text-sm font-medium hover:text-[#DDB984] transition-colors">
                  HOME
                </Link>
                <Link to="/#accommodation" className="text-white text-sm font-medium hover:text-[#DDB984] transition-colors">
                  ACCOMMODATION
                </Link>
                <Link to="/#facilities" className="text-white text-sm font-medium hover:text-[#DDB984] transition-colors">
                  FACILITIES
                </Link>
                <Link to="/#about" className="text-white text-sm font-medium hover:text-[#DDB984] transition-colors">
                  ABOUT US
                </Link>
                <Link to="/#contact" className="text-white text-sm font-medium hover:text-[#DDB984] transition-colors">
                  CONTACT
                </Link>
              </>
            )}
          </div>

          {/* Right side buttons */}
          <div className="hidden md:flex items-center space-x-4">
            {isAuthenticated ? (
              <>
                <span className="text-white text-sm">Hi, {user?.fullname}</span>
                {user?.role === 'admin' && (
                  <Link 
                    to="/admin" 
                    className="text-white text-sm font-medium hover:text-[#DDB984] transition-colors"
                  >
                    ADMIN
                  </Link>
                )}
                <button
                  onClick={logout}
                  className="text-white text-sm font-medium hover:text-[#DDB984] transition-colors"
                >
                  LOGOUT
                </button>
              </>
            ) : (
              <>
                <Link 
                  to="/login" 
                  className="text-white text-sm font-medium hover:text-[#DDB984] transition-colors"
                >
                  LOG IN
                </Link>
                <Link 
                  to="/register" 
                  className="bg-[#DDB984] text-white px-6 py-2 text-sm font-medium hover:bg-[#B48458] transition-colors"
                >
                  REGISTER
                </Link>
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden text-white p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-[#DFBB73]">
          <div className="px-4 pt-2 pb-4 space-y-2">
            <Link
              to="/"
              className="block px-3 py-2 text-white font-medium hover:bg-[#B48458]"
              onClick={() => setIsMenuOpen(false)}
            >
              Home
            </Link>
            <Link
              to="/#accommodation"
              className="block px-3 py-2 text-white font-medium hover:bg-[#B48458]"
              onClick={() => setIsMenuOpen(false)}
            >
              Accommodation
            </Link>
            <Link
              to="/#facilities"
              className="block px-3 py-2 text-white font-medium hover:bg-[#B48458]"
              onClick={() => setIsMenuOpen(false)}
            >
              Facilities
            </Link>
            <Link
              to="/#about"
              className="block px-3 py-2 text-white font-medium hover:bg-[#B48458]"
              onClick={() => setIsMenuOpen(false)}
            >
              About Us
            </Link>
            <Link
              to="/#contact"
              className="block px-3 py-2 text-white font-medium hover:bg-[#B48458]"
              onClick={() => setIsMenuOpen(false)}
            >
              Contact
            </Link>
            <Link
              to="/login"
              className="block px-3 py-2 text-white font-medium hover:bg-[#B48458]"
              onClick={() => setIsMenuOpen(false)}
            >
              Log In
            </Link>
            <Link
              to="/register"
              className="block px-3 py-2 text-white font-medium hover:bg-[#B48458]"
              onClick={() => setIsMenuOpen(false)}
            >
              Register
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
