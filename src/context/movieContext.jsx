import {createContext, useContext, useState, useEffect} from "react";


const MovieContext = createContext()

export const useMovieContext = () => useContext(MovieContext);

export const MovieProvider = ({children}) => {
    const [favorites, setFavorites] = useState(() => {
        const storedFavs = localStorage.getItem("favorites");
        return storedFavs ? JSON.parse(storedFavs) : [];
    });


    useEffect(() => {
        localStorage.setItem('favorites', JSON.stringify(favorites));
    }, [favorites]);


    const addToFavorites = (movie) => {
        setFavorites([...favorites, movie]);
    }

    const removeFromFavorites = (movie) => {
        setFavorites(prev => prev.filter(fav => fav.id !== movie.id));
    }

    const isFavorite = (movie) => {
        return favorites.some(fav => fav.id === movie.id);
    }

    const value = {
        favorites,
        addToFavorites,
        removeFromFavorites,
        isFavorite
    }

    return <MovieContext.Provider value={value}>
        {children}
    </MovieContext.Provider>
}