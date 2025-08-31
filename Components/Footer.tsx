"use client";
import { FaYoutube, FaInstagram, FaFacebook, FaWhatsapp, FaLinkedin } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-[#167287] text-white pt-8 pb-3">
      {/* Locations Row */}
      <div className="max-w-8xl mx-auto px-10">
        <p className="font-semibold mb-3">All Location</p>
        <div className="grid grid-cols-2 md:grid-cols-6 gap-4 text-sm mb-10">
          {[
            ["Gurgaon", "new","new2"],
            ["Sirsa"],["Lucknow"],["Bhagalpur"],["Patna"],
            ["Delhi"],["Amritsar"],["Panipat"],["Moradabad"],["Noida"],["Pathankot"],
            ["Karnal"],["Bhiwadi"],  
            ["Faridabad"],["Jalandhar"],["Panchkula"],["Bijor"],
            ["Ghaziabad"],["Ludhiana"],["Rohtak"],
            ["Kanpur"]
          ].map((locations, idx) => (
            <select key={idx} className="bg-[#167287] border-b border-gray-300 outline-none py-1 pr-6 w-full">
              {locations.map(loc => (
                <option key={loc}>{loc}</option>
              ))}
            </select>
          ))}
        </div>
        {/* Main Footer Grid */}
        <div className="border-t border-cyan-700 pt-8 pb-8 flex flex-col md:flex-row md:justify-between gap-10">
          {/* Branding */}
          <div className="flex flex-col items-start md:w-1/5">
            <img src="/continuakids.png" alt="Continua Logo" className="h-14 mb-2" />
            <button className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2 mt-3 rounded-full font-semibold text-sm">Locations &gt;</button>
          </div>
          {/* Links */}
          <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
            <div>
              <p className="font-bold mb-2">Company</p>
              <ul className="space-y-1 text-gray-100">
                <li>About Us</li>
                <li>Our Doctors</li>
                <li>Our Therapists</li>
                <li>Board of Advisors</li>
              </ul>
            </div>
            <div>
              <p className="font-bold mb-2">Conditions</p>
              <ul className="space-y-1 text-gray-100">
                <li>Autism Spectrum Disorder</li>
                <li>ADHD</li>
                <li>Dyslexia</li>
                <li>Down Syndrome</li>
                <li>Cerebral Palsy</li>
              </ul>
            </div>
            <div>
              <p className="font-bold mb-2">Therapies</p>
              <ul className="space-y-1 text-gray-100">
                <li>Occupational Therapy</li>
                <li>Speech Therapy</li>
                <li>ABA Therapy</li>
                <li>Special Education</li>
                <li>Physiotherapy</li>
              </ul>
            </div>
          </div>
          {/* Contact */}
          <div className="md:w-1/4">
            <p className="font-bold mb-2">Stay Connected</p>
            <ul className="mb-3 space-y-1 text-gray-200">
              <li> 6012, Sector 28, DLF Phase IV, Gurugram, Haryana 122002</li>
              <li> info@continuakids.com</li>
              <li> +91 8800980055</li>
            </ul>
            <p className="font-bold mb-2 mt-4">Follow Us</p>
            <div className="flex gap-4 text-2xl">
              <a href="#"><FaYoutube /></a>
              <a href="#"><FaInstagram /></a>
              <a href="#"><FaFacebook /></a>
              <a href="#"><FaWhatsapp /></a>
              <a href="#"><FaLinkedin /></a>
            </div>
          </div>
        </div>
        {/* Bottom Bar */}
        <div className="border-t border-cyan-700 pt-3 text-xs flex flex-col md:flex-row justify-between items-center text-gray-300 gap-2">
          <span>Copyright © 2025 Continua Kids | Powered by Continua Kids</span>
          <div>
            <a href="#" className="mr-4 hover:text-white">Privacy Policy</a>
            <a href="#" className="mr-4 hover:text-white">Terms & Conditions</a>
            <a href="#" className="hover:text-white">HTML Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
