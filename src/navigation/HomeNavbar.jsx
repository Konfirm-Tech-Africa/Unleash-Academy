'use client';
import Link from 'next/link';
import React, { useState, useEffect } from 'react';
import { IoMenu, IoClose } from 'react-icons/io5'; // Import icons for menu toggle

export default function Navbar() {
  const [open, setOpen] = useState(false); // State for dropdown menu (Register)
  const [navOpen, setNavOpen] = useState(false); // State for mobile navigation menu
  const [show, setShow] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  // Scroll handler
  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      setShow(currentY < lastScrollY || currentY < 50);
      setLastScrollY(currentY);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  // Close mobile nav when clicking a link (optional, but good UX)
  const handleLinkClick = () => {
    setNavOpen(false);
    setOpen(false); // Close register dropdown too
  };

  return (
    <nav
      className={`fixed top-0 left-0 z-50 w-full bg-white shadow-md transition-transform duration-300 ${
        show ? 'translate-y-0' : '-translate-y-full'
      }`}
    >
      <div className="flex items-center justify-between p-4 max-w-screen-xl mx-auto">
        <Link href="/" className="flex items-center space-x-2 rtl:space-x-reverse">
          <img src="./quiqerr-logo.png" alt="Quiqerr logo" className="h-8 md:h-10 w-auto" /> {/* Adjusted logo size */}
        </Link>

        {/* Mobile menu toggle */}
        <div className="flex items-center md:hidden">
          <button
            onClick={() => setNavOpen(!navOpen)}
            className="text-green-950 focus:outline-none p-2"
            aria-label="Toggle navigation"
          >
            {navOpen ? <IoClose size={28} /> : <IoMenu size={28} />}
          </button>
        </div>

        {/* Desktop Navigation and buttons */}
        <div className="hidden md:flex items-center space-x-6"> {/* Hidden on mobile, flex on md and up */}
          <Link
            href="/support"
            className="font-bold text-green-950 hover:bg-gray-100 px-3 py-2 rounded-md transition"
            onClick={handleLinkClick}
          >
            Support
          </Link>
          <div className="relative inline-block text-left">
            <Link
              href="/auth"
              className="inline-flex justify-center px-4 py-2 text-sm font-medium bg-green-950 text-white rounded-md hover:bg-green-800"
              onClick={handleLinkClick}
            >
            Login
           </Link>
          </div>

          <div className="relative inline-block text-left">
            <button
              onClick={() => setOpen(!open)}
              className="inline-flex cursor-pointer justify-center px-4 py-2 text-sm font-medium bg-green-950 text-white rounded-md hover:bg-green-800"
            >
              Register
            </button>

            {open && (
              <div className="absolute right-0 mt-2 w-80 ring-1 ring-gray-200 ring-opacity-10 pl-4 pr-1 rounded-lg shadow-xl bg-white p-2 z-50"> {/* Adjusted position */}
                <div className="py-1 text-sm text-green-950">
                  <Link
                    href="/auth?screen=SignUp"
                    className="block px-4 py-2 hover:bg-gray-100 font-bold hover:rounded-md transition"
                    onClick={handleLinkClick}
                  >
                    Customer
                    <br />
                    <span className="font-light">Become our top priority</span>
                  </Link>
                  <Link
                    href="/auth/rider"
                    className="block px-4 py-2 hover:bg-gray-100 font-bold hover:rounded-md transition"
                    onClick={handleLinkClick}
                  >
                    Become a rider/driver
                    <br />
                    <span className="font-light">Earn money while you ride with ease</span>
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          navOpen ? 'max-h-screen' : 'max-h-0'
        }`}
      >
        <div className="flex flex-col items-center py-4 bg-gray-50 border-t border-gray-200">
          <Link
            href="/support"
            className="block w-full text-center px-4 py-3 text-green-950 font-bold hover:bg-gray-100 rounded-md transition"
            onClick={handleLinkClick}
          >
            Support
          </Link>
          <div className="w-full text-center">
            <button
              onClick={() => setOpen(!open)}
              className="w-[90%] inline-flex justify-center px-4 py-3 text-base font-medium bg-green-950 text-white rounded-md hover:bg-green-800 mt-2"
            >
              Register
            </button>

            {open && (
              <div className="w-[90%] mx-auto mt-2 ring-1 ring-gray-200 ring-opacity-10 rounded-lg shadow-xl bg-white p-2 text-left">
                <div className="py-1 text-sm text-green-950">
                  <Link
                    href="/auth?screen=SignUp"
                    className="block px-4 py-2 hover:bg-gray-100 font-bold hover:rounded-md transition"
                    onClick={handleLinkClick}
                  >
                    Customer
                    <br />
                    <span className="font-light">Become our top priority</span>
                  </Link>
                  <Link
                    href="/auth/rider"
                    className="block px-4 py-2 hover:bg-gray-100 font-bold hover:rounded-md transition"
                    onClick={handleLinkClick}
                  >
                    Become a rider/driver
                    <br />
                    <span className="font-light">Earn money while you ride with ease</span>
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}