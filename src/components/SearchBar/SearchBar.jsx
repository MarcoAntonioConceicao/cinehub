import React, { useState } from "react";
import { searchMovies } from "../../services/tmdb.js";
import "./SearchBar.css";

function SearchBar({ onResults }) {
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSearch = async (e) => {
    e.preventDefault();

    if (!query.trim()) return;

    setLoading(true);
    setError(null);

    try {
      const results = await searchMovies(query);
      onResults(results);
    } catch (err) {
      console.error(err);
      setError("Erro ao buscar filmes. Tente novamente.");
    } finally {
      setLoading(false);
    }
  };

return (
  <div className="search-box">
    <form onSubmit={handleSearch}>
      <input
        type="text"
        placeholder="pesquise pelo nome de um filme para começar"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
    </form>

    <button type="submit" onClick={handleSearch} disabled={loading}>
      <img src="/BUSCAR.png" alt="Buscar" />
    </button>

    {loading && <p className="search-status">Carregando...</p>}
    {error && <p className="search-error">{error}</p>}
  </div>
);

}

export default SearchBar;
