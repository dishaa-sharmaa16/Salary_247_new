import React from 'react';
import { Phone, Mail, MapPin, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white" data-testid="footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4" data-testid="footer-company">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-orange-500 rounded-xl flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-lg">₹</span>
              </div>
              <h3 className="text-xl font-bold">
                <span className="text-white">Salary </span>
                <span className="text-orange-500">24X7</span>
              </h3>
            </div>
            <p className="text-gray-400 text-sm">
              Providing instant loans to salaried professionals with minimal documentation and transparent terms.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-8 h-8 bg-gray-700 hover:bg-orange-500 rounded-full flex items-center justify-center transition-all" data-testid="social-facebook">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 bg-gray-700 hover:bg-orange-500 rounded-full flex items-center justify-center transition-all" data-testid="social-twitter">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 bg-gray-700 hover:bg-orange-500 rounded-full flex items-center justify-center transition-all" data-testid="social-linkedin">
                <Linkedin className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 bg-gray-700 hover:bg-orange-500 rounded-full flex items-center justify-center transition-all" data-testid="social-instagram">
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div data-testid="footer-quick-links">
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="/" className="text-gray-400 hover:text-orange-500 transition-colors" data-testid="footer-link-home">Home</a></li>
              <li><a href="/about" className="text-gray-400 hover:text-orange-500 transition-colors" data-testid="footer-link-about">About Us</a></li>
              <li><a href="/how-it-works" className="text-gray-400 hover:text-orange-500 transition-colors" data-testid="footer-link-how-it-works">How It Works</a></li>
              <li><a href="/faq" className="text-gray-400 hover:text-orange-500 transition-colors" data-testid="footer-link-faq">FAQ</a></li>
              <li><a href="/contact" className="text-gray-400 hover:text-orange-500 transition-colors" data-testid="footer-link-contact">Contact</a></li>
            </ul>
          </div>

          {/* Services */}
          <div data-testid="footer-services">
            <h4 className="text-lg font-semibold mb-4">Our Services</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-400 hover:text-orange-500 transition-colors">Personal Loans</a></li>
              <li><a href="#" className="text-gray-400 hover:text-orange-500 transition-colors">Salary Advance</a></li>
              <li><a href="#" className="text-gray-400 hover:text-orange-500 transition-colors">Emergency Loans</a></li>
              <li><a href="#" className="text-gray-400 hover:text-orange-500 transition-colors">EMI Calculator</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div data-testid="footer-contact">
            <h4 className="text-lg font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <Phone className="w-5 h-5 text-orange-500 mt-0.5" />
                <span className="text-gray-400 text-sm">+91 1800-123-4567</span>
              </li>
              <li className="flex items-start space-x-3">
                <Mail className="w-5 h-5 text-orange-500 mt-0.5" />
                <span className="text-gray-400 text-sm">support@salary247.in</span>
              </li>
              <li className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-orange-500 mt-0.5" />
                <span className="text-gray-400 text-sm">Mumbai, Maharashtra, India</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0" data-testid="footer-bottom">
          <p className="text-gray-400 text-sm">© 2025 Salary 24X7. All rights reserved.</p>
          <div className="flex space-x-6 text-sm">
            <a href="#" className="text-gray-400 hover:text-orange-500 transition-colors">Privacy Policy</a>
            <a href="#" className="text-gray-400 hover:text-orange-500 transition-colors">Terms of Service</a>
            <a href="#" className="text-gray-400 hover:text-orange-500 transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;