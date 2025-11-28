'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <nav className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"></path>
              </svg>
            </div>
            <div>
              <div className="text-xl font-bold text-dark">IngredientsHub</div>
              <div className="text-xs text-gray-500">B2B Marketplace</div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-gray-700 hover:text-primary font-medium transition">
              Home
            </Link>
            <Link href="/categories" className="text-gray-700 hover:text-primary font-medium transition">
              Categories
            </Link>
            <Link href="/certifications" className="text-gray-700 hover:text-primary font-medium transition">
              Certifications
            </Link>
            <Link href="/search" className="text-gray-700 hover:text-primary font-medium transition">
              Search
            </Link>
          </div>

          {/* CTA Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            <button className="px-5 py-2.5 text-primary border border-primary rounded-lg font-medium hover:bg-blue-50 transition">
              Sign In
            </button>
            <button className="px-5 py-2.5 bg-primary text-white rounded-lg font-medium hover:bg-blue-900 transition">
              List Your Products
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-gray-100"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path>
            </svg>
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200">
          <div className="p-6 flex flex-col space-y-4">
            <Link href="/" className="text-lg font-medium text-gray-700 hover:text-primary py-2">
              Home
            </Link>
            <Link href="/categories" className="text-lg font-medium text-gray-700 hover:text-primary py-2">
              Categories
            </Link>
            <Link href="/certifications" className="text-lg font-medium text-gray-700 hover:text-primary py-2">
              Certifications
            </Link>
            <Link href="/search" className="text-lg font-medium text-gray-700 hover:text-primary py-2">
              Search
            </Link>
            <hr className="my-4" />
            <button className="px-5 py-3 text-primary border border-primary rounded-lg font-medium text-center">
              Sign In
            </button>
            <button className="px-5 py-3 bg-primary text-white rounded-lg font-medium text-center">
              List Your Products
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
