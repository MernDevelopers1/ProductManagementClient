"use client";
import React, { useState } from "react";
const navlinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];
const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="w-full h-14 bg-dark flex items-center justify-between px-4">
      <h1 className="text-white text-xl font-bold">Navbar</h1>
      <div className="hidden md:flex h-full items-center justify-center">
        {navlinks.map((link) => (
          <a
            href={link.href}
            key={link.name}
            className="text-white items-center flex  hover:text-gray-900 hover:bg-gray-300 px-4   h-full"
          >
            {link?.name}
          </a>
        ))}
      </div>
      <button
        className="md:hidden text-white focus:outline-none"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle Menu"
      >
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M4 6h16M4 12h16M4 18h16"
          />
        </svg>
      </button>
      {menuOpen && (
        <div className="absolute top-14 left-0 w-full bg-dark flex flex-col items-center md:hidden z-10">
          <a
            href="/"
            className="text-white py-2 w-full text-center hover:bg-gray-800"
          >
            Home
          </a>
          <a
            href="/about"
            className="text-white py-2 w-full text-center hover:bg-gray-800"
          >
            About
          </a>
          <a
            href="/contact"
            className="text-white py-2 w-full text-center hover:bg-gray-800"
          >
            Contact
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
