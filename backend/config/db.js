const sqlite3 = require("sqlite3");
const { open } = require("sqlite");

let db;

async function connectDB() {
  db = await open({
    filename: "./travelplanner.db",
    driver: sqlite3.Database,
  });

  await db.exec(`
  
  CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT UNIQUE NOT NULL,
      password TEXT NOT NULL,
      createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS trips (
      id INTEGER PRIMARY KEY AUTOINCREMENT,

      userId INTEGER NOT NULL,

      destination TEXT NOT NULL,
      days INTEGER NOT NULL,
      budget TEXT NOT NULL,
      interests TEXT NOT NULL,

      itinerary TEXT,
      estimatedBudget TEXT,
      hotels TEXT,

      createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
      updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP,

      FOREIGN KEY(userId) REFERENCES users(id)
  );

  `);

  console.log("✅ SQLite Connected");
}

function getDB() {
  return db;
}

module.exports = {
  connectDB,
  getDB,
};