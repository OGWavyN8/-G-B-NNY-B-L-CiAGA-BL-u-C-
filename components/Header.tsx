
import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';

const NavLinks = [
  { name: 'Feed', path: '/' },
  { name: 'Bio', path: '/bio' },
  { name: 'Gallery', path: '/gallery' },
  { name: 'Quotes', path: '/quotes' },
  { name: 'Music', path: '/music' },
  { name: 'Social', path: '/social' },
  { name: 'AI', path: '/ai-training' },
  { name: 'Fashion', path: '/fashion' },
  { name: 'Store', path: '/store' },
  { name: 'Journey', path: '/journey' },
  { name: 'Creator', path: '/creator' },
];

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const activeLinkClass = 'text-brand-cyan';
  const inactiveLinkClass = 'hover:text-brand-cyan transition-colors duration-300';

  return (
    <header className="bg-brand-card/80 backdrop-blur-sm sticky top-0 z-50 shadow-lg shadow-brand-cyan/10">
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex-shrink-0">
            <NavLink to="/" className="font-display font-bold text-white tracking-wider flex items-center text-lg sm:text-xl md:text-2xl">
              <span>⨀G BΞNNY</span>
              <span className="ml-2 hidden sm:inline">BᾱLξΠCiAGA BLᾱuΠCØ™️</span>
            </NavLink>
          </div>
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              {NavLinks.map((link) => (
                <NavLink
                  key={link.name}
                  to={link.path}
                  end={link.path === '/'}
                  className={({ isActive }) => 
                    `${isActive ? activeLinkClass : inactiveLinkClass} px-3 py-2 rounded-md text-sm font-medium`
                  }
                >
                  {link.name}
                </NavLink>
              ))}
            </div>
          </div>
          <div className="-mr-2 flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              type="button"
              className="bg-gray-800 inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-white"
              aria-controls="mobile-menu"
              aria-expanded="false"
            >
              <span className="sr-only">Open main menu</span>
              {isOpen ? (
                <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
              ) : (
                <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" /></svg>
              )}
            </button>
          </div>
        </div>
      </nav>

      {isOpen && (
        <div className="md:hidden" id="mobile-menu">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {NavLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                end={link.path === '/'}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  `block px-3 py-2 rounded-md text-base font-medium ${
                    isActive
                      ? `${activeLinkClass} bg-gray-900`
                      : `text-gray-300 ${inactiveLinkClass}`
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;