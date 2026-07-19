const Professional = require("../models/Professional");
const asyncHandler = require("../middleware/asyncHandler");

// GET /api/professionals?city=xxx&category=xxx
exports.getProfessionals = asyncHandler(async (req, res) => {
  const filter = {};
  if (req.query.city) filter.city = req.query.city;
  if (req.query.category) filter.category = req.query.category;
  if (req.query.isAvailable) filter.isAvailable = req.query.isAvailable === "true";

  const professionals = await Professional.find(filter).sort({ rating: -1 });
  res.json({ success: true, count: professionals.length, data: professionals });
});

// GET /api/professionals/:id
exports.getProfessionalById = asyncHandler(async (req, res) => {
  const professional = await Professional.findById(req.params.id).populate("reviews.userId", "name");
  if (!professional) {
    return res.status(404).json({ success: false, message: "Professional not found" });
  }
  res.json({ success: true, data: professional });
});

// POST /api/professionals
exports.createProfessional = asyncHandler(async (req, res) => {
  const professional = await Professional.create(req.body);
  res.status(201).json({ success: true, data: professional });
});

// PUT /api/professionals/:id
exports.updateProfessional = asyncHandler(async (req, res) => {
  const professional = await Professional.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!professional) {
    return res.status(404).json({ success: false, message: "Professional not found" });
  }
  res.json({ success: true, data: professional });
});

// DELETE /api/professionals/:id
exports.deleteProfessional = asyncHandler(async (req, res) => {
  const professional = await Professional.findByIdAndDelete(req.params.id);
  if (!professional) {
    return res.status(404).json({ success: false, message: "Professional not found" });
  }
  res.json({ success: true, message: "Professional deleted" });
});

// POST /api/professionals/:id/reviews
exports.addReview = asyncHandler(async (req, res) => {
  const professional = await Professional.findById(req.params.id);
  if (!professional) {
    return res.status(404).json({ success: false, message: "Professional not found" });
  }

  const { rating, comment } = req.body;

  professional.reviews.push({ userId: req.userId, name: req.user.name, rating, comment });
  professional.totalReviews = professional.reviews.length;
  professional.rating = professional.reviews.reduce((acc, r) => acc + r.rating, 0) / professional.reviews.length;
  if (rating === 5) professional.fiveStarCount += 1;

  await professional.save();
  res.json({ success: true, data: professional });
});
