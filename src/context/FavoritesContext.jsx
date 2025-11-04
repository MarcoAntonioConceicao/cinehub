import { createContext, useContext, useState, useEffect } from "react";

const FavoritesContext = createContext();

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/favorites")
      .then(res => res.json())
      .then(setFavorites)
      .catch(console.error);
  }, []);

  const addFavorite = async (movie) => {
    await fetch("http://localhost:5000/api/favorites", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(movie)
    });
    setFavorites([...favorites, movie]);
  };

  const removeFavorite = async (id) => {
    await fetch(`http://localhost:5000/api/favorites/${id}`, { method: "DELETE" });
    setFavorites(favorites.filter(fav => fav.id !== id));
  };

  const isFavorite = (id) => favorites.some(fav => fav.id === id);

  return (
    <FavoritesContext.Provider value={{ favorites, addFavorite, removeFavorite, isFavorite }}>
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  return useContext(FavoritesContext);
}
