import React from "react";

const Footer = () => {
  return (
    <footer className="w-full bg-dark text-white py-6">
      <div className="max-w-4xl mx-auto flex flex-col md:flex-row justify-between items-center px-4">
        <div className="flex flex-col space-x-6 mb-4 md:mb-0">
          <a href="/" className="hover:text-gray-300">
            Home
          </a>
          <a href="/about" className="hover:text-gray-300">
            About
          </a>
          <a href="/contact" className="hover:text-gray-300">
            Contact
          </a>
        </div>
        <div className="text-center md:text-left">
          <p className="text-sm">Contact us:</p>
          <p className="text-sm">Email: info@productms.com</p>
          <p className="text-sm">Phone: +1 234 567 8901</p>
          <p className="text-sm">Address: 123 Main St, City, Country</p>
        </div>
      </div>
      <div className="text-center text-xs mt-4">
        © 2025 Product Management System
      </div>
    </footer>
  );
};

export default Footer;
