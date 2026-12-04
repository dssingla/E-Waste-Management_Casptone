const express = require("express");
const { authenticate, authorize } = require("../middleware/auth.middleware");

const {
  createPickup,
  getPickups,
  getPickup,
  updateStatus,
  deletePickup,
} = require("../controllers/pickup.controller");

const router = express.Router();


router.use(authenticate);

router.post("/", createPickup);

router.get("/", getPickups);

router.get("/:id", getPickup);

router.patch(
  "/:id/status",
  authorize("ADMIN", "COLLECTOR", "RECYCLER"),
  updateStatus,
);

router.delete("/:id", authorize("ADMIN"), deletePickup);

module.exports = router;
