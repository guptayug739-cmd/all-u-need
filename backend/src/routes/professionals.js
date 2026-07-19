const express = require("express");
const router = express.Router();
const { getProfessionals, getProfessionalById, createProfessional, updateProfessional, deleteProfessional, addReview } = require("../controllers/professionalController");
const { auth, authorize } = require("../middleware/auth");

router.route("/").get(getProfessionals).post(auth, authorize("admin"), createProfessional);
router.route("/:id").get(getProfessionalById).put(auth, authorize("admin"), updateProfessional).delete(auth, authorize("admin"), deleteProfessional);
router.post("/:id/reviews", auth, addReview);

module.exports = router;
