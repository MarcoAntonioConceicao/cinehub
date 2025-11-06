import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import SearchBar from "../../components/SearchBar/SearchBar";
import MovieCard from "../../components/MovieCard/MovieCard";
import "./Home.css";

function Home() {
  const [movies, setMovies] = useState([]);
  const [sharedFavorites, setSharedFavorites] = useState([]);
  const navigate = useNavigate();

  // Limpa busca e volta ao estado inicial (com cadeiras)
  const handleLogoClick = () => {
    setMovies([]); // limpa resultados
    navigate("/"); // volta à raiz
  };

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const favIds = params.get("favorites");
    if (favIds) {
      const idsArray = favIds.split(",");
      Promise.all(
        idsArray.map((id) =>
          fetch(
            `https://api.themoviedb.org/3/movie/${id}?api_key=f01fe68dbbe0b0ca3178839ef07464f3&language=pt-BR`
          ).then((res) => res.json())
        )
      ).then((results) => setSharedFavorites(results));
    }
  }, []);

  return (
    <div className={`home-container ${movies.length > 0 ? "results-active" : ""}`}>
      {/* Fundo — alterna entre assentos e azul */}
      <img
        src={movies.length > 0 ? "/AZUL.png" : "/BG-01.png"}
        alt="CineHub Background"
        className="bg-image"
      />

      {/* Logo / Ícone voltar */}
      <div className="logo-link" onClick={handleLogoClick}>
        <img
          src={movies.length > 0 ? "/ICO.png" : "/LOGO.png"}
          alt="CineHub Logo"
          className={`logo ${movies.length > 0 ? "small" : ""}`}
        />
      </div>

      {/* Botão Favoritos */}
      <Link to="/favorites" className="fav-btn">
        <img src="/FAV.png" alt="Favoritos" />
      </Link>

      {/* Barra de busca */}
      <div className="search-area">
        <SearchBar onResults={setMovies} />
      </div>

      {/* Resultados */}
      <div className="results">
        {sharedFavorites.length > 0 && (
          <>
            <h3>⭐ Favoritos Compartilhados</h3>
            <div className="movie-grid">
              {sharedFavorites.map((movie) => (
                <MovieCard key={movie.id} movie={movie} />
              ))}
            </div>
          </>
        )}

        {movies.length > 0 ? (
          <div className="movie-grid">
            {movies.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        ) : (
          <p className="placeholder"></p>
        )}
      </div>
    </div>
  );
}

export default Home;
