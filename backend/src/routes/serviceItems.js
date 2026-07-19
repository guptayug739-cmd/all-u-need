const express = require("express");
const router = express.Router();
const { getServiceItems, getServiceItemById, createServiceItem, updateServiceItem, deleteServiceItem } = require("../controllers/serviceItemController");
const { auth, authorize } = require("../middleware/auth");

router.route("/").get(getServiceItems).post(auth, authorize("admin"), createServiceItem);
router.route("/:id").get(getServiceItemById).put(auth, authorize("admin"), updateServiceItem).delete(auth, authorize("admin"), deleteServiceItem);

module.exports = router;
