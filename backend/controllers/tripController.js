const { getDB } = require("../config/db");
const { generateTripPlan } = require("../services/geminiService");

exports.createTrip = async (req, res) => {
  try {
    const {
      destination,
      days,
      budget,
      interests,
    } = req.body;

    if (
      !destination ||
      !days ||
      !budget ||
      !interests
    ) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    const aiResponse = await generateTripPlan(
      destination,
      days,
      budget,
      interests
    );

    let parsedData;

    try {
      const cleanedResponse = aiResponse
        .replace(/```json/g, "")
        .replace(/```/g, "")
        .trim();

      parsedData = JSON.parse(cleanedResponse);
    } catch (err) {
      console.log("AI JSON Parse Error:", err);

      return res.status(500).json({
        success: false,
        message: "Failed to parse AI response",
      });
    }

    const db = getDB();

    const result = await db.run(
      `
      INSERT INTO trips (
        userId,
        destination,
        days,
        budget,
        interests,
        itinerary,
        estimatedBudget,
        hotels
      )
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
      `,
      [
        req.user.id,
        destination,
        days,
        budget,
        interests,
        JSON.stringify(parsedData.itinerary || []),
        JSON.stringify(parsedData.budget || {}),
        JSON.stringify(parsedData.hotels || []),
      ]
    );

    res.status(201).json({
      success: true,
      tripId: result.lastID,
      trip: parsedData,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "AI Trip Generation Failed",
    });
  }
};

exports.getUserTrips = async (req, res) => {
  try {
    const db = getDB();

    const trips = await db.all(
      `
      SELECT *
      FROM trips
      WHERE userId = ?
      ORDER BY createdAt DESC
      `,
      [req.user.id]
    );

    res.json({
      success: true,
      trips,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch trips",
    });
  }
};

exports.getSingleTrip = async (req, res) => {
  try {
    const db = getDB();

    const trip = await db.get(
      `
      SELECT *
      FROM trips
      WHERE id = ?
      AND userId = ?
      `,
      [req.params.id, req.user.id]
    );

    if (!trip) {
      return res.status(404).json({
        success: false,
        message: "Trip not found",
      });
    }

    res.json({
      success: true,
      trip,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch trip",
    });
  }
};

exports.updateTripItinerary = async (
  req,
  res
) => {
  try {
    const { itinerary } = req.body;

    const db = getDB();

    const trip = await db.get(
      `
      SELECT *
      FROM trips
      WHERE id = ?
      AND userId = ?
      `,
      [req.params.id, req.user.id]
    );

    if (!trip) {
      return res.status(404).json({
        success: false,
        message: "Trip not found",
      });
    }

    await db.run(
      `
      UPDATE trips
      SET
      itinerary = ?,
      updatedAt = CURRENT_TIMESTAMP
      WHERE id = ?
      `,
      [
        JSON.stringify(itinerary),
        req.params.id,
      ]
    );

    res.json({
      success: true,
      message: "Trip updated",
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Update failed",
    });
  }
};

exports.deleteTrip = async (req, res) => {
  try {
    const db = getDB();

    await db.run(
      `
      DELETE FROM trips
      WHERE id = ?
      AND userId = ?
      `,
      [req.params.id, req.user.id]
    );

    res.json({
      success: true,
      message: "Trip deleted successfully",
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Delete failed",
    });
  }
};