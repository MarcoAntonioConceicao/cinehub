import dbPromise from "../db/connection.js";

export async function getFavorites(req, res) {
  const db = await dbPromise; // 👈 Espera a conexão
  const favorites = await db.all("SELECT * FROM favorites");
  res.json(favorites);
}

export async function addFavorite(req, res) {
  const db = await dbPromise; // 👈 Espera a conexão
  const { id, title, poster_path, vote_average } = req.body;

  await db.run(
    "INSERT OR IGNORE INTO favorites (id, title, poster_path, vote_average) VALUES (?, ?, ?, ?)",
    [id, title, poster_path, vote_average]
  );
  res.json({ message: "✅ Filme adicionado aos favoritos!" });
}

export async function removeFavorite(req, res) {
  const db = await dbPromise; // 👈 Espera a conexão
  const { id } = req.params;
  await db.run("DELETE FROM favorites WHERE id = ?", [id]);
  res.json({ message: "❌ Filme removido dos favoritos!" });
}
