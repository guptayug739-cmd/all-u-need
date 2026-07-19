const ServiceItem = require("../models/ServiceItem");
const asyncHandler = require("../middleware/asyncHandler");

// GET /api/service-items?serviceId=xxx
exports.getServiceItems = asyncHandler(async (req, res) => {
  const filter = { isActive: true };
  if (req.query.serviceId) filter.serviceId = req.query.serviceId;
  if (req.query.category) filter.category = req.query.category;

  const items = await ServiceItem.find(filter).populate("serviceId", "category");
  res.json({ success: true, count: items.length, data: items });
});

// GET /api/service-items/:id
exports.getServiceItemById = asyncHandler(async (req, res) => {
  const item = await ServiceItem.findById(req.params.id).populate("serviceId", "category");
  if (!item) {
    return res.status(404).json({ success: false, message: "Service item not found" });
  }
  res.json({ success: true, data: item });
});

// POST /api/service-items
exports.createServiceItem = asyncHandler(async (req, res) => {
  const item = await ServiceItem.create(req.body);
  res.status(201).json({ success: true, data: item });
});

// PUT /api/service-items/:id
exports.updateServiceItem = asyncHandler(async (req, res) => {
  const item = await ServiceItem.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
  if (!item) {
    return res.status(404).json({ success: false, message: "Service item not found" });
  }
  res.json({ success: true, data: item });
});

// DELETE /api/service-items/:id
exports.deleteServiceItem = asyncHandler(async (req, res) => {
  const item = await ServiceItem.findByIdAndDelete(req.params.id);
  if (!item) {
    return res.status(404).json({ success: false, message: "Service item not found" });
  }
  res.json({ success: true, message: "Service item deleted" });
});
