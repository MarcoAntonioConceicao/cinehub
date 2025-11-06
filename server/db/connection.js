import sqlite3 from "sqlite3";
import { open } from "sqlite";

const dbPromise = open({
  filename: "./cinehub.db",
  driver: sqlite3.Database,
});

const init = async () => {
  const db = await dbPromise;

  // 🔹 Cria a tabela com todos os campos necessários
  await db.exec(`
    CREATE TABLE IF NOT EXISTS favorites (
      id INTEGER PRIMARY KEY,
      title TEXT,
      poster_path TEXT,
      vote_average REAL,
      release_date TEXT,
      overview TEXT
    );
  `);

  console.log("✅ Banco de dados inicializado com colunas atualizadas.");
};

init();

export default dbPromise;
