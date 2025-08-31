"use client";
import { useState } from "react";
import Link from "next/link";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/solid";

const MENU_COLORS = {
  About: { hover: "hover:text-red-500", dot: "bg-red-500" },
  Conditions: { hover: "hover:text-emerald-600", dot: "bg-emerald-600" },
  Therapies: { hover: "hover:text-purple-600", dot: "bg-purple-600" },
  Internships: { hover: "hover:text-blue-600", dot: "bg-blue-600" },
  Media: { hover: "hover:text-pink-500", dot: "bg-pink-500" },
  "Success Story": { hover: "hover:text-orange-600", dot: "bg-orange-600" },
  "Govt. Benefits": { hover: "hover:text-lime-600", dot: "bg-lime-600" },
  Blog: { hover: "hover:text-sky-600", dot: "bg-sky-600" },
  Contact: { hover: "hover:text-fuchsia-600", dot: "bg-fuchsia-600" },
};

export default function Navbar() {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(""); // Desktop dropdown
  const [openAccordion, setOpenAccordion] = useState(""); // Mobile accordion

  const aboutMenu = [
    { name: "About Us", href: "/about" },
    { name: "Our Doctors", href: "/ourdoctors" },
    { name: "Our Therapists", href: "/ourtherapists" },
    { name: "Board of Advisors", href: "/our-advisers" },
  ];
  const conditions = [
  
    { name: "Autism Spectrum Disorder", href: "/" },
    { name: "Autism Myths and Facts", href: "/" },
    { name: "ADHD", href: "/" },
    { name: "Dyslexia", href: "/" },
    { name: "Down Syndrome", href: "/" },
    { name: "Cerebral Palsy", href: "/" }, 
  ];
  const therapies = [
    { name: "Occupational Therapy", href: "/" },
    { name: "Speech Therapy", href: "/" },
    { name: "ABA Therapy", href: "/" },
    { name: "Special Education", href: "/" },
    { name: "Physiotherapy", href: "/" },
    { name: "Psychological Tests", href: "/" },
  ];
  const mediaMenu = [
    { name: "Videos", href: "/" },
    { name: "Articles", href: "/" },
  ];
  const contactMenu = [
    { name: "Make an Appointment", href: "/appointment" },
    { name: "Our Locations", href: "/" },
  ];

  const navItems = [
    { name: "About", dropdown: aboutMenu },
    { name: "Conditions",href:"/conditions", dropdown: conditions },
    { name: "Therapies", dropdown: therapies },
    { name: "Internships", href: "/" },
    { name: "Media", dropdown: mediaMenu },
    { name: "Success Story", href: "/" },
    { name: "Govt. Benefits", href: "/" },
    { name: "Blog", href: "/blog" },
    { name: "Contact", dropdown: contactMenu },
  ];

  return (
    <nav className="bg-white relative z-20 font-inter">
      <div className="flex justify-between items-center px-6 py-4">
        {/* Logo */}
        <div className="flex items-center gap-2">
            <Link href="/">
          <img src="/continuakids.png" alt="Logo" className="h-19 w-auto" /></Link>
        </div>

        {/* Desktop Menu */}
        <ul className="hidden lg:flex gap-6 items-center font-medium relative text-[#0a303a] font-inter">
          {navItems.map(({ name, href, dropdown }) =>
            dropdown ? (
              <li key={name} className="relative group">
                <button
                  onClick={() =>
                    setOpenDropdown(openDropdown === name ? "" : name)
                  }
                  onMouseEnter={() => setOpenDropdown(name)}
                  className={
                    `flex items-center font-medium text-[#0a303a] transition font-inter bg-transparent outline-none border-none ` +
                    MENU_COLORS[name].hover
                  }
                  style={{ fontWeight: 500 }}
                  tabIndex={0}
                >
                  {/* Dot indicator */}
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span
                      className={
                        `h-2 w-2 rounded-full block transition-opacity duration-200 ` +
                        MENU_COLORS[name].dot +
                        (openDropdown === name ? " opacity-100" : " opacity-0")
                      }
                    ></span>
                  </span>
                  {name}
                </button>

                {/* Dropdown */}
                {openDropdown === name && (
                  <div className="absolute left-0 mt-2 w-56 bg-white rounded shadow-lg py-2 z-40">
                    {dropdown.map((item) => (
                      <Link
                        key={item.name}
                        href={item.href}
                        className="block px-4 py-2 font-inter text-[#0a303a] font-medium hover:bg-gray-50 hover:text-blue-800"
                        style={{ fontWeight: 500 }}
                      >
                        {item.name}
                      </Link>
                    ))}
                  </div>
                )}
              </li>
            ) : (
              <li key={name} className="relative group">
                <Link
                  href={href}
                  className={`relative font-medium text-[#0a303a] font-inter transition ${MENU_COLORS[name].hover}`}
                  style={{ fontWeight: 500 }}
                >
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span
                      className={
                        `h-2 w-2 rounded-full block ${MENU_COLORS[name].dot} opacity-0 group-hover:opacity-100 transition-opacity duration-200`
                      }
                    ></span>
                  </span>
                  {name}
                </Link>
              </li>
            )
          )}
        </ul>

        {/* Desktop Book Now */}
        <div className="hidden lg:block">
          <Link
            href="/"
            className="bg-red-500 text-white px-6 py-4 rounded-full transition hover:bg-orange-800 font-inter font-medium"
            style={{ fontWeight: 500 }}
          >
            Book Now
          </Link>
        </div>

        {/* Hamburger Icon */}
        <button
          className="lg:hidden focus:outline-none"
          onClick={() => setMobileNavOpen(!mobileNavOpen)}
        >
          {mobileNavOpen ? (
            <XMarkIcon className="w-8 h-8 text-gray-800" />
          ) : (
            <Bars3Icon className="w-8 h-8 text-gray-800" />
          )}
        </button>
      </div>

      {/* Mobile Drawer */}
      <div
        className={`bg-white lg:hidden fixed inset-y-0 right-0 w-72 z-30 shadow-2xl transform transition-transform duration-300 ${
          mobileNavOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="p-6 flex flex-col gap-4 h-full font-inter">
          <button
            className="self-end mb-2"
            onClick={() => setMobileNavOpen(false)}
          >
            <XMarkIcon className="w-8 h-8 text-gray-800" />
          </button>

          {navItems.map(({ name, href, dropdown }) =>
            dropdown ? (
              <div key={name}>
                <button
                  onClick={() =>
                    setOpenAccordion(openAccordion === name ? "" : name)
                  }
                  className="flex items-center w-full justify-between font-medium text-[#0a303a] font-inter"
                  style={{ fontWeight: 500 }}
                >
                  <span className="flex items-center">
                    {openAccordion === name && (
                      <span
                        className={`h-2 w-2 rounded-full mr-2 ${MENU_COLORS[name].dot} transition-all`}
                      ></span>
                    )}
                    {name}
                  </span>
                </button>
                {openAccordion === name && (
                  <div className="ml-4 mt-2 flex flex-col gap-2">
                    {dropdown.map((item) => (
                      <Link
                        key={item.name}
                        href={item.href}
                        onClick={() => setMobileNavOpen(false)}
                        className="py-1 text-[#0a303a] font-medium font-inter"
                        style={{ fontWeight: 500 }}
                      >
                        {item.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <Link
                key={name}
                href={href}
                onClick={() => setMobileNavOpen(false)}
                className="font-medium text-[#0a303a] font-inter"
                style={{ fontWeight: 500 }}
              >
                {name}
              </Link>
            )
          )}

          <Link
            href="/"
            onClick={() => setMobileNavOpen(false)}
            className="bg-red-500 text-white px-4 py-2 rounded-full text-center mt-4 transition hover:bg-red-600 font-inter font-medium"
            style={{ fontWeight: 500 }}
          >
            Book Now
          </Link>
        </div>
      </div>

      {/* Overlay */}
      {mobileNavOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-30 z-10"
          onClick={() => setMobileNavOpen(false)}
        />
      )}
    </nav>
  );
}
