import React, { createContext, useState, useContext } from "react";
import API from "../utils/api";

const BookingContext = createContext(null);

export const BookingProvider = ({ children }) => {
  const [selectedService, setSelectedService] = useState(null);
  const [selectedItems, setSelectedItems] = useState([]);
  const [bookingStep, setBookingStep] = useState(0);
  const [bookingAddress, setBookingAddress] = useState({});
  const [scheduledDate, setScheduledDate] = useState("");
  const [scheduledTime, setScheduledTime] = useState("");
  const [bookings, setBookings] = useState([]);

  const addItem = (item) => {
    setSelectedItems((prev) => {
      const exists = prev.find((i) => i._id === item._id);
      if (exists) {
        return prev.map((i) => (i._id === item._id ? { ...i, quantity: i.quantity + 1 } : i));
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  const removeItem = (itemId) => {
    setSelectedItems((prev) => {
      const exists = prev.find((i) => i._id === itemId);
      if (exists && exists.quantity > 1) {
        return prev.map((i) => (i._id === itemId ? { ...i, quantity: i.quantity - 1 } : i));
      }
      return prev.filter((i) => i._id !== itemId);
    });
  };

  const clearCart = () => {
    setSelectedItems([]);
    setSelectedService(null);
    setBookingStep(0);
    setBookingAddress({});
    setScheduledDate("");
    setScheduledTime("");
  };

  const totalAmount = selectedItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const createBooking = async (phone) => {
    const res = await API.post("/bookings", {
      serviceId: selectedService?._id,
      items: selectedItems.map((i) => ({ serviceItemId: i._id, name: i.name, price: i.price, quantity: i.quantity })),
      address: bookingAddress,
      scheduledDate,
      scheduledTime,
      totalAmount,
      phone,
    });
    clearCart();
    return res.data;
  };

  const fetchBookings = async () => {
    const res = await API.get("/bookings");
    setBookings(res.data.data);
  };

  return (
    <BookingContext.Provider
      value={{
        selectedService, setSelectedService,
        selectedItems, addItem, removeItem, clearCart,
        bookingStep, setBookingStep,
        bookingAddress, setBookingAddress,
        scheduledDate, setScheduledDate,
        scheduledTime, setScheduledTime,
        totalAmount, createBooking,
        bookings, fetchBookings,
      }}
    >
      {children}
    </BookingContext.Provider>
  );
};

export const useBooking = () => {
  const context = useContext(BookingContext);
  if (!context) throw new Error("useBooking must be used within BookingProvider");
  return context;
};
