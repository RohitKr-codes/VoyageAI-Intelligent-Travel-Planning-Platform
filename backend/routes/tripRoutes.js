const express = require("express");

const router = express.Router();

const authMiddleware = require(
  "../middleware/authMiddleware"
);

const {
  createTrip,
  getUserTrips,
  getSingleTrip,
  updateTripItinerary,
  deleteTrip,
} = require(
  "../controllers/tripController"
);

router.post(
  "/",
  authMiddleware,
  createTrip
);

router.get(
  "/",
  authMiddleware,
  getUserTrips
);

router.get(
  "/:id",
  authMiddleware,
  getSingleTrip
);

router.put(
  "/:id/itinerary",
  authMiddleware,
  updateTripItinerary
);

router.delete(
  "/:id",
  authMiddleware,
  deleteTrip
);

module.exports = router;