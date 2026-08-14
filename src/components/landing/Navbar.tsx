"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import logo from "../../../public/logo.png";

export function Navbar({ hasSession }: { hasSession: boolean }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Product", href: "#product" },
    { name: "Features", href: "#features" },
    { name: "How it Works", href: "#how-it-works" },
    { name: "Teams", href: "#teams" },
    { name: "Pricing", href: "#pricing" },
    { name: "Resources", href: "#resources" },
  ];

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? "bg-white/80 backdrop-blur-md border-b border-stone-200 py-3 shadow-xs" 
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        
        {/* Logo */}
        <Link href="/" className="relative flex items-center shrink-0">
          <Image 
            src={logo} 
            alt="Revotic TMS Logo" 
            width={120}
            height={32}
            className="h-8 w-auto object-contain"
            unoptimized
          />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              href={link.href}
              className="text-sm font-semibold text-stone-600 hover:text-indigo-600 transition-colors"
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center space-x-4 shrink-0">
          {hasSession ? (
            <Link 
              href="/dashboard"
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-full text-sm font-bold shadow-sm shadow-indigo-600/20 transition-all hover:-translate-y-0.5 active:scale-95"
            >
              Go to Dashboard
            </Link>
          ) : (
            <>
              <Link 
                href="/login"
                className="text-sm font-bold text-stone-700 hover:text-indigo-600 transition-colors"
              >
                Log in
              </Link>
              <Link 
                href="/login"
                className="bg-[#1B0C4D] hover:bg-indigo-900 text-white px-5 py-2.5 rounded-full text-sm font-bold shadow-sm shadow-[#1B0C4D]/20 transition-all hover:-translate-y-0.5 active:scale-95"
              >
                Get Started
              </Link>
            </>
          )}
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden p-2 text-stone-600"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>

      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-white border-b border-stone-200 shadow-lg py-4 px-6 flex flex-col space-y-4">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="text-base font-semibold text-stone-700 hover:text-indigo-600"
            >
              {link.name}
            </Link>
          ))}
          <div className="pt-4 border-t border-stone-100 flex flex-col space-y-3">
            {hasSession ? (
              <Link 
                href="/dashboard"
                className="w-full text-center bg-indigo-600 text-white px-5 py-3 rounded-full text-sm font-bold"
              >
                Go to Dashboard
              </Link>
            ) : (
              <>
                <Link 
                  href="/login"
                  className="w-full text-center text-sm font-bold text-stone-700 py-2"
                >
                  Log in
                </Link>
                <Link 
                  href="/login"
                  className="w-full text-center bg-[#1B0C4D] text-white px-5 py-3 rounded-full text-sm font-bold"
                >
                  Get Started
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
