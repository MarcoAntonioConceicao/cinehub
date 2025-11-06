import { createContext, useContext, useState, useEffect } from "react";

const FavoritesContext = createContext();

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState([]);

  // ✅ URL do backend hospedado no Render
  const API_URL = "https://cinehub-toqs.onrender.com/api/favorites";

  // Carrega os favoritos ao iniciar
  useEffect(() => {
    fetch(API_URL)
      .then(res => res.json())
      .then(setFavorites)
      .catch(console.error);
  }, []);

  // Adiciona favorito no backend
  const addFavorite = async (movie) => {
    await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(movie),
    });
    setFavorites([...favorites, movie]);
  };

  // Remove favorito no backend
  const removeFavorite = async (id) => {
    await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    setFavorites(favorites.filter(fav => fav.id !== id));
  };

  // Verifica se um filme é favorito
  const isFavorite = (id) => favorites.some(fav => fav.id === id);

  return (
    <FavoritesContext.Provider
      value={{ favorites, addFavorite, removeFavorite, isFavorite }}
    >
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  return useContext(FavoritesContext);
}
