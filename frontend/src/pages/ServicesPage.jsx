import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import API from "../utils/api";
import { FiSearch, FiStar, FiClock, FiArrowRight } from "react-icons/fi";

const defaultCategories = [
  { _id: "1", category: "Electricians", description: "Expert electricians for all electrical needs - wiring, repairs, installations", icon: "electrician", image: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=400&h=300&fit=crop", avgRating: 4.8, totalReviews: 12450 },
  { _id: "2", category: "Plumbers", description: "Professional plumbing services - leak repairs, pipe fitting, bathroom renovation", icon: "plumber", image: "https://images.unsplash.com/photo-1585704032915-c3400ca199e7?w=400&h=300&fit=crop", avgRating: 4.7, totalReviews: 8920 },
  { _id: "3", category: "AC Repair", description: "AC installation, repair, gas refilling, and annual maintenance", icon: "ac", image: "https://images.unsplash.com/photo-1631545806609-05fdb48fc497?w=400&h=300&fit=crop", avgRating: 4.6, totalReviews: 15680 },
  { _id: "4", category: "Cleaning", description: "Deep home cleaning, kitchen cleaning, bathroom sanitization", icon: "cleaning", image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=400&h=300&fit=crop", avgRating: 4.9, totalReviews: 21340 },
  { _id: "5", category: "Painting", description: "Interior & exterior painting with premium quality paints", icon: "painting", image: "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=400&h=300&fit=crop", avgRating: 4.5, totalReviews: 6780 },
  { _id: "6", category: "Salon for Women", description: "Professional beauty services at home - hair, skin, makeup", icon: "salon", image: "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=400&h=300&fit=crop", avgRating: 4.8, totalReviews: 18920 },
  { _id: "7", category: "Salon for Men", description: "Men's grooming services - haircut, beard, facial", icon: "grooming", image: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=400&h=300&fit=crop", avgRating: 4.7, totalReviews: 14560 },
  { _id: "8", category: "Pest Control", description: "Comprehensive pest management - cockroaches, termites, mosquitoes", icon: "pest", image: "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=400&h=300&fit=crop", avgRating: 4.6, totalReviews: 9870 },
  { _id: "9", category: "Appliance Repair", description: "Repair services for washing machine, fridge, TV, and more", icon: "appliance", image: "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=400&h=300&fit=crop", avgRating: 4.5, totalReviews: 11230 },
];

export default function ServicesPage() {
  const [services, setServices] = useState(defaultCategories);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const q = params.get("search");
    if (q) setSearch(q);

    API.get("/services")
      .then((res) => {
        if (res.data.data.length > 0) setServices(res.data.data);
      })
      .catch(() => {});
  }, []);

  const filtered = services.filter(
    (s) =>
      s.category?.toLowerCase().includes(search.toLowerCase()) ||
      s.description?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-br from-brand-600 to-indigo-800 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">Our Services</h1>
          <div className="relative max-w-xl">
            <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search services..."
              className="w-full pl-12 pr-4 py-3.5 rounded-2xl bg-white text-gray-900 focus:ring-2 focus:ring-brand-300 outline-none shadow-lg"
            />
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((service) => (
            <div
              key={service._id}
              onClick={() => navigate(`/services/${service.category?.toLowerCase().replace(/\s+/g, "-")}`)}
              className="card group cursor-pointer overflow-hidden"
            >
              <div className="h-48 overflow-hidden relative">
                <img
                  src={service.image || `https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=400&h=300&fit=crop`}
                  alt={service.category}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-2.5 py-1 rounded-lg flex items-center gap-1">
                  <FiStar className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                  <span className="text-sm font-semibold text-gray-900">{service.avgRating || 4.5}</span>
                </div>
              </div>
              <div className="p-5">
                <h3 className="text-lg font-bold text-gray-900 mb-1 group-hover:text-brand-600 transition-colors">
                  {service.category}
                </h3>
                <p className="text-sm text-gray-500 mb-4 line-clamp-2">{service.description}</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3 text-xs text-gray-400">
                    <span className="flex items-center gap-1">
                      <FiClock className="w-3.5 h-3.5" />
                      90 min
                    </span>
                    <span>{service.totalReviews?.toLocaleString() || "5K+"} bookings</span>
                  </div>
                  <div className="flex items-center gap-1 text-brand-600 text-sm font-medium group-hover:gap-2 transition-all">
                    Book Now <FiArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-20">
            <p className="text-gray-500 text-lg">No services found matching "{search}"</p>
          </div>
        )}
      </div>
    </div>
  );
}
