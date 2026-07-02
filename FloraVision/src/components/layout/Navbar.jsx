import { useState } from 'react';
import { NAV_LINKS } from '../../lib/constants';
import Logo from '../ui/Logo';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-transparent">
      <div className="max-w-7xl mx-auto px-4 lg:px-10 sm:px-6">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <a href="#home" className="shrink-0" id="navbar-logo">
            <Logo iconSize="h-8 w-8 sm:h-10 sm:w-10" textSize="text-xl sm:text-2xl " />
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-10" id="navbar-links">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="relative text-[22px] font-hand-patrick text-text-secondary hover:text-text-primary
                  flex items-center gap-1.5 transition-colors duration-300
                  after:content-[''] after:absolute after:bottom-[-2px] after:left-0 after:w-0
                  after:h-[2px] after:bg-gold after:transition-all after:duration-300
                  hover:after:w-full"
              >
                {link.label}
                {link.hasDropdown && (
                  <svg className="w-3 h-3 fill-current self-center mt-[4px]" viewBox="0 0 24 24">
                    <path d="M7 10l5 5 5-5H7z" />
                  </svg>
                )}
              </a>
            ))}
          </div>

          {/* Right Icons */}
          <div className=" flex items-center gap-2 sm:gap-4" id="navbar-actions">
            <button className="text-text-secondary hover:text-text-primary transition-colors duration-300 p-2 cursor-pointer" aria-label="Search">
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="10.5" cy="10.5" r="6.5" />
                <line x1="15.5" y1="15.5" x2="20" y2="20" />
              </svg>
            </button>
            <button className="text-text-secondary hover:text-text-primary transition-colors duration-300 p-2 relative cursor-pointer" aria-label="Shopping bag">
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M8 9C8 6.5 9.8 4.5 12 4.5C14.2 4.5 16 6.5 16 9" />
                <path d="M5 9H19L17.8 19C17.6 20.1 16.7 21 15.6 21H8.4C7.3 21 6.4 20.1 6.2 19L5 9Z" />
                <path d="M10 12C10 13.1 10.9 14 12 14C13.1 14 14 13.1 14 12" />
              </svg>
            </button>
            <button
              className=" text-text-secondary hover:text-text-primary transition-colors duration-300 p-2 cursor-pointer"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMenuOpen ? (
                <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                  <line x1="5" y1="5" x2="19" y2="19" />
                  <line x1="19" y1="5" x2="5" y2="19" />
                </svg>
              ) : (
                <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                  <line x1="4" y1="8" x2="20" y2="8" />
                  <line x1="10" y1="14" x2="20" y2="14" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`md:hidden transition-all duration-300 overflow-hidden ${isMenuOpen ? 'max-h-80 opacity-100' : 'max-h-0 opacity-0'}`}>
        <div className="px-6 pb-6 space-y-4 bg-primary/95 backdrop-blur-2xl border-t border-white/5">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="block font-hand-patrick text-xl text-text-secondary hover:text-text-primary py-2 transition-colors duration-300"
              onClick={() => setIsMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}
