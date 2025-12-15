import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { Link, useLocation } from 'react-router-dom';

export const Navbar: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  const navLinks = [
    { to: '/', label: 'HOME' },
    { to: '/services', label: 'SERVICES' },
    { to: '/about', label: 'ABOUT' },
    { to: '/contact', label: 'CONTACT' },
  ];

  return createPortal(
    <>
      <nav className="fixed top-8 left-4 md:left-8 z-[2000] flex items-center gap-0">
        {/* Logo */}
        <Link to="/" className="bg-foreground text-background h-[34px] px-3 border border-foreground flex items-center justify-center">
          <span className="text-[13px] font-bold tracking-tight">FLUX</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`relative overflow-hidden h-[34px] px-3 flex items-center text-[11px] font-medium uppercase border border-l-0 border-foreground leading-none group ${
                isActive(link.to) ? 'bg-volt text-foreground' : 'bg-background text-foreground'
              }`}
            >
              <span className="relative z-10">{link.label}</span>
              {!isActive(link.to) && (
                <span className="absolute inset-0 bg-volt translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out"></span>
              )}
            </Link>
          ))}
        </div>

        {/* Mobile Navigation - Full Screen */}
        {isMobileMenuOpen && (
          <div className="md:hidden fixed inset-0 z-[3000] flex flex-col animate-in slide-in-from-top duration-300">
            {/* Close header */}
            <div className="bg-foreground flex items-center justify-center py-16 animate-in fade-in duration-500">
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-background text-[11px] font-medium uppercase tracking-wider"
              >
                CLOSE
              </button>
            </div>

            {/* Menu items */}
            <div className="flex-1 flex flex-col bg-background">
              {navLinks.map((link, index) => (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`flex-1 flex items-center justify-center text-[17px] font-medium uppercase border-b border-foreground tracking-[-0.34px] animate-fade-in ${
                    isActive(link.to) ? 'bg-volt text-foreground' : 'text-foreground'
                  }`}
                  style={{ animationDelay: `${0.1 + index * 0.1}s`, animationFillMode: 'both' }}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Menu Button - Mobile Only */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden relative overflow-hidden bg-background text-foreground h-[34px] px-3 border border-l-0 border-foreground flex items-center justify-center text-[11px] font-medium uppercase leading-none group"
        >
          <span className="relative z-10">MENU</span>
          <span className="absolute inset-0 bg-volt translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out"></span>
        </button>
      </nav>
    </>,
    document.body
  );
};
