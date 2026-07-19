import React from "react";
import { Link } from "react-router-dom";
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from "react-icons/fa";

export default function Footer() {
  const services = ["Electricians", "Plumbers", "AC Repair", "Cleaning", "Painting", "Salon", "Spa", "Pest Control"];
  const cities = ["Bangalore", "Delhi", "Mumbai", "Chennai", "Hyderabad", "Pune", "Ahmedabad"];
  const company = ["About Us", "Careers", "Blog", "Press", "Privacy Policy", "Terms of Service"];

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 bg-gradient-to-br from-brand-400 to-brand-600 rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-lg">A</span>
              </div>
              <span className="text-xl font-bold text-white">
                All<span className="text-brand-400">UNeed</span>
              </span>
            </div>
            <p className="text-sm leading-relaxed text-gray-400 mb-6">
              Professional home services at your doorstep. Book trusted professionals for all your home needs.
            </p>
            <div className="flex gap-3">
              {[FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn].map((Icon, i) => (
                <button key={i} className="w-9 h-9 rounded-lg bg-gray-800 flex items-center justify-center hover:bg-brand-600 transition-colors">
                  <Icon className="w-4 h-4" />
                </button>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Services</h3>
            <ul className="space-y-2.5">
              {services.map((s) => (
                <li key={s}>
                  <Link to="/services" className="text-sm hover:text-brand-400 transition-colors">{s}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Cities</h3>
            <ul className="space-y-2.5">
              {cities.map((c) => (
                <li key={c}>
                  <Link to="/" className="text-sm hover:text-brand-400 transition-colors">{c}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Company</h3>
            <ul className="space-y-2.5">
              {company.map((c) => (
                <li key={c}>
                  <Link to="/about" className="text-sm hover:text-brand-400 transition-colors">{c}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-500">&copy; {new Date().getFullYear()} AllUNeed. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <span className="text-xs text-gray-500">Made with care for your home</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
