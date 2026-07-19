import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useBooking } from "../context/BookingContext";
import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";
import { FiMapPin, FiCalendar, FiClock, FiArrowLeft, FiCheck, FiPhone } from "react-icons/fi";

export default function BookingPage() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const {
    selectedItems, totalAmount,
    bookingAddress, setBookingAddress,
    scheduledDate, setScheduledDate,
    scheduledTime, setScheduledTime,
    createBooking, bookingStep, setBookingStep,
  } = useBooking();

  const [loading, setLoading] = useState(false);
  const phone = user?.phone || "";

  const timeSlots = [
    "9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM",
    "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM",
    "5:00 PM", "6:00 PM", "7:00 PM", "8:00 PM",
  ];

  const steps = [
    { label: "Address", icon: <FiMapPin className="w-5 h-5" /> },
    { label: "Schedule", icon: <FiCalendar className="w-5 h-5" /> },
    { label: "Confirm", icon: <FiCheck className="w-5 h-5" /> },
  ];

  const handleAddressSubmit = () => {
    if (!bookingAddress.street || !bookingAddress.city || !bookingAddress.pincode) {
      toast.error("Please fill in all address fields");
      return;
    }
    setBookingStep(2);
  };

  const handleScheduleSubmit = () => {
    if (!scheduledDate || !scheduledTime) {
      toast.error("Please select date and time");
      return;
    }
    setBookingStep(3);
  };

  const handleConfirmBooking = async () => {
    setLoading(true);
    try {
      await createBooking(phone);
      toast.success("Booking confirmed! You'll receive a confirmation shortly.");
      navigate("/bookings");
    } catch (err) {
      toast.error(err.response?.data?.message || "Booking failed");
    }
    setLoading(false);
  };

  if (selectedItems.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">No items selected</h2>
          <p className="text-gray-500 mb-6">Please select services first</p>
          <button onClick={() => navigate("/services")} className="btn-primary">Browse Services</button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-br from-brand-600 to-indigo-800 py-6">
        <div className="max-w-3xl mx-auto px-4">
          <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-white/80 hover:text-white mb-3 transition-colors">
            <FiArrowLeft className="w-4 h-4" /> Back
          </button>
          <h1 className="text-2xl font-bold text-white">Book Service</h1>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 py-8">
        <div className="flex items-center justify-center mb-8">
          {steps.map((s, i) => (
            <React.Fragment key={i}>
              <div className={`flex items-center gap-2 ${bookingStep > i ? "text-brand-600" : bookingStep === i ? "text-brand-600" : "text-gray-400"}`}>
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold text-sm ${bookingStep > i ? "bg-brand-600 text-white" : bookingStep === i ? "bg-brand-100 text-brand-600 border-2 border-brand-600" : "bg-gray-100 text-gray-400"}`}>
                  {bookingStep > i ? <FiCheck className="w-5 h-5" /> : i + 1}
                </div>
                <span className="text-sm font-medium hidden sm:block">{s.label}</span>
              </div>
              {i < steps.length - 1 && <div className={`w-12 sm:w-20 h-0.5 mx-2 ${bookingStep > i ? "bg-brand-600" : "bg-gray-200"}`} />}
            </React.Fragment>
          ))}
        </div>

        {bookingStep === 1 && (
          <div className="bg-white rounded-2xl p-8 shadow-sm">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Enter Your Address</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">House / Flat No.</label>
                <input
                  type="text"
                  value={bookingAddress.street || ""}
                  onChange={(e) => setBookingAddress({ ...bookingAddress, street: e.target.value })}
                  placeholder="Enter house/flat number"
                  className="input-field"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">City</label>
                  <input
                    type="text"
                    value={bookingAddress.city || ""}
                    onChange={(e) => setBookingAddress({ ...bookingAddress, city: e.target.value })}
                    placeholder="City"
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Pincode</label>
                  <input
                    type="text"
                    value={bookingAddress.pincode || ""}
                    onChange={(e) => setBookingAddress({ ...bookingAddress, pincode: e.target.value })}
                    placeholder="Pincode"
                    className="input-field"
                    maxLength={6}
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Landmark (optional)</label>
                <input
                  type="text"
                  value={bookingAddress.landmark || ""}
                  onChange={(e) => setBookingAddress({ ...bookingAddress, landmark: e.target.value })}
                  placeholder="Nearby landmark"
                  className="input-field"
                />
              </div>
              <button onClick={handleAddressSubmit} className="btn-primary w-full mt-4">Continue</button>
            </div>
          </div>
        )}

        {bookingStep === 2 && (
          <div className="bg-white rounded-2xl p-8 shadow-sm">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Choose Date & Time</h2>
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  <FiCalendar className="w-4 h-4 inline mr-1" /> Select Date
                </label>
                <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                  {Array.from({ length: 7 }).map((_, i) => {
                    const date = new Date();
                    date.setDate(date.getDate() + i);
                    const dateStr = date.toISOString().split("T")[0];
                    const label = i === 0 ? "Today" : i === 1 ? "Tomorrow" : date.toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" });
                    return (
                      <button
                        key={i}
                        onClick={() => setScheduledDate(dateStr)}
                        className={`p-3 rounded-xl text-center text-sm font-medium transition-all ${
                          scheduledDate === dateStr ? "bg-brand-600 text-white shadow-lg shadow-brand-600/25" : "bg-gray-50 text-gray-700 hover:bg-brand-50"
                        }`}
                      >
                        {label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  <FiClock className="w-4 h-4 inline mr-1" /> Select Time
                </label>
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                  {timeSlots.map((slot) => (
                    <button
                      key={slot}
                      onClick={() => setScheduledTime(slot)}
                      className={`p-3 rounded-xl text-sm font-medium transition-all ${
                        scheduledTime === slot ? "bg-brand-600 text-white shadow-lg shadow-brand-600/25" : "bg-gray-50 text-gray-700 hover:bg-brand-50"
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex gap-3 mt-6">
                <button onClick={() => setBookingStep(1)} className="btn-secondary flex-1">Back</button>
                <button onClick={handleScheduleSubmit} className="btn-primary flex-1">Continue</button>
              </div>
            </div>
          </div>
        )}

        {bookingStep === 3 && (
          <div className="space-y-4">
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Booking Summary</h2>
              <div className="space-y-3">
                {selectedItems.map((item) => (
                  <div key={item._id} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
                    <div>
                      <p className="font-medium text-gray-900">{item.name}</p>
                      <p className="text-sm text-gray-500">Qty: {item.quantity}</p>
                    </div>
                    <p className="font-semibold text-gray-900">₹{item.price * item.quantity}</p>
                  </div>
                ))}
              </div>
              <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
                <span className="text-lg font-bold text-gray-900">Total</span>
                <span className="text-2xl font-bold text-brand-600">₹{totalAmount}</span>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <FiMapPin className="w-5 h-5 text-gray-400 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-gray-900">Address</p>
                    <p className="text-sm text-gray-500">{bookingAddress.street}, {bookingAddress.city} - {bookingAddress.pincode}</p>
                    {bookingAddress.landmark && <p className="text-xs text-gray-400">Landmark: {bookingAddress.landmark}</p>}
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <FiCalendar className="w-5 h-5 text-gray-400 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-gray-900">Date & Time</p>
                    <p className="text-sm text-gray-500">{scheduledDate} at {scheduledTime}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <FiPhone className="w-5 h-5 text-gray-400 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-gray-900">Phone</p>
                    <p className="text-sm text-gray-500">+91 {phone}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex gap-3">
              <button onClick={() => setBookingStep(2)} className="btn-secondary flex-1">Back</button>
              <button onClick={handleConfirmBooking} disabled={loading} className="btn-primary flex-1 disabled:opacity-50">
                {loading ? "Booking..." : "Confirm Booking"}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
