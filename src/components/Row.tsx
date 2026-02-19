
import { useState, useEffect } from 'react';
import axios from '../api/tmdbAxios';
import { getRandomMovies } from '../api/mockMovies';
import '../MovieApp.css'; // Add CSS file later

const base_url = "https://image.tmdb.org/t/p/original/";

interface RowProps {
    title: string;
    fetchUrl: string;
    isLargeRow?: boolean;
}

interface Movie {
    id: number;
    name?: string;
    title?: string;
    poster_path: string;
    backdrop_path: string;
}

function Row({ title, fetchUrl, isLargeRow }: RowProps) {
    const [movies, setMovies] = useState<Movie[]>([]);

    useEffect(() => {
        async function fetchData() {
            try {
                // Check if API key is set properly in the request URL or env
                const apiKey = import.meta.env.VITE_TMDB_API_KEY;
                if (!apiKey || apiKey === 'YOUR_TMDB_API_KEY_HERE') {
                    throw new Error("No API Key");
                }

                const request = await axios.get(fetchUrl);
                setMovies(request.data.results);
                return request;
            } catch (error) {
                console.log("Using mock data due to API error or missing key");
                // Fallback to mock data
                setMovies(getRandomMovies(10));
            }
        }
        fetchData();
    }, [fetchUrl]);

    return (
        <div className="row">
            <h2>{title}</h2>

            <div className="row__posters">
                {movies.map(movie => (
                    ((isLargeRow && movie.poster_path) ||
                        (!isLargeRow && movie.backdrop_path)) && (
                        <img
                            key={movie.id}
                            className={`row__poster ${isLargeRow && "row__posterLarge"}`}
                            src={`${base_url}${isLargeRow ? movie.poster_path : movie.backdrop_path}`}
                            alt={movie.name || movie.title}
                        />
                    )
                ))}
            </div>
        </div>
    );
}

export default Row;
