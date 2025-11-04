import React from "react";
import { useFavorites } from "../context/FavoritesContext";
import MovieCard from "../components/MovieCard";

function Favorites() {
  const { favorites } = useFavorites();

  const handleShare = () => {
    if (favorites.length === 0) return alert("Nenhum filme favorito para compartilhar.");
    const ids = favorites.map((m) => m.id).join(",");
    const shareUrl = `${window.location.origin}/?favorites=${ids}`;
    navigator.clipboard.writeText(shareUrl);
    alert("Link copiado para a área de transferência!");
  };

  return (
    <div style={{ textAlign: "center" }}>
      <h2>⭐ Meus Favoritos</h2>

      {favorites.length > 0 && (
        <button
          onClick={handleShare}
          style={{
            backgroundColor: "#4f46e5",
            color: "#fff",
            border: "none",
            borderRadius: "5px",
            padding: "0.5rem 1rem",
            cursor: "pointer",
            marginBottom: "1rem",
          }}
        >
          🔗 Compartilhar Favoritos
        </button>
      )}

      {favorites.length > 0 ? (
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center" }}>
          {favorites.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      ) : (
        <p>Nenhum filme favorito ainda.</p>
      )}
    </div>
  );
}

export default Favorites;
