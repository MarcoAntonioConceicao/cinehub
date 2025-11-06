import React from "react";
import { useNavigate } from "react-router-dom";
import { useFavorites } from "../../context/FavoritesContext";
import MovieCard from "../../components/MovieCard/MovieCard";
import "./Favorites.css";

function Favorites() {
  const { favorites } = useFavorites();
  const navigate = useNavigate();

  // Voltar para o menu principal
  const handleLogoClick = () => navigate("/");

  // Compartilhar link dos favoritos
  const handleShare = async () => {
  if (favorites.length === 0) {
    alert("Nenhum filme favorito para compartilhar.");
    return;
  }

  const ids = favorites.map((m) => m.id).join(",");
  const shareUrl = `${window.location.origin}/shared/${ids}`; // agora aponta para a nova rota

  try {
    if (navigator.share) {
      await navigator.share({
        title: "Meus Favoritos no CineHub",
        text: "Confira meus filmes favoritos no CineHub!",
        url: shareUrl,
      });
    } else {
      await navigator.clipboard.writeText(shareUrl);
      alert("🔗 Link copiado para a área de transferência!");
    }
  } catch (err) {
    console.error("Erro ao compartilhar:", err);
  }
};


  return (
    <div className="favorites-container">
      {/* Fundo Azul */}
      <img src="/AZUL.png" alt="Fundo" className="favorites-bg" />

      {/* Topbar (Logo + Share) */}
      <div className="favorites-topbar">
        <div className="favorites-logo" onClick={handleLogoClick}>
          <img src="/ICO.png" alt="CineHub Logo" />
        </div>

        <button className="share-top-btn" onClick={handleShare}>
          <img src="/SHARE.png" alt="Compartilhar" />
        </button>
      </div>

      {/* Conteúdo */}
      <div className="favorites-content">
        

        {favorites.length > 0 ? (
          <div className="movie-grid">
            {favorites.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        ) : (
          <p className="favorites-empty">Nenhum filme favoritado ainda.</p>
        )}
      </div>
    </div>
  );
}

export default Favorites;
