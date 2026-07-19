const express = require("express");
const router = express.Router();
const { createBooking, getBookings, getBookingById, updateBookingStatus, deleteBooking } = require("../controllers/bookingController");
const { auth } = require("../middleware/auth");

router.use(auth);
router.route("/").get(getBookings).post(createBooking);
router.route("/:id").get(getBookingById).delete(deleteBooking);
router.patch("/:id/status", updateBookingStatus);

module.exports = router;
