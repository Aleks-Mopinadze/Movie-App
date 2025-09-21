import '../css/Favorites.css';
import {useMovieContext} from "../context/movieContext.jsx";
import MovieCard from "../components/MovieCard.jsx";

function Favorites(){
    const {favorites} = useMovieContext();

    if(favorites) {
        return (
            <div className='favorites'>
            <h2>Your favorites</h2>
            <div className="movies-grid">
                {favorites.map((movie) =>
                    <MovieCard key={movie.id} movie={movie}/>
                )}
            </div>
            </div>
        )
    }else {
        return(
            <div className='favorites-empty'>
                <h2>no Favorite movies yet!</h2>
                <p>start adding movies to your favorites and they will appear here</p>
            </div>
        )
    }
}


export default Favorites;