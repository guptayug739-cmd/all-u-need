import React from "react";
import { FiStar } from "react-icons/fi";

const testimonials = [
  { name: "Priya Sharma", city: "Bangalore", rating: 5, text: "Excellent service! The electrician was professional, punctual, and fixed the issue quickly. Will definitely book again.", service: "Electrician" },
  { name: "Rahul Verma", city: "Delhi", rating: 5, text: "The cleaning team did an amazing job. My house has never looked this clean. Transparent pricing and no hidden charges.", service: "Deep Cleaning" },
  { name: "Anjali Patel", city: "Mumbai", rating: 5, text: "Very impressed with the plumber's work quality. He arrived on time and fixed the leak in no time. Highly recommended!", service: "Plumber" },
  { name: "Vikram Singh", city: "Chennai", rating: 4, text: "Great AC repair service. The technician was knowledgeable and explained the issue before fixing it. Fair pricing.", service: "AC Repair" },
  { name: "Meera Reddy", city: "Hyderabad", rating: 5, text: "The salon service at home was fantastic. Very hygienic and the beautician was skilled. Five stars!", service: "Salon for Women" },
  { name: "Arjun Nair", city: "Pune", rating: 5, text: "Quick and efficient painting job. The team finished within the deadline and the quality is top-notch.", service: "Painting" },
];

export default function Testimonials() {
  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="section-title">What Our Customers Say</h2>
          <p className="section-subtitle">Trusted by millions of happy customers</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div key={i} className="card p-6">
              <div className="flex items-center gap-1 mb-3">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <FiStar key={j} className="w-4 h-4 text-amber-400 fill-amber-400" />
                ))}
              </div>
              <p className="text-gray-600 text-sm leading-relaxed mb-4">"{t.text}"</p>
              <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
                <div className="w-10 h-10 rounded-full bg-brand-100 flex items-center justify-center">
                  <span className="text-sm font-semibold text-brand-600">{t.name[0]}</span>
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-900">{t.name}</p>
                  <p className="text-xs text-gray-500">{t.service} in {t.city}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
