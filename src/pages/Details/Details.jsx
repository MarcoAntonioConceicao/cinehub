import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getMovieDetails } from "../../services/tmdb";
import { useFavorites } from "../../context/FavoritesContext";
import "./Details.css";
import { useNavigate } from "react-router-dom";
function Details() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const { addFavorite, removeFavorite, isFavorite } = useFavorites();
  const navigate = useNavigate();
  useEffect(() => {
    async function fetchMovie() {
      const data = await getMovieDetails(id);
      setMovie(data);
      setLoading(false);
    }
    fetchMovie();
  }, [id]);

  if (loading) return <p className="loading">Carregando detalhes...</p>;
  if (!movie) return <p className="loading">Filme não encontrado.</p>;

  const posterUrl = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : "https://via.placeholder.com/400x600?text=Sem+Imagem";

  const handleFavorite = () => {
    if (isFavorite(movie.id)) removeFavorite(movie.id);
    else addFavorite(movie);
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: movie.title,
        text: "Veja esse filme no CineHub!",
        url: window.location.href,
      });
    } else {
      alert("Compartilhamento não suportado neste dispositivo.");
    }
  };

  return (
    <div className="details-container">
      <img src="/BG-02.png" alt="Fundo" className="details-bg" />

<div
  className="details-logo"
  onClick={() => {
     console.log("Logo clicada");
    navigate("/");       // tenta pelo React Router
    window.location.href = "/";  
  }}
  style={{ cursor: "pointer" }}
>
  <img src="/LOGO.png" alt="CineHub" />
</div>


      <div className="details-card">
        {/* Caixa esquerda */}
        <div className="details-left">
          <img src={posterUrl} alt={movie.title} className="poster" />
          <h3>{movie.title}</h3>
          <p className="year">({movie.release_date?.slice(0, 4) || "----"})</p>
          <div className="rating">
            <img src="/STAR.png" alt="estrela" />
            <span>
              {movie.vote_average ? movie.vote_average.toFixed(1) : "N/A"}/10
            </span>
          </div>
        </div>

        {/* Caixa direita */}
        <div className="details-right">
          <p className="overview">
            {movie.overview || "Sem descrição disponível."}
          </p>

          
          <div className="info-bottom">
            <p>
              <strong>Diretor:</strong>{" "}
              {movie.credits?.crew?.find((c) => c.job === "Director")?.name ||
                "Desconhecido"}
            </p>
            <p>
              <strong>Duração:</strong>{" "}
              {movie.runtime
                ? `${Math.floor(movie.runtime / 60)}h ${movie.runtime % 60}m`
                : "N/A"}
            </p>
          </div>

          <div className="imdb">
            <img src="/IMDb.png" alt="IMDb" />
          </div>
        </div>

        
        <div className="details-actions">
          <button onClick={handleFavorite} className="favorite-btn">
            <img
              src={isFavorite(movie.id) ? "/FAVORITADO.png" : "/NFAV.png"}
              alt="Favorito"
            />
          </button>

          <button onClick={handleShare} className="share-btn-img">
            <img src="/SHARE.png" alt="Compartilhar" />
          </button>
        </div>
      </div>
    </div>
  );
}

export default Details;
