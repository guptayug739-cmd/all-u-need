const express = require("express");
const router = express.Router();
const { getServices, getServiceById, createService, updateService, deleteService } = require("../controllers/serviceController");
const { auth, authorize } = require("../middleware/auth");

router.route("/").get(getServices).post(auth, authorize("admin"), createService);
router.route("/:id").get(getServiceById).put(auth, authorize("admin"), updateService).delete(auth, authorize("admin"), deleteService);

module.exports = router;
