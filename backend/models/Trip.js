const { getDB } = require("../config/db");

class Trip {
  static async findByUser(userId) {
    const db = getDB();

    return db.all(
      "SELECT * FROM trips WHERE userId = ?",
      [userId]
    );
  }
}

module.exports = Trip;