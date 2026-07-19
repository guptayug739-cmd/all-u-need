import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { HiMenu, HiX } from "react-icons/hi";
import AuthModal from "../auth/AuthModal";

export default function Navbar() {
  const { user, isAuthenticated, logout } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  // eslint-disable-next-line no-unused-vars
  const navigate = useNavigate();

  const cities = ["Bangalore", "Delhi", "Mumbai", "Chennai", "Hyderabad", "Pune", "Ahmedabad"];
  const [selectedCity, setSelectedCity] = useState("Bangalore");

  const handleCityChange = (city) => {
    setSelectedCity(city);
    localStorage.setItem("city", city);
    setMobileOpen(false);
  };

  return (
    <>
      <nav className="bg-white/80 backdrop-blur-lg border-b border-gray-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-9 h-9 bg-gradient-to-br from-brand-500 to-brand-700 rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-lg">A</span>
              </div>
              <span className="text-xl font-bold text-gray-900">
                All<span className="text-brand-600">UNeed</span>
              </span>
            </Link>

            <div className="hidden md:flex items-center gap-1 relative group">
              <svg className="w-4 h-4 text-brand-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <span className="text-sm font-medium text-gray-700">{selectedCity}</span>
              <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
              <div className="absolute top-full left-0 mt-1 bg-white rounded-xl shadow-xl border border-gray-100 py-2 min-w-[180px] opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                {cities.map((city) => (
                  <button
                    key={city}
                    onClick={() => handleCityChange(city)}
                    className={`block w-full text-left px-4 py-2 text-sm hover:bg-brand-50 transition-colors ${city === selectedCity ? "text-brand-600 font-semibold" : "text-gray-700"}`}
                  >
                    {city}
                  </button>
                ))}
              </div>
            </div>

            <div className="hidden md:flex items-center gap-6">
              <Link to="/" className="text-sm font-medium text-gray-600 hover:text-brand-600 transition-colors">Home</Link>
              <Link to="/services" className="text-sm font-medium text-gray-600 hover:text-brand-600 transition-colors">Services</Link>
              <Link to="/about" className="text-sm font-medium text-gray-600 hover:text-brand-600 transition-colors">About</Link>

              {isAuthenticated ? (
                <div className="flex items-center gap-3">
                  <Link to="/bookings" className="text-sm font-medium text-gray-600 hover:text-brand-600 transition-colors">My Bookings</Link>
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-brand-100 flex items-center justify-center">
                      <span className="text-sm font-semibold text-brand-600">{user?.name?.[0]?.toUpperCase()}</span>
                    </div>
                    <button onClick={logout} className="text-sm text-gray-500 hover:text-red-500 transition-colors">Logout</button>
                  </div>
                </div>
              ) : (
                <button onClick={() => setAuthOpen(true)} className="btn-primary text-sm !px-5 !py-2.5">
                  Login / Sign Up
                </button>
              )}
            </div>

            <button onClick={() => setMobileOpen(!mobileOpen)} className="md:hidden p-2 rounded-lg hover:bg-gray-100">
              {mobileOpen ? <HiX className="w-6 h-6" /> : <HiMenu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="md:hidden border-t border-gray-100 bg-white px-4 py-4 space-y-3">
            <div className="flex flex-wrap gap-2">
              {cities.map((city) => (
                <button
                  key={city}
                  onClick={() => handleCityChange(city)}
                  className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${city === selectedCity ? "bg-brand-600 text-white" : "bg-gray-100 text-gray-600"}`}
                >
                  {city}
                </button>
              ))}
            </div>
            <Link to="/" onClick={() => setMobileOpen(false)} className="block py-2 text-gray-700 font-medium">Home</Link>
            <Link to="/services" onClick={() => setMobileOpen(false)} className="block py-2 text-gray-700 font-medium">Services</Link>
            <Link to="/about" onClick={() => setMobileOpen(false)} className="block py-2 text-gray-700 font-medium">About</Link>
            {isAuthenticated ? (
              <>
                <Link to="/bookings" onClick={() => setMobileOpen(false)} className="block py-2 text-gray-700 font-medium">My Bookings</Link>
                <button onClick={() => { logout(); setMobileOpen(false); }} className="block py-2 text-red-500 font-medium">Logout</button>
              </>
            ) : (
              <button onClick={() => { setAuthOpen(true); setMobileOpen(false); }} className="btn-primary w-full text-sm">Login / Sign Up</button>
            )}
          </div>
        )}
      </nav>

      <AuthModal isOpen={authOpen} onClose={() => setAuthOpen(false)} />
    </>
  );
}
