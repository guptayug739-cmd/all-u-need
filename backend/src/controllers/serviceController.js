const Service = require("../models/Service");
const asyncHandler = require("../middleware/asyncHandler");

// GET /api/services
exports.getServices = asyncHandler(async (req, res) => {
  const services = await Service.find({ isActive: true }).sort({ displayOrder: 1 });
  res.json({ success: true, count: services.length, data: services });
});

// GET /api/services/:id
exports.getServiceById = asyncHandler(async (req, res) => {
  const service = await Service.findById(req.params.id);
  if (!service) {
    return res.status(404).json({ success: false, message: "Service not found" });
  }
  res.json({ success: true, data: service });
});

// POST /api/services
exports.createService = asyncHandler(async (req, res) => {
  const service = await Service.create(req.body);
  res.status(201).json({ success: true, data: service });
});

// PUT /api/services/:id
exports.updateService = asyncHandler(async (req, res) => {
  const service = await Service.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
  if (!service) {
    return res.status(404).json({ success: false, message: "Service not found" });
  }
  res.json({ success: true, data: service });
});

// DELETE /api/services/:id
exports.deleteService = asyncHandler(async (req, res) => {
  const service = await Service.findByIdAndDelete(req.params.id);
  if (!service) {
    return res.status(404).json({ success: false, message: "Service not found" });
  }
  res.json({ success: true, message: "Service deleted" });
});
