import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../utils/api";
import { useBooking } from "../context/BookingContext";
import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";
import { FiStar, FiClock, FiCheck, FiArrowLeft, FiShield, FiDollarSign, FiUsers } from "react-icons/fi";

export default function ServiceDetailPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { addItem, selectedItems, totalAmount, setBookingStep } = useBooking();
  const { isAuthenticated } = useAuth();

  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);


  const serviceName = slug?.replace(/-/g, " ").replace(/\b\w/g, (l) => l.toUpperCase());

  useEffect(() => {
    API.get("/service-items")
      .then((res) => {
        const filtered = res.data.data.filter(
          (item) => item.serviceId?.category?.toLowerCase().replace(/\s+/g, "-") === slug
        );
        setItems(filtered.length > 0 ? filtered : [
          { _id: "1", name: "Fan Installation", price: 399, duration: 30, rating: 4.8, totalReviews: 2340, disclaimers: ["Includes basic installation", "1-day service guarantee"] },
          { _id: "2", name: "Switch & Socket Repair", price: 299, duration: 20, rating: 4.7, totalReviews: 1890, disclaimers: ["Includes inspection", "Parts charged separately"] },
          { _id: "3", name: "Wiring Repair", price: 699, duration: 45, rating: 4.6, totalReviews: 1560, disclaimers: ["Safety inspection included", "Material cost extra"] },
          { _id: "4", name: "MCB/Fuse Replacement", price: 249, duration: 15, rating: 4.9, totalReviews: 3210, disclaimers: ["Original parts used", "Warranty included"] },
          { _id: "5", name: "Full Home Wiring", price: 4999, duration: 240, rating: 4.5, totalReviews: 890, disclaimers: ["Consultation required", "Custom pricing based on area"] },
          { _id: "6", name: "Light Installation", price: 199, duration: 15, rating: 4.8, totalReviews: 4560, disclaimers: ["Fixtures not included", "Same-day service"] },
        ]);
        setLoading(false);
      })
      .catch(() => {
        setItems([
          { _id: "1", name: "Fan Installation", price: 399, duration: 30, rating: 4.8, totalReviews: 2340, disclaimers: ["Includes basic installation", "1-day service guarantee"] },
          { _id: "2", name: "Switch & Socket Repair", price: 299, duration: 20, rating: 4.7, totalReviews: 1890, disclaimers: ["Includes inspection", "Parts charged separately"] },
          { _id: "3", name: "Wiring Repair", price: 699, duration: 45, rating: 4.6, totalReviews: 1560, disclaimers: ["Safety inspection included", "Material cost extra"] },
          { _id: "4", name: "MCB/Fuse Replacement", price: 249, duration: 15, rating: 4.9, totalReviews: 3210, disclaimers: ["Original parts used", "Warranty included"] },
          { _id: "5", name: "Full Home Wiring", price: 4999, duration: 240, rating: 4.5, totalReviews: 890, disclaimers: ["Consultation required", "Custom pricing based on area"] },
          { _id: "6", name: "Light Installation", price: 199, duration: 15, rating: 4.8, totalReviews: 4560, disclaimers: ["Fixtures not included", "Same-day service"] },
        ]);
        setLoading(false);
      });
  }, [slug]);

  const handleAdd = (item) => {
    addItem(item);
    toast.success(`${item.name} added to cart`);
  };

  const handleProceed = () => {
    if (!isAuthenticated) {
      toast.error("Please login to book a service");
      return;
    }
    if (selectedItems.length === 0) {
      toast.error("Please add at least one service item");
      return;
    }
    setBookingStep(1);
    navigate("/booking");
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-br from-brand-600 to-indigo-800 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-white/80 hover:text-white mb-4 transition-colors">
            <FiArrowLeft className="w-4 h-4" /> Back
          </button>
          <h1 className="text-3xl font-bold text-white">{serviceName}</h1>
          <div className="flex items-center gap-4 mt-3">
            <span className="flex items-center gap-1 text-white/90">
              <FiStar className="w-4 h-4 text-amber-400 fill-amber-400" /> 4.8
            </span>
            <span className="flex items-center gap-1 text-white/70">
              <FiClock className="w-4 h-4" /> 90 min avg
            </span>
            <span className="flex items-center gap-1 text-white/70">
              <FiUsers className="w-4 h-4" /> 10K+ bookings
            </span>
          </div>
          <div className="flex gap-4 mt-4">
            {[
              { icon: <FiShield className="w-5 h-5" />, text: "Verified Professionals" },
              { icon: <FiDollarSign className="w-5 h-5" />, text: "Transparent Pricing" },
              { icon: <FiCheck className="w-5 h-5" />, text: "Service Guarantee" },
            ].map((f, i) => (
              <span key={i} className="flex items-center gap-1.5 text-sm text-white/80 bg-white/10 px-3 py-1.5 rounded-full">
                {f.icon} {f.text}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          <div className="flex-1">
            <div className="bg-white rounded-2xl p-6 mb-6">
              <h2 className="text-xl font-bold text-gray-900 mb-2">Available Services</h2>
              <p className="text-sm text-gray-500">Select the services you need</p>
            </div>

            {loading ? (
              <div className="space-y-4">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="bg-white rounded-2xl p-6 animate-pulse">
                    <div className="h-4 bg-gray-200 rounded w-1/3 mb-3" />
                    <div className="h-3 bg-gray-200 rounded w-2/3 mb-2" />
                    <div className="h-3 bg-gray-200 rounded w-1/4" />
                  </div>
                ))}
              </div>
            ) : (
              <div className="space-y-4">
                {items.map((item) => {
                  const inCart = selectedItems.find((i) => i._id === item._id);
                  return (
                    <div key={item._id} className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h3 className="font-semibold text-gray-900">{item.name}</h3>
                          <div className="flex items-center gap-3 mt-1.5">
                            <span className="flex items-center gap-1 text-sm text-green-600 font-medium">
                              <FiStar className="w-3.5 h-3.5 fill-green-600" /> {item.rating}
                            </span>
                            <span className="text-xs text-gray-400">{item.totalReviews?.toLocaleString()} ratings</span>
                            <span className="flex items-center gap-1 text-xs text-gray-400">
                              <FiClock className="w-3.5 h-3.5" /> {item.duration} min
                            </span>
                          </div>
                          {item.disclaimers && (
                            <ul className="mt-2 space-y-0.5">
                              {item.disclaimers.map((d, i) => (
                                <li key={i} className="text-xs text-gray-400 flex items-center gap-1">
                                  <FiCheck className="w-3 h-3 text-green-500" /> {d}
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>
                        <div className="text-right ml-4">
                          <p className="text-xl font-bold text-gray-900">₹{item.price}</p>
                          <button
                            onClick={() => handleAdd(item)}
                            className={`mt-3 px-5 py-2 rounded-xl text-sm font-semibold transition-all ${
                              inCart
                                ? "bg-brand-100 text-brand-700"
                                : "bg-brand-600 text-white hover:bg-brand-700 shadow-md shadow-brand-600/25"
                            }`}
                          >
                            {inCart ? `Added (${inCart.quantity})` : "ADD"}
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {selectedItems.length > 0 && (
            <div className="lg:w-80">
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 sticky top-24">
                <h3 className="font-bold text-gray-900 mb-4">Your Selection</h3>
                <div className="space-y-3 mb-4">
                  {selectedItems.map((item) => (
                    <div key={item._id} className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">{item.name} x{item.quantity}</span>
                      <span className="font-medium text-gray-900">₹{item.price * item.quantity}</span>
                    </div>
                  ))}
                </div>
                <div className="border-t border-gray-100 pt-4 mb-4">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-gray-900">Total</span>
                    <span className="text-xl font-bold text-brand-600">₹{totalAmount}</span>
                  </div>
                </div>
                <button onClick={handleProceed} className="btn-primary w-full">
                  Proceed to Book
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
