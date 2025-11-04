import express from "express";
import cors from "cors";
import favoritesRoutes from "./routes/favorites.js";

const app = express();
app.use(cors());
app.use(express.json());

// Rotas de favoritos
app.use("/api/favorites", favoritesRoutes);

const PORT = 5000;
app.listen(PORT, () => console.log(`✅ Servidor rodando na porta ${PORT}`));
