const API_Key = import.meta.env.VITE_API_KEY
const base_URL = 'https://api.themoviedb.org/3';

export const getPopularMovies = async () => {
    const response = await fetch(`${base_URL}/movie/popular?api_key=${API_Key}`);
    const data = await response.json();

    return data.results;
}
export const searchMovies = async (query) => {
    const response = await
        fetch(`${base_URL}/search/movie?api_key=${API_Key}&query=${encodeURIComponent(query)}`);
    const data = await response.json();

    return data.results;
}
