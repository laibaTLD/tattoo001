"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

interface NavbarProps {
  businessName?: string;
  logoImage?: string;
  themeData?: {
    primaryColor: string;
    secondaryColor: string;
  };
  phoneNumber?: string;
}

export default function Navbar({
  businessName = "Business",
  logoImage,
  themeData,
  phoneNumber,
}: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav
      className="fixed top-0 left-0 w-full z-50 backdrop-blur-md"
      style={{
        background:
          "linear-gradient(180deg, color-mix(in srgb, var(--color-primary-dark) 65%, transparent) 0%, color-mix(in srgb, var(--color-primary-dark) 35%, transparent) 60%, transparent 100%)",
        borderBottom: "1px solid color-mix(in srgb, var(--color-white) 6%, transparent)",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link href="/" className="flex-shrink-0">
              {logoImage ? (
                <div className="flex items-center gap-5">
                  <Image
                    src={logoImage}
                    alt={`${businessName} Logo`}
                    width={200}
                    height={40}
                    className="h-10 w-auto max-w-[200px] object-contain"
                    priority
                  />
                  <h1 className="font-bold md:block hidden text-2xl uppercase tracking-wider" style={{ color: 'var(--color-white)' }}>
                    {businessName}
                  </h1>
                </div>
              ) : (
                <span className="md:text-2xl font-bold uppercase tracking-wider" style={{ color: 'var(--color-white)' }}>
                  {businessName}
                </span>
              )}
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-10">
            <Link
              href="#home"
              className="transition-colors font-semibold uppercase tracking-wider opacity-90 hover:opacity-100"
              style={{ color: 'var(--color-white)' }}
            >
              Home
            </Link>
            <Link
              href="#about"
              className="transition-colors font-semibold uppercase tracking-wider opacity-90 hover:opacity-100"
              style={{ color: 'var(--color-white)' }}
            >
              About
            </Link>
            <Link
              href="#services"
              className="transition-colors font-semibold uppercase tracking-wider opacity-90 hover:opacity-100"
              style={{ color: 'var(--color-white)' }}
            >
              Services
            </Link>
            <Link
              href="#testimonials"
              className="transition-colors font-semibold uppercase tracking-wider opacity-90 hover:opacity-100"
              style={{ color: 'var(--color-white)' }}
            >
              Testimonials
            </Link>
            <Link
              href="#contact"
              className="transition-colors font-semibold uppercase tracking-wider opacity-90 hover:opacity-100"
              style={{ color: 'var(--color-white)' }}
            >
              Contact
            </Link>
            <Link
              href={phoneNumber ? `tel:${phoneNumber}` : "#"}
              className="px-5 py-2.5 rounded-full transition-all duration-200 btn-neon-outline"
              style={{ color: 'var(--color-white)' }}
            >
              Contact Us
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="focus:outline-none opacity-100 hover:opacity-80"
              style={{ color: 'var(--color-white)' }}
            >
              <svg
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {isOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden h-screen">
            <div
              className="px-2 pt-2 pb-3 space-y-1 sm:px-3 h-full flex flex-col items-center justify-center"
              style={{
                borderTop: '1px solid color-mix(in srgb, var(--color-white) 20%, transparent)',
                background: 'linear-gradient(135deg, var(--color-primary), var(--color-secondary), var(--color-primary-dark))',
              }}
            >
              <Link
onClick={() => setIsOpen(false)}
href="#home"
                className="block px-3 py-2 rounded-lg transition-all duration-200 font-medium opacity-90 hover:opacity-100 hover:bg-[color:color-mix(in_srgb,_var(--color-white)_10%,_transparent)]"
                style={{ color: 'var(--color-white)' }}
              >
                Home
              </Link>
              <Link
onClick={() => setIsOpen(false)}
href="#about"
                className="block px-3 py-2 rounded-lg transition-all duration-200 font-medium opacity-90 hover:opacity-100 hover:bg-[color:color-mix(in_srgb,_var(--color-white)_10%,_transparent)]"
                style={{ color: 'var(--color-white)' }}
              >
                About
              </Link>
              <Link
onClick={() => setIsOpen(false)}
href="#services"
                className="block px-3 py-2 rounded-lg transition-all duration-200 font-medium opacity-90 hover:opacity-100 hover:bg-[color:color-mix(in_srgb,_var(--color-white)_10%,_transparent)]"
                style={{ color: 'var(--color-white)' }}
              >
                Services
              </Link>
              <Link
onClick={() => setIsOpen(false)}
href="#testimonials"
                className="block px-3 py-2 rounded-lg transition-all duration-200 font-medium opacity-90 hover:opacity-100 hover:bg-[color:color-mix(in_srgb,_var(--color-white)_10%,_transparent)]"
                style={{ color: 'var(--color-white)' }}
              >
                Testimonials
              </Link>
              <Link
onClick={() => setIsOpen(false)}
href="#contact"
                className="block px-3 py-2 rounded-lg transition-all duration-200 font-medium opacity-90 hover:opacity-100 hover:bg-[color:color-mix(in_srgb,_var(--color-white)_10%,_transparent)]"
                style={{ color: 'var(--color-white)' }}
              >
                Contact
              </Link>
              <Link
onClick={() => setIsOpen(false)}
href="#contact"
                className="block mx-3 my-2 px-4 py-2 rounded-lg text-center transition-all duration-300 backdrop-blur-sm"
                style={{
                  color: 'var(--color-white)',
                  border: '1px solid color-mix(in srgb, var(--color-white) 20%, transparent)',
                  background: 'color-mix(in srgb, var(--color-white) 10%, transparent)',
                }}
              >
                Get Started
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
