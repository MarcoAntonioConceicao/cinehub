import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getMovieDetails } from "../services/tmdb";

function Details() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchMovie() {
      const data = await getMovieDetails(id);
      setMovie(data);
      setLoading(false);
    }
    fetchMovie();
  }, [id]);

  if (loading) {
    return <p style={{ textAlign: "center" }}>Carregando detalhes...</p>;
  }

  if (!movie) {
    return <p style={{ textAlign: "center" }}>Filme não encontrado.</p>;
  }

  const posterUrl = movie.poster_path
    ? `https://image.tmdb.org/t/p/w300${movie.poster_path}`
    : "https://via.placeholder.com/300x450?text=Sem+Imagem";

  return (
    <div style={{ textAlign: "center", padding: "2rem" }}>
      <img
        src={posterUrl}
        alt={movie.title}
        style={{ borderRadius: "10px", marginBottom: "1rem" }}
      />
      <h2>{movie.title}</h2>
      <p><strong>📅 Lançamento:</strong> {movie.release_date}</p>
      <p><strong>⭐ Nota:</strong> {movie.vote_average}</p>
      <p><strong>📝 Sinopse:</strong> {movie.overview || "Sem descrição disponível."}</p>
    </div>
  );
}

export default Details;
