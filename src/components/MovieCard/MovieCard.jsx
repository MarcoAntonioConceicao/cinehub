import React from "react";
import { Link } from "react-router-dom";
import { useFavorites } from "../../context/FavoritesContext";
import "./MovieCard.css";

function MovieCard({ movie, disableFavorite = false }) {
  const { addFavorite, removeFavorite, isFavorite } = useFavorites();

  const posterUrl = movie.poster_path
    ? `https://image.tmdb.org/t/p/w300${movie.poster_path}`
    : "https://via.placeholder.com/300x450?text=Sem+Imagem";

  const handleFavorite = (e) => {
    e.stopPropagation(); // impede clique de abrir o link
    e.preventDefault(); // impede navegação ao clicar no botão

    if (disableFavorite) return; 

    if (isFavorite(movie.id)) removeFavorite(movie.id);
    else addFavorite(movie);
  };

  return (
    <div
      className="movie-card"
      style={{
        borderImage: "url('/BORDER-03.png') 30 round",
      }}
    >
      <Link
        to={`/details/${movie.id}`}
        style={{ textDecoration: "none", color: "white" }}
      >
        <img src={posterUrl} alt={movie.title} className="movie-poster" />
        <h4 className="movie-title">{movie.title}</h4>
        <p className="movie-year">
          ({movie.release_date?.slice(0, 4) || "----"})
        </p>

        <div className="movie-rating">
          <img src="/STAR.png" alt="estrela" />
          <span>
            {movie.vote_average ? movie.vote_average.toFixed(1) : "N/A"}/10
          </span>
        </div>
      </Link>

      {/* 🔹 Botão de Favoritar (com bloqueio no modo compartilhado) */}
      <button
        onClick={handleFavorite}
        className="favorite-btn"
        disabled={disableFavorite} // 🔒 bloqueia o botão
        title={disableFavorite ? "Ação desativada no modo compartilhado" : ""}
      >
        <img
          src={
            isFavorite(movie.id) ? "/FAVORITADO.png" : "/NFAV.png"
          }
          alt={
            isFavorite(movie.id)
              ? "Filme favoritado"
              : "Adicionar aos favoritos"
          }
          style={{
            opacity: disableFavorite ? 0.4 : 1, // esmaece o ícone
            cursor: disableFavorite ? "not-allowed" : "pointer",
            transition: "transform 0.2s ease, opacity 0.2s ease",
          }}
        />
      </button>
    </div>
  );
}

export default MovieCard;
