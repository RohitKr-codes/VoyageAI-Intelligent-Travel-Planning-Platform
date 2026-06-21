const { getDB } = require("../config/db");

class User {
  static async findByEmail(email) {
    const db = getDB();
    return db.get(
      "SELECT * FROM users WHERE email = ?",
      [email]
    );
  }
}

module.exports = User;