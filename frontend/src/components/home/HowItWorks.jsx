import React from "react";
import { FiClock, FiShield, FiStar, FiCheckCircle } from "react-icons/fi";

const steps = [
  {
    icon: <FiCheckCircle className="w-7 h-7" />,
    title: "Choose a Service",
    description: "Browse through our wide range of professional home services and select what you need.",
    color: "from-blue-500 to-blue-600",
  },
  {
    icon: <FiClock className="w-7 h-7" />,
    title: "Pick a Time Slot",
    description: "Choose a convenient date and time. We service from 8 AM to 9 PM, 7 days a week.",
    color: "from-brand-500 to-brand-600",
  },
  {
    icon: <FiShield className="w-7 h-7" />,
    title: "Hassle-Free Service",
    description: "Our verified professional will arrive at your doorstep, fully equipped to deliver quality service.",
    color: "from-amber-500 to-orange-500",
  },
  {
    icon: <FiStar className="w-7 h-7" />,
    title: "Rate & Review",
    description: "After the service, rate your experience. Your feedback helps us maintain quality standards.",
    color: "from-green-500 to-emerald-500",
  },
];

export default function HowItWorks() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="section-title">How It Works</h2>
          <p className="section-subtitle">Simple steps to get your home service booked</p>
        </div>

        <div className="grid md:grid-cols-4 gap-8">
          {steps.map((step, i) => (
            <div key={i} className="relative">
              {i < steps.length - 1 && (
                <div className="hidden md:block absolute top-12 left-[60%] w-[80%] border-t-2 border-dashed border-gray-200" />
              )}
              <div className="relative bg-white rounded-2xl p-6 text-center">
                <div className={`w-24 h-24 mx-auto mb-6 bg-gradient-to-br ${step.color} rounded-3xl flex items-center justify-center text-white shadow-lg`}>
                  {step.icon}
                </div>
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
                  <span className="text-sm font-bold text-gray-500">{i + 1}</span>
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{step.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
