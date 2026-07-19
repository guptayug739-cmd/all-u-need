import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import API from "../../utils/api";
import { FiZap, FiDroplet, FiWind, FiHome, FiTool, FiScissors, FiShield, FiTrash2 } from "react-icons/fi";

const iconMap = {
  electrician: <FiZap className="w-7 h-7" />,
  plumber: <FiDroplet className="w-7 h-7" />,
  "ac repair": <FiWind className="w-7 h-7" />,
  cleaning: <FiHome className="w-7 h-7" />,
  painting: <FiTool className="w-7 h-7" />,
  salon: <FiScissors className="w-7 h-7" />,
  "pest control": <FiShield className="w-7 h-7" />,
  appliance: <FiTrash2 className="w-7 h-7" />,
};

const defaultServices = [
  { _id: "1", category: "Electricians", icon: "electrician", description: "Expert electricians for all your needs" },
  { _id: "2", category: "Plumbers", icon: "plumber", description: "Professional plumbing services" },
  { _id: "3", category: "AC Repair", icon: "ac repair", description: "AC installation & repair" },
  { _id: "4", category: "Cleaning", icon: "cleaning", description: "Deep cleaning & disinfection" },
  { _id: "5", category: "Painting", icon: "painting", description: "Professional painting services" },
  { _id: "6", category: "Salon", icon: "salon", description: "Beauty & grooming at home" },
  { _id: "7", category: "Pest Control", icon: "pest control", description: "Effective pest management" },
  { _id: "8", category: "Appliance Repair", icon: "appliance", description: "All appliance repairs" },
];

export default function ServiceCategories() {
  const [services, setServices] = useState(defaultServices);
  const navigate = useNavigate();

  useEffect(() => {
    API.get("/services")
      .then((res) => {
        if (res.data.data.length > 0) setServices(res.data.data);
      })
      .catch(() => {});
  }, []);

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="section-title">Our Services</h2>
          <p className="section-subtitle">Choose from a wide range of professional home services</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {services.map((service) => (
            <button
              key={service._id}
              onClick={() => navigate(`/services/${service.category?.toLowerCase().replace(/\s+/g, "-")}`)}
              className="group card p-6 text-center hover:-translate-y-1 transition-all duration-300 cursor-pointer"
            >
              <div className="w-16 h-16 mx-auto mb-4 bg-brand-50 rounded-2xl flex items-center justify-center text-brand-600 group-hover:bg-brand-600 group-hover:text-white transition-all duration-300">
                {iconMap[service.icon?.toLowerCase()] || <FiZap className="w-7 h-7" />}
              </div>
              <h3 className="font-semibold text-gray-900 mb-1">{service.category}</h3>
              <p className="text-xs text-gray-500">{service.description}</p>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
