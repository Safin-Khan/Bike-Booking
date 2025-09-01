import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, Youtube } from 'lucide-react';
const Footer = () => {
  return <footer className="bg-gray-900 text-gray-300 pt-12 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center mb-4">
              <span className="text-2xl font-bold text-red-600">GPX</span>
              <span className="text-2xl font-bold text-yellow-500 ml-1">
                DEMON
              </span>
            </div>
            <p className="text-sm mb-4">
              Experience the thrill of riding with the all-new GPX Demon GR250R.
              Unleash the power of 29 BHP with advanced features and aggressive
              styling.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-white">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-white">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-white">
                <Twitter size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-white">
                <Youtube size={20} />
              </a>
            </div>
          </div>
          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-4 text-white">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="hover:text-yellow-500 transition-colors duration-200">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/specs" className="hover:text-yellow-500 transition-colors duration-200">
                  Specifications
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="hover:text-yellow-500 transition-colors duration-200">
                  Gallery
                </Link>
              </li>
              <li>
                <Link to="/pricing" className="hover:text-yellow-500 transition-colors duration-200">
                  Pricing
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-yellow-500 transition-colors duration-200">
                  About
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-yellow-500 transition-colors duration-200">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
          {/* Support */}
          <div>
            <h3 className="text-lg font-bold mb-4 text-white">Support</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="hover:text-yellow-500 transition-colors duration-200">
                  Dealer Locator
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-yellow-500 transition-colors duration-200">
                  Service Centers
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-yellow-500 transition-colors duration-200">
                  Warranty Information
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-yellow-500 transition-colors duration-200">
                  Parts & Accessories
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-yellow-500 transition-colors duration-200">
                  Owner's Manual
                </a>
              </li>
            </ul>
          </div>
          {/* Contact */}
          <div>
            <h3 className="text-lg font-bold mb-4 text-white">Contact Us</h3>
            <address className="not-italic">
              <p className="mb-2">GPX Motorcycle Co., Ltd.</p>
              <p className="mb-2">123 Motorsport Avenue</p>
              <p className="mb-2">Bangkok, Thailand</p>
              <p className="mb-4">10110</p>
              <p className="mb-2">Phone: +66 2 123 4567</p>
              <p>Email: info@gpxdemon.com</p>
            </address>
          </div>
        </div>
        <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} GPX Motorcycle Co., Ltd. All
            rights reserved.
          </p>
          <div className="flex space-x-4 text-sm">
            <a href="#" className="hover:text-yellow-500 transition-colors duration-200">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-yellow-500 transition-colors duration-200">
              Terms of Service
            </a>
            <a href="#" className="hover:text-yellow-500 transition-colors duration-200">
              Cookie Policy
            </a>
          </div>
        </div>
      </div>
    </footer>;
};
export default Footer;