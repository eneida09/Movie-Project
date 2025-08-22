import { useParams } from "react-router-dom";
import { getMovieDetails } from "../services/api";
import { useState, useEffect } from "react";

function Details() {
  const params = useParams();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null); 

  useEffect(() => {
    const loadMovie = async () => {
      try {
        setLoading(true);
        const movie = await getMovieDetails(params.id);
        setMovie(movie);
        console.log(movie);
      } catch (err) {
        console.error(err);
        setError("Failed to load movies...");
      } finally {
        setLoading(false);
      }
    };
    loadMovie();
  }, [params.id]); 

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;
  if (!movie) return <p>No movie found.</p>;

  return (
    <div>
      <img src={movie.Poster} alt={movie.Title} />
      <h2>{movie.Title}</h2>
      <h3>Actors:{movie.Actors}</h3>

      <p>Plot:{movie.Plot}</p>
    </div>
  );
}

export default Details;
