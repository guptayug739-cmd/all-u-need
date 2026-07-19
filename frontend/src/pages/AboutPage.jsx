import React from "react";
import { FiShield, FiUsers, FiAward, FiHeart, FiTarget, FiGlobe } from "react-icons/fi";

const values = [
  { icon: <FiShield className="w-6 h-6" />, title: "Trust & Safety", desc: "Every professional is background-verified and trained to deliver the highest standards." },
  { icon: <FiUsers className="w-6 h-6" />, title: "Customer First", desc: "We put our customers at the center of everything we do. Your satisfaction is our priority." },
  { icon: <FiAward className="w-6 h-6" />, title: "Quality Service", desc: "We maintain strict quality standards with regular training and performance evaluations." },
  { icon: <FiHeart className="w-6 h-6" />, title: "Passion", desc: "Our team is passionate about solving your home service needs with excellence." },
  { icon: <FiTarget className="w-6 h-6" />, title: "Innovation", desc: "We leverage technology to provide seamless booking and service experiences." },
  { icon: <FiGlobe className="w-6 h-6" />, title: "Impact", desc: "We've created livelihoods for thousands of professionals across the country." },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      <section className="bg-gradient-to-br from-brand-600 to-indigo-800 py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">About AllUNeed</h1>
          <p className="text-white/80 text-lg max-w-2xl mx-auto leading-relaxed">
            We're on a mission to make professional home services accessible, reliable, and affordable for every Indian household.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="section-title">Our Story</h2>
            <p className="section-subtitle mt-4 leading-relaxed">
              Founded with the vision of transforming the home services industry, AllUNeed connects customers with
              trusted, verified professionals for all their home service needs. From electricians and plumbers to
              beauty services and cleaning, we provide a seamless platform to book quality services at transparent prices.
            </p>
            <p className="text-gray-500 mt-4 leading-relaxed">
              We believe every home deserves professional care, and every professional deserves a fair opportunity.
              Our platform bridges the gap between skilled professionals and customers who need their expertise.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-16">
            {[
              { number: "10,000+", label: "Verified Professionals" },
              { number: "2M+", label: "Happy Customers" },
              { number: "45+", label: "Cities Across India" },
            ].map((stat, i) => (
              <div key={i} className="text-center p-8 bg-gray-50 rounded-2xl">
                <p className="text-4xl font-bold text-brand-600">{stat.number}</p>
                <p className="text-gray-600 mt-2">{stat.label}</p>
              </div>
            ))}
          </div>

          <h2 className="section-title text-center mb-12">Our Values</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {values.map((v, i) => (
              <div key={i} className="card p-6">
                <div className="w-12 h-12 bg-brand-50 rounded-xl flex items-center justify-center text-brand-600 mb-4">
                  {v.icon}
                </div>
                <h3 className="font-bold text-gray-900 mb-2">{v.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
