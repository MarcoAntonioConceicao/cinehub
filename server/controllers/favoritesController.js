import dbPromise from "../db/connection.js";

// 🔹 Retorna todos os favoritos
export async function getFavorites(req, res) {
  try {
    const db = await dbPromise;
    const favorites = await db.all("SELECT * FROM favorites");
    res.json(favorites);
  } catch (err) {
    console.error("Erro ao buscar favoritos:", err);
    res.status(500).json({ error: "Erro ao buscar favoritos" });
  }
}

// 🔹 Adiciona um novo favorito com todos os campos relevantes
export async function addFavorite(req, res) {
  try {
    const db = await dbPromise;
    const {
      id,
      title,
      poster_path,
      vote_average,
      release_date,
      overview,
    } = req.body;

    await db.run(
      `INSERT OR IGNORE INTO favorites
       (id, title, poster_path, vote_average, release_date, overview)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [id, title, poster_path, vote_average, release_date, overview]
    );

    res.json({ message: "🎬 Filme adicionado aos favoritos!" });
  } catch (err) {
    console.error("Erro ao adicionar favorito:", err);
    res.status(500).json({ error: "Erro ao adicionar favorito" });
  }
}

// 🔹 Remove um favorito pelo ID
export async function removeFavorite(req, res) {
  try {
    const db = await dbPromise;
    const { id } = req.params;
    await db.run("DELETE FROM favorites WHERE id = ?", [id]);
    res.json({ message: "❌ Filme removido dos favoritos!" });
  } catch (err) {
    console.error("Erro ao remover favorito:", err);
    res.status(500).json({ error: "Erro ao remover favorito" });
  }
}
