import React from "react";
import { FiUsers, FiAward, FiClock, FiMapPin } from "react-icons/fi";

const stats = [
  { icon: <FiUsers className="w-7 h-7" />, number: "2M+", label: "Happy Customers" },
  { icon: <FiAward className="w-7 h-7" />, number: "10K+", label: "Verified Professionals" },
  { icon: <FiClock className="w-7 h-7" />, number: "5M+", label: "Services Completed" },
  { icon: <FiMapPin className="w-7 h-7" />, number: "45+", label: "Cities Covered" },
];

export default function Stats() {
  return (
    <section className="py-16 bg-white border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <div key={i} className="text-center">
              <div className="w-14 h-14 mx-auto mb-3 bg-brand-50 rounded-2xl flex items-center justify-center text-brand-600">
                {stat.icon}
              </div>
              <p className="text-3xl md:text-4xl font-bold text-gray-900">{stat.number}</p>
              <p className="text-sm text-gray-500 mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
