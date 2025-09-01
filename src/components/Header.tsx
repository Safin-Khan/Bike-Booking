import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { MenuIcon, XIcon } from 'lucide-react';
const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const navigation = [{
    name: 'Home',
    path: '/'
  }, {
    name: 'Specs',
    path: '/specs'
  }, {
    name: 'Gallery',
    path: '/gallery'
  }, {
    name: 'Pricing',
    path: '/pricing'
  }, {
    name: 'About',
    path: '/about'
  }, {
    name: 'Contact',
    path: '/contact'
  }];
  const isActive = (path: string) => {
    return location.pathname === path;
  };
  return <header className="sticky top-0 z-50 bg-black border-b border-red-600">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center">
            <span className="text-2xl font-bold text-red-600">GPX</span>
            <span className="text-2xl font-bold text-yellow-500 ml-1">
              DEMON
            </span>
          </Link>
          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            {navigation.map(item => <Link key={item.name} to={item.path} className={`text-sm uppercase font-bold tracking-wider transition-colors duration-200 hover:text-yellow-500 ${isActive(item.path) ? 'text-red-600' : 'text-gray-300'}`}>
                {item.name}
              </Link>)}
          </nav>
          {/* Pre-order button */}
          <div className="hidden md:block">
            <Link to="/pricing" className="bg-red-600 hover:bg-red-700 text-white py-2 px-6 rounded-sm font-bold transition-colors duration-200">
              Pre-Order Now
            </Link>
          </div>
          {/* Mobile menu button */}
          <div className="md:hidden">
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-gray-300 hover:text-white focus:outline-none">
              {isMenuOpen ? <XIcon className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
            </button>
          </div>
        </div>
        {/* Mobile Navigation */}
        {isMenuOpen && <nav className="md:hidden mt-4 space-y-3 pb-3">
            {navigation.map(item => <Link key={item.name} to={item.path} className={`block text-sm uppercase font-bold tracking-wider transition-colors duration-200 hover:text-yellow-500 ${isActive(item.path) ? 'text-red-600' : 'text-gray-300'}`} onClick={() => setIsMenuOpen(false)}>
                {item.name}
              </Link>)}
            <Link to="/pricing" className="block bg-red-600 hover:bg-red-700 text-white py-2 px-6 rounded-sm font-bold transition-colors duration-200 text-center mt-4" onClick={() => setIsMenuOpen(false)}>
              Pre-Order Now
            </Link>
          </nav>}
      </div>
    </header>;
};
export default Header;