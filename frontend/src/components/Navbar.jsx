import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="bg-white/80 backdrop-blur-md border-b border-gray-200 sticky top-0 z-50 shadow-sm" data-testid="main-navigation">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2" data-testid="logo">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-orange-500 rounded-xl flex items-center justify-center shadow-lg">
              <span className="text-white font-bold text-xl">₹</span>
            </div>
            <div>
              <h1 className="text-2xl font-bold">
                <span className="text-gray-800">Salary </span>
                <span className="bg-gradient-to-r from-orange-500 to-orange-600 bg-clip-text text-transparent">24X7</span>
              </h1>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center space-x-8">
            <Link
              to="/"
              className={`font-medium transition-colors ${
                isActive('/') ? 'text-orange-500' : 'text-gray-700 hover:text-orange-500'
              }`}
              data-testid="nav-home"
            >
              Home
            </Link>
            <Link
              to="/about"
              className={`font-medium transition-colors ${
                isActive('/about') ? 'text-orange-500' : 'text-gray-700 hover:text-orange-500'
              }`}
              data-testid="nav-about"
            >
              About
            </Link>
            <Link
              to="/how-it-works"
              className={`font-medium transition-colors ${
                isActive('/how-it-works') ? 'text-orange-500' : 'text-gray-700 hover:text-orange-500'
              }`}
              data-testid="nav-how-it-works"
            >
              How It Works
            </Link>
            <Link
              to="/faq"
              className={`font-medium transition-colors ${
                isActive('/faq') ? 'text-orange-500' : 'text-gray-700 hover:text-orange-500'
              }`}
              data-testid="nav-faq"
            >
              FAQ
            </Link>
            <Link
              to="/contact"
              className={`font-medium transition-colors ${
                isActive('/contact') ? 'text-orange-500' : 'text-gray-700 hover:text-orange-500'
              }`}
              data-testid="nav-contact"
            >
              Contact
            </Link>
            <Button
              className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white px-6 py-2 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
              data-testid="nav-apply-now-button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            >
              Apply Now
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 text-gray-700 hover:text-orange-500 transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            data-testid="mobile-menu-button"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200" data-testid="mobile-menu">
            <div className="flex flex-col space-y-4">
              <Link
                to="/"
                className={`font-medium transition-colors px-4 ${
                  isActive('/') ? 'text-orange-500' : 'text-gray-700 hover:text-orange-500'
                }`}
                onClick={() => setMobileMenuOpen(false)}
                data-testid="mobile-nav-home"
              >
                Home
              </Link>
              <Link
                to="/about"
                className={`font-medium transition-colors px-4 ${
                  isActive('/about') ? 'text-orange-500' : 'text-gray-700 hover:text-orange-500'
                }`}
                onClick={() => setMobileMenuOpen(false)}
                data-testid="mobile-nav-about"
              >
                About
              </Link>
              <Link
                to="/how-it-works"
                className={`font-medium transition-colors px-4 ${
                  isActive('/how-it-works') ? 'text-orange-500' : 'text-gray-700 hover:text-orange-500'
                }`}
                onClick={() => setMobileMenuOpen(false)}
                data-testid="mobile-nav-how-it-works"
              >
                How It Works
              </Link>
              <Link
                to="/faq"
                className={`font-medium transition-colors px-4 ${
                  isActive('/faq') ? 'text-orange-500' : 'text-gray-700 hover:text-orange-500'
                }`}
                onClick={() => setMobileMenuOpen(false)}
                data-testid="mobile-nav-faq"
              >
                FAQ
              </Link>
              <Link
                to="/contact"
                className={`font-medium transition-colors px-4 ${
                  isActive('/contact') ? 'text-orange-500' : 'text-gray-700 hover:text-orange-500'
                }`}
                onClick={() => setMobileMenuOpen(false)}
                data-testid="mobile-nav-contact"
              >
                Contact
              </Link>
              <div className="px-4">
                <Button
                  className="w-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white px-6 py-2 rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
                  data-testid="mobile-nav-apply-now-button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                >
                  Apply Now
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;