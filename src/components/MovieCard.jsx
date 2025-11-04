import React from "react";
import { Link } from "react-router-dom";
import { useFavorites } from "../context/FavoritesContext";

function MovieCard({ movie }) {
  const { addFavorite, removeFavorite, isFavorite } = useFavorites();

  const posterUrl = movie.poster_path
    ? `https://image.tmdb.org/t/p/w300${movie.poster_path}`
    : "https://via.placeholder.com/300x450?text=Sem+Imagem";

  const handleFavorite = () => {
    if (isFavorite(movie.id)) {
      removeFavorite(movie.id);
    } else {
      addFavorite(movie);
    }
  };

  return (
    <div
      style={{
        display: "inline-block",
        margin: "1rem",
        textAlign: "center",
        width: "200px",
        backgroundColor: "#f9f9f9",
        borderRadius: "10px",
        padding: "0.5rem",
        boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
      }}
    >
      <Link
        to={`/details/${movie.id}`}
        style={{ textDecoration: "none", color: "black" }}
      >
        <img
          src={posterUrl}
          alt={movie.title}
          style={{ borderRadius: "8px", width: "100%" }}
        />
        <h4 style={{ marginTop: "0.5rem" }}>{movie.title}</h4>
        <p style={{ margin: "0.3rem 0", color: "#555" }}>
          ⭐ {movie.vote_average ? movie.vote_average.toFixed(1) : "N/A"}
        </p>
      </Link>

      <button
        onClick={handleFavorite}
        style={{
          marginTop: "0.5rem",
          backgroundColor: isFavorite(movie.id) ? "#facc15" : "#e5e7eb",
          color: "black",
          border: "none",
          borderRadius: "5px",
          padding: "0.4rem 0.8rem",
          cursor: "pointer",
        }}
      >
        {isFavorite(movie.id) ? "★ Favorito" : "☆ Favoritar"}
      </button>
    </div>
  );
}

export default MovieCard;
