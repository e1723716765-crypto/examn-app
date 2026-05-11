import * as SQLite from "expo-sqlite";

let db: SQLite.SQLiteDatabase | null = null;

export const getDatabase = (): SQLite.SQLiteDatabase => {
  if (!db) {
    db = SQLite.openDatabaseSync("gadgets.db");
  }

  return db;
};

export const initDatabase = async (): Promise<void> => {
  try {
    const database = getDatabase();

    await database.execAsync(`
      CREATE TABLE IF NOT EXISTS gadgets (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        brand TEXT NOT NULL,
        category TEXT NOT NULL,
        price REAL NOT NULL,
        purchaseYear INTEGER NOT NULL
      );
    `);

    console.log("Database initialized");
  } catch (error) {
    console.error("Database init error:", error);
    throw error;
  }
};