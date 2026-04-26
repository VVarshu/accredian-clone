"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { name: "Home", link: "#" },
    { name: "Stats", link: "#stats" },
    { name: "Clients", link: "#clients" },
    { name: "Accredian Edge", link: "#edge" },
    { name: "CAT", link: "#cat" },
    { name: "How It Works", link: "#how" },
    { name: "Testimonials", link: "#test" },
  ];

  return (
    <nav className="w-full bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">

        {/* Logo */}
        <Link href="/">
          <Image
            src="https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/other/logo.webp"
            alt="Accredian Logo"
            width={140}
            height={40}
            className="object-contain"
          />
        </Link>

        {/* Desktop Menu (RIGHT SIDE) */}
        <ul className="hidden md:flex gap-8 text-gray-700 font-medium ml-auto">
          {navItems.map((item, idx) => (
            <li key={idx}>
              <a
                href={item.link}
                className="hover:text-blue-600 font-semibold transition"
              >
                {item.name}
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile Button */}
        <button
          className="md:hidden text-2xl"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden px-4 pb-4 space-y-3 bg-white shadow">
          {navItems.map((item, idx) => (
            <a
              key={idx}
              href={item.link}
              onClick={() => setMenuOpen(false)}
              className="block font-semibold text-gray-700 hover:text-blue-600"
            >
              {item.name}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}