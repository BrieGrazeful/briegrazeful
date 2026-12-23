
"use client";

import { useState } from "react";
import { FiChevronDown } from "react-icons/fi";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [mobileContactOpen, setMobileContactOpen] = useState(false);

  return (
    <>
      <nav className="flex items-center justify-between px-6 md:px-8 lg:px-16 py-6">

        {/* LOGO */}
        <a href="/">
          <img
            src="/logoB.jpg"
            alt="Brie Grazeful Logo"
            className="h-16 md:h-20 lg:h-24 w-auto"
          />
        </a>

        {/* DESKTOP LINKS */}
        <div className="hidden md:flex items-center gap-6 lg:gap-10 uppercase tracking-[0.2em] text-sm">

          <a href="/" className="hover:opacity-60 transition">
            Home
          </a>

          {/* SERVICES DROPDOWN */}
          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setServicesOpen(!servicesOpen);
                setContactOpen(false);
              }}
              aria-expanded={servicesOpen}
              className="flex items-center gap-2 hover:opacity-60 transition uppercase tracking-[0.2em] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A7B70] rounded-sm"
            >
              Services

              <FiChevronDown
                size={16}
                aria-hidden="true"
                className={`shrink-0 transition-transform duration-300 ${
                  servicesOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {servicesOpen && (
              <div className="absolute left-0 top-full mt-4 w-64 bg-white shadow-xl z-50 py-3 normal-case tracking-normal">

                <a
                  href="/mobile-services"
                  className="block px-6 py-4 text-base hover:bg-[#F7F3EE] transition"
                >
                  Mobile Services
                </a>

                <a
                  href="/charcuterie-boards"
                  className="block px-6 py-4 text-base hover:bg-[#F7F3EE] transition"
                >
                  Charcuterie Boards
                </a>

              </div>
            )}
          </div>

          <a href="/about" className="hover:opacity-60 transition">
            About Us
          </a>

          <a href="/gallery" className="hover:opacity-60 transition">
            Gallery
          </a>

          {/* CONTACT US DROPDOWN */}
          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setContactOpen(!contactOpen);
                setServicesOpen(false);
              }}
              aria-expanded={contactOpen}
              className="flex items-center gap-2 hover:opacity-60 transition uppercase tracking-[0.2em] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A7B70] rounded-sm"
            >
              Contact Us

              <FiChevronDown
                size={16}
                aria-hidden="true"
                className={`shrink-0 transition-transform duration-300 ${
                  contactOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {contactOpen && (
              <div className="absolute right-0 top-full mt-4 w-72 bg-white shadow-xl z-50 py-3 normal-case tracking-normal">

                <a
                  href="/inquiry"
                  className="block px-6 py-4 text-base hover:bg-[#F7F3EE] transition"
                >
                  Mobile Services Inquiry
                </a>

                <a
                  href="/board-inquiry"
                  className="block px-6 py-4 text-base hover:bg-[#F7F3EE] transition"
                >
                  Charcuterie Board Inquiry
                </a>

              </div>
            )}
          </div>

          <a href="/faq" className="hover:opacity-60 transition">
            FAQ
          </a>

        </div>

        {/* MOBILE MENU BUTTON */}
        <button
          type="button"
          className="md:hidden text-4xl"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          ☰
        </button>

      </nav>

      {/* MOBILE MENU */}
      {menuOpen && (
        <div className="md:hidden flex flex-col items-center gap-6 py-8 bg-[#F7F3EE] border-t border-[#D8CEC4] uppercase tracking-[0.25em] text-sm">

          <a href="/" onClick={() => setMenuOpen(false)}>
            Home
          </a>

          {/* MOBILE SERVICES DROPDOWN */}
          <div className="flex flex-col items-center gap-4">

            <button
              type="button"
              onClick={() => {
                setMobileServicesOpen(!mobileServicesOpen);
                setMobileContactOpen(false);
              }}
              aria-expanded={mobileServicesOpen}
              className="flex items-center gap-2 uppercase tracking-[0.25em]"
            >
              Services

              <FiChevronDown
                size={16}
                aria-hidden="true"
                className={`transition-transform duration-300 ${
                  mobileServicesOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {mobileServicesOpen && (
              <div className="flex flex-col items-center gap-4 text-xs tracking-[0.2em]">

                <a
                  href="/mobile-services"
                  onClick={() => setMenuOpen(false)}
                  className="hover:opacity-60"
                >
                  Mobile Services
                </a>

                <a
                  href="/charcuterie-boards"
                  onClick={() => setMenuOpen(false)}
                  className="hover:opacity-60"
                >
                  Charcuterie Boards
                </a>

              </div>
            )}
          </div>

          <a href="/about" onClick={() => setMenuOpen(false)}>
            About Us
          </a>

          <a href="/gallery" onClick={() => setMenuOpen(false)}>
            Gallery
          </a>

          {/* MOBILE CONTACT US DROPDOWN */}
          <div className="flex flex-col items-center gap-4">

            <button
              type="button"
              onClick={() => {
                setMobileContactOpen(!mobileContactOpen);
                setMobileServicesOpen(false);
              }}
              aria-expanded={mobileContactOpen}
              className="flex items-center gap-2 uppercase tracking-[0.25em]"
            >
              Contact Us

              <FiChevronDown
                size={16}
                aria-hidden="true"
                className={`transition-transform duration-300 ${
                  mobileContactOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {mobileContactOpen && (
              <div className="flex flex-col items-center gap-4 text-xs tracking-[0.2em]">

                <a
                  href="/inquiry"
                  onClick={() => setMenuOpen(false)}
                  className="hover:opacity-60"
                >
                  Mobile Services Inquiry
                </a>

                <a
                  href="/board-inquiry"
                  onClick={() => setMenuOpen(false)}
                  className="hover:opacity-60"
                >
                  Charcuterie Board Inquiry
                </a>

              </div>
            )}
          </div>

          <a href="/faq" onClick={() => setMenuOpen(false)}>
            FAQ
          </a>

        </div>
      )}
    </>
  );
}

