"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false); // desktop services
  const [mobileOpen, setMobileOpen] = useState(false); // mobile menu
  const [mobileServiceOpen, setMobileServiceOpen] = useState(false); // mobile services

  return (
    <header className="w-full bg-white shadow-md sticky top-0 z-50">
      <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* LOGO */}
        <Link href="/" className="flex items-center">
          <Image
            src="/projects/finaltouch.jpg"
            alt="FinalTouch Interiors Logo"
            width={60}
            height={30}
            className="object-contain"
          />
        </Link>

        {/* DESKTOP MENU */}
        <ul className="hidden md:flex items-center gap-8 font-medium">
          <li><Link href="/">Home</Link></li>
          <li><Link href="/about">About</Link></li>

          {/* SERVICES (DESKTOP) */}
          <li
            className="relative"
            onMouseEnter={() => setOpen(true)}
            onMouseLeave={() => setOpen(false)}
          >
            <span className="cursor-pointer flex items-center gap-1">
              Services <span className="text-xs">▼</span>
            </span>

            {open && (
              <ul className="absolute top-8 left-0 bg-white shadow-lg rounded-md w-64 py-2">
                <li className="px-4 py-2 hover:bg-gray-100"><Link href="/services/home-interiors">Home Interiors</Link></li>
                <li className="px-4 py-2 hover:bg-gray-100"><Link href="/services/office-interiors">Office Interior</Link></li>
                <li className="px-4 py-2 hover:bg-gray-100"><Link href="/services/modular-kitchen">Modular Kitchen</Link></li>
                <li className="px-4 py-2 hover:bg-gray-100"><Link href="/services/living-room-design">Living Room Design</Link></li>
                <li className="px-4 py-2 hover:bg-gray-100"><Link href="/services/bedroom-design">Bedroom Design</Link></li>
                <li className="px-4 py-2 hover:bg-gray-100"><Link href="/services/3d-design-planning">3D Design & Planning</Link></li>
              </ul>
            )}
          </li>

          <li><Link href="/projects">Projects</Link></li>
          <li><Link href="/contact">Contact</Link></li>
        </ul>

        {/* CTA DESKTOP */}
        <Link
          href="/contact"
          className="hidden md:inline-block bg-black text-white px-6 py-2 rounded-full"
        >
          Book Consultation
        </Link>

        {/* HAMBURGER */}
        <button
          className="md:hidden text-3xl"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? "✕" : "☰"}
        </button>
      </nav>

      {/* MOBILE MENU */}
      {mobileOpen && (
        <div className="md:hidden bg-white shadow-md border-t">
          <ul className="flex flex-col p-4 gap-4 font-medium">

            <li><Link href="/" onClick={() => setMobileOpen(false)}>Home</Link></li>
            <li><Link href="/about" onClick={() => setMobileOpen(false)}>About</Link></li>

            {/* SERVICES MOBILE */}
            <li>
              <button
                onClick={() => setMobileServiceOpen(!mobileServiceOpen)}
                className="flex justify-between w-full font-semibold"
              >
                Services
                <span>{mobileServiceOpen ? "▲" : "▼"}</span>
              </button>

              {mobileServiceOpen && (
                <ul className="ml-4 mt-2 space-y-2 text-sm">
                  <li><Link href="/services/home-interiors">Home Interiors</Link></li>
                  <li><Link href="/services/office-interiors">Office Interior</Link></li>
                  <li><Link href="/services/modular-kitchen">Modular Kitchen</Link></li>
                  <li><Link href="/services/living-room-design">Living Room Design</Link></li>
                  <li><Link href="/services/bedroom-design">Bedroom Design</Link></li>
                  <li><Link href="/services/3d-design-planning">3D Design & Planning</Link></li>
                </ul>
              )}
            </li>

            <li><Link href="/projects">Projects</Link></li>
            <li><Link href="/contact">Contact</Link></li>

            <li>
              <Link
                href="/contact"
                className="block text-center bg-black text-white py-2 rounded-full"
              >
                Book Consultation
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
