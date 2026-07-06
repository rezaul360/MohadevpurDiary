import * as SQLite from "expo-sqlite";

let database: SQLite.SQLiteDatabase | null = null;

export async function getDatabase() {
  if (!database) {
    database = await SQLite.openDatabaseAsync("mohadevpur-diary.db");
  }

  return database;
}

export async function initDatabase() {
  const db = await getDatabase();

  await db.execAsync(`
    CREATE TABLE IF NOT EXISTS categories (
      id TEXT PRIMARY KEY NOT NULL,
      title TEXT NOT NULL,
      icon TEXT NOT NULL,
      bgColor TEXT NOT NULL,
      iconColor TEXT NOT NULL,
      isActive INTEGER NOT NULL,
      "order" INTEGER NOT NULL
    );

    CREATE TABLE IF NOT EXISTS contacts (
      id TEXT PRIMARY KEY NOT NULL,
      categoryId TEXT NOT NULL,
      name TEXT NOT NULL,
      designation TEXT,
      organization TEXT,
      address TEXT,
      phone TEXT NOT NULL,
      isActive INTEGER NOT NULL,
      "order" INTEGER NOT NULL
    );

    CREATE TABLE IF NOT EXISTS notices (
      id TEXT PRIMARY KEY NOT NULL,
      text TEXT NOT NULL,
      isActive INTEGER NOT NULL,
      "order" INTEGER NOT NULL
    );
  `);
}
