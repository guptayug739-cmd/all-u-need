import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FiSearch, FiMapPin } from "react-icons/fi";

export default function Hero() {
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (search.trim()) navigate(`/services?search=${search}`);
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-brand-600 via-brand-700 to-indigo-800">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-white rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-brand-300 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-6">
            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            <span className="text-sm text-white/90 font-medium">Trusted by 2M+ customers across India</span>
          </div>

          <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight">
            Home services, <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 to-orange-400">on demand.</span>
          </h1>

          <p className="mt-6 text-lg text-white/80 max-w-xl leading-relaxed">
            Experienced, hand-picked professionals to serve you at your doorstep. Quality services with transparent pricing.
          </p>

          <form onSubmit={handleSearch} className="mt-10 flex flex-col sm:flex-row gap-3">
            <div className="flex-1 relative">
              <FiMapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
              <select className="w-full pl-12 pr-4 py-4 rounded-2xl bg-white text-gray-900 font-medium shadow-lg appearance-none cursor-pointer focus:ring-2 focus:ring-brand-300 outline-none">
                <option>Bangalore</option>
                <option>Delhi</option>
                <option>Mumbai</option>
                <option>Chennai</option>
                <option>Hyderabad</option>
                <option>Pune</option>
                <option>Ahmedabad</option>
              </select>
            </div>
            <div className="flex-[1.5] relative">
              <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search for services (e.g., Electrician, AC Repair)"
                className="w-full pl-12 pr-4 py-4 rounded-2xl bg-white text-gray-900 font-medium shadow-lg focus:ring-2 focus:ring-brand-300 outline-none"
              />
            </div>
            <button type="submit" className="bg-amber-500 hover:bg-amber-600 text-white px-8 py-4 rounded-2xl font-semibold shadow-lg shadow-amber-500/25 transition-all duration-200 hover:shadow-xl active:scale-[0.98] whitespace-nowrap">
              Search
            </button>
          </form>

          <div className="mt-8 flex flex-wrap gap-3">
            {["Electrician", "Plumber", "AC Repair", "Cleaning", "Painter"].map((tag) => (
              <button
                key={tag}
                onClick={() => navigate(`/services?search=${tag}`)}
                className="px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm text-white/90 text-sm font-medium hover:bg-white/20 transition-colors"
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        <div className="hidden lg:block absolute right-8 top-1/2 -translate-y-1/2">
          <div className="relative">
            <div className="w-80 h-80 bg-gradient-to-br from-amber-400/20 to-orange-500/20 rounded-full flex items-center justify-center">
              <div className="w-60 h-60 bg-gradient-to-br from-amber-400/30 to-orange-500/30 rounded-full flex items-center justify-center">
                <div className="text-center">
                  <div className="text-6xl mb-2">🏠</div>
                  <p className="text-white/80 text-sm font-medium">Your home, our care</p>
                </div>
              </div>
            </div>
            <div className="absolute -top-4 -right-4 bg-white rounded-2xl p-3 shadow-xl">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                  <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs font-semibold text-gray-900">Verified Pros</p>
                  <p className="text-xs text-gray-500">10,000+ experts</p>
                </div>
              </div>
            </div>
            <div className="absolute -bottom-4 -left-4 bg-white rounded-2xl p-3 shadow-xl">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center">
                  <span className="text-lg">⭐</span>
                </div>
                <div>
                  <p className="text-xs font-semibold text-gray-900">4.8 Rating</p>
                  <p className="text-xs text-gray-500">2M+ reviews</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
