
import { useState, useEffect } from "react";
import axios from "../api/tmdbAxios";
import requests from "../api/tmdbRequests";
import { getFeaturedMovie } from "../api/mockMovies";
import "../MovieApp.css";

function Banner() {
    const [movie, setMovie] = useState<any>([]);

    useEffect(() => {
        async function fetchData() {
            try {
                // Check if API key is set properly
                const apiKey = import.meta.env.VITE_TMDB_API_KEY;
                if (!apiKey || apiKey === 'YOUR_TMDB_API_KEY_HERE') {
                    throw new Error("No API Key");
                }

                const request = await axios.get(requests.fetchNetflixOriginals);
                setMovie(
                    request.data.results[
                    Math.floor(Math.random() * request.data.results.length - 1)
                    ]
                );
                return request;
            } catch (error) {
                // Fallback to mock data
                setMovie(getFeaturedMovie());
            }
        }
        fetchData();
    }, []);

    function truncate(str: string, n: number) {
        return str?.length > n ? str.substr(0, n - 1) + "..." : str;
    }

    return (
        <header
            className="banner"
            style={{
                backgroundSize: "cover",
                backgroundImage: `url(
          "https://image.tmdb.org/t/p/original/${movie?.backdrop_path}"
        )`,
                backgroundPosition: "center center",
            }}
        >
            <div className="banner__contents">
                <h1 className="banner__title">
                    {movie?.title || movie?.name || movie?.original_name}
                </h1>

                <div className="banner__buttons">
                    <button className="banner__button">Play</button>
                    <button className="banner__button">My List</button>
                </div>
                <h1 className="banner__description">{truncate(movie?.overview, 150)}</h1>
            </div>

            <div className="banner--fadeBottom" />
        </header>
    );
}

export default Banner;
