"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const isHomePage = pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  const navbarBgColor = !isHomePage || isScrolled || isMobileMenuOpen
    ? 'bg-white shadow-md py-4' 
    : 'bg-transparent py-6';

  const textColor = !isHomePage || isScrolled || isMobileMenuOpen
    ? 'text-emerald-900' 
    : 'text-white';

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Journeys', href: '/journeys' },
    { name: 'Impact', href: '/#calculator' }, // Anchor link ke kalkulator
    { name: 'About', href: '/about' },
  ];

  return (
    <nav className={`fixed w-full z-[100] transition-all duration-500 px-6 md:px-12 flex justify-between items-center ${navbarBgColor}`}>
      
      {/* LOGO */}
      <Link href="/" className={`font-serif font-bold text-xl md:text-2xl tracking-tighter z-[110] ${textColor}`}>
        EKOTIFA
      </Link>

      {/* DESKTOP MENU */}
      <div className="hidden md:flex gap-10 items-center">
        {navLinks.map((link) => (
          <Link 
            key={link.name}
            href={link.href} 
            className={`text-[10px] font-bold tracking-[0.2em] uppercase transition-all duration-500 hover:opacity-70 ${textColor}`}
          >
            {link.name}
          </Link>
        ))}
        <Link 
          href="/journeys" 
          className={`px-6 py-2 rounded-full text-[10px] font-bold transition-all duration-500 ${
            !isHomePage || isScrolled ? 'bg-emerald-800 text-white' : 'bg-white text-emerald-900'
          }`}
        >
          BOOK NOW
        </Link>
      </div>

      {/* MOBILE HAMBURGER */}
      <button 
        className={`md:hidden z-[110] p-2 ${textColor}`}
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
      >
        <div className={`w-6 h-0.5 mb-1.5 transition-all bg-current ${isMobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></div>
        <div className={`w-6 h-0.5 mb-1.5 transition-all bg-current ${isMobileMenuOpen ? 'opacity-0' : ''}`}></div>
        <div className={`w-6 h-0.5 transition-all bg-current ${isMobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></div>
      </button>

      {/* MOBILE OVERLAY */}
      <div className={`fixed inset-0 bg-white transition-all duration-500 ease-in-out flex flex-col items-center justify-center gap-8 z-[105] md:hidden ${
        isMobileMenuOpen ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0'
      }`}>
        {navLinks.map((link) => (
          <Link 
            key={link.name}
            href={link.href} 
            className="text-2xl font-serif text-emerald-900 italic"
          >
            {link.name}
          </Link>
        ))}
        <Link 
          href="/journeys" 
          className="bg-emerald-800 text-white px-10 py-4 rounded-full font-bold"
        >
          BOOK NOW
        </Link>
      </div>
    </nav>
  );
}