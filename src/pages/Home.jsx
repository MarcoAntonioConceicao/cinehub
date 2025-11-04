import React, { useState, useEffect } from "react";
import SearchBar from "../components/SearchBar";
import MovieCard from "../components/MovieCard";
import { searchMovies } from "../services/tmdb";

function Home() {
  const [movies, setMovies] = useState([]);
  const [sharedFavorites, setSharedFavorites] = useState([]);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const favIds = params.get("favorites");
    if (favIds) {
      const idsArray = favIds.split(",");
      Promise.all(
        idsArray.map((id) =>
          fetch(`https://api.themoviedb.org/3/movie/${id}?api_key=f01fe68dbbe0b0ca3178839ef07464f3&language=pt-BR`)
            .then((res) => res.json())
        )
      ).then((results) => setSharedFavorites(results));
    }
  }, []);

  return (
    <div style={{ textAlign: "center" }}>
      <h2>🎬 Pesquisa de Filmes</h2>
      <SearchBar onResults={setMovies} />

      {sharedFavorites.length > 0 && (
        <>
          <h3>⭐ Favoritos Compartilhados</h3>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center" }}>
            {sharedFavorites.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        </>
      )}

      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center" }}>
        {movies.length > 0 ? (
          movies.map((movie) => <MovieCard key={movie.id} movie={movie} />)
        ) : (
          <p>Pesquise um filme para começar.</p>
        )}
      </div>
    </div>
  );
}

export default Home;
