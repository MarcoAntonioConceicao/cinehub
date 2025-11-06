import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import MovieCard from "../../components/MovieCard/MovieCard";
import "./SharedFavorites.css";

function SharedFavorites() {
  const { ids } = useParams();
  const navigate = useNavigate();
  const [movies, setMovies] = useState([]);

  // Voltar para o menu principal
  const handleBack = () => navigate("/");

  useEffect(() => {
    if (!ids) return;
    const idsArray = ids.split(",");
    Promise.all(
      idsArray.map((id) =>
        fetch(
          `https://api.themoviedb.org/3/movie/${id}?api_key=f01fe68dbbe0b0ca3178839ef07464f3&language=pt-BR`
        ).then((res) => res.json())
      )
    ).then((results) => setMovies(results));
  }, [ids]);

  return (
    <div className="shared-container">
      <img src="/AZUL.png" alt="Fundo" className="shared-bg" />

      {/* Logo voltar */}
      <div className="shared-logo" onClick={handleBack}>
        <img src="/ICO.png" alt="Voltar" />
        
      </div>
    
      <h2 className="shared-title">Favoritos Compartilhados</h2>

      {movies.length > 0 ? (
        <div className="movie-grid">
  {movies.map((movie) => (
    <MovieCard key={movie.id} movie={movie} disableFavorite={true} />
  ))}
</div>

      ) : (
        <p className="shared-empty">Carregando filmes...</p>
      )}
    </div>
  );
}

export default SharedFavorites;
