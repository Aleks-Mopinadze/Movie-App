import MovieCard from "../components/MovieCard.jsx";
import {useEffect, useState} from "react";
import '../css/Home.css'
import {searchMovies, getPopularMovies} from "../services/api.js";

function Home(){
    const [searchQuery, setSearchQuery] = useState('');
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true);

    const [movies, setMovies] = useState([]);

    useEffect(() => {
        const loadPopularMovies = async () => {
            try {
                const popularMovies = await getPopularMovies();
                setMovies(popularMovies);
            }catch(e){
                console.log(e)
                setError('Failed to load movies...');
            }
            finally{setLoading(false);}
        }

        loadPopularMovies();
    },[])

    const handleSearch = async (event) => {
        event.preventDefault()

        if(!searchQuery.trim()) return;
        if(loading) return;
        setLoading(true);
        try{
            const searchResult = await searchMovies(searchQuery);
            setMovies(searchResult);
            setError(null);
        }catch(e){
            setError('Failed to search movies...');
        }finally{
            setLoading(false);
        }

    }

    return (
        <div className="home">
            <form onSubmit={handleSearch} className='search-form'>
                <input type="text" placeholder='Search for...'
                       onChange={(e) => setSearchQuery(e.target.value)}
                       value={searchQuery}
                       className='search-input' />
                <button type='submit' className='search-button' >Search</button>
            </form>

            {
                loading ? <div className='loading'>Loading Movies...</div> :
                    <div className="movies-grid">
                        {movies.map((movie) =>
                            <MovieCard key={movie.id} movie={movie}/>
                        )}
                    </div>
            }

        </div>
    )
}

export default Home;