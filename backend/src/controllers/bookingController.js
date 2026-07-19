const Booking = require("../models/Booking");
const asyncHandler = require("../middleware/asyncHandler");

// POST /api/bookings
exports.createBooking = asyncHandler(async (req, res) => {
  const booking = await Booking.create({ ...req.body, userId: req.userId });
  res.status(201).json({ success: true, data: booking });
});

// GET /api/bookings
exports.getBookings = asyncHandler(async (req, res) => {
  const filter = { userId: req.userId };
  if (req.query.status) filter.status = req.query.status;

  const bookings = await Booking.find(filter)
    .populate("serviceId", "category")
    .sort({ createdAt: -1 });

  res.json({ success: true, count: bookings.length, data: bookings });
});

// GET /api/bookings/:id
exports.getBookingById = asyncHandler(async (req, res) => {
  const booking = await Booking.findById(req.params.id).populate("serviceId", "category");
  if (!booking) {
    return res.status(404).json({ success: false, message: "Booking not found" });
  }
  res.json({ success: true, data: booking });
});

// PATCH /api/bookings/:id/status
exports.updateBookingStatus = asyncHandler(async (req, res) => {
  const { status } = req.body;
  const booking = await Booking.findByIdAndUpdate(req.params.id, { status }, { new: true, runValidators: true });
  if (!booking) {
    return res.status(404).json({ success: false, message: "Booking not found" });
  }
  res.json({ success: true, data: booking });
});

// DELETE /api/bookings/:id
exports.deleteBooking = asyncHandler(async (req, res) => {
  const booking = await Booking.findByIdAndDelete(req.params.id);
  if (!booking) {
    return res.status(404).json({ success: false, message: "Booking not found" });
  }
  res.json({ success: true, message: "Booking cancelled" });
});
