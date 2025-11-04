import sqlite3 from "sqlite3";
import { open } from "sqlite";

const dbPromise = open({
  filename: "./cinehub.db",
  driver: sqlite3.Database
});

const init = async () => {
  const db = await dbPromise;
  await db.exec(`
    CREATE TABLE IF NOT EXISTS favorites (
      id INTEGER PRIMARY KEY,
      title TEXT,
      poster_path TEXT,
      vote_average REAL
    );
  `);
  console.log("✅ Banco de dados inicializado");
};

init();

export default dbPromise;
