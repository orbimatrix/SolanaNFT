'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/20 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-r from-purple-400 to-blue-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">S</span>
            </div>
            <span className="text-white font-bold text-xl">SolanaNFT</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6 lg:space-x-8">
            <Link href="/about" className="text-white hover:text-purple-300 transition-colors text-sm lg:text-base">
              About Us
            </Link>
            <Link href="/signup" className="text-white hover:text-purple-300 transition-colors text-sm lg:text-base">
              Sign Up
            </Link>
            <Link href="/contact" className="text-white hover:text-purple-300 transition-colors text-sm lg:text-base">
              Contact
            </Link>
            <Link href="/login" className="bg-green-500 hover:bg-green-600 text-white px-4 lg:px-6 py-2 rounded-lg transition-colors text-sm lg:text-base font-medium">
              Connect Wallet
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden text-white p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle mobile menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden bg-black/95 backdrop-blur-md border-t border-white/10">
            <div className="px-2 pt-2 pb-3 space-y-1">
              <Link 
                href="/about" 
                className="block px-3 py-3 text-white hover:text-purple-300 transition-colors rounded-lg hover:bg-white/10"
                onClick={() => setIsMenuOpen(false)}
              >
                About Us
              </Link>
              <Link 
                href="/signup" 
                className="block px-3 py-3 text-white hover:text-purple-300 transition-colors rounded-lg hover:bg-white/10"
                onClick={() => setIsMenuOpen(false)}
              >
                Sign Up
              </Link>
              <Link 
                href="/contact" 
                className="block px-3 py-3 text-white hover:text-purple-300 transition-colors rounded-lg hover:bg-white/10"
                onClick={() => setIsMenuOpen(false)}
              >
                Contact
              </Link>
              <Link 
                href="/login" 
                className="block px-3 py-3 bg-green-500 hover:bg-green-600 text-white rounded-lg transition-colors font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                Connect Wallet
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
