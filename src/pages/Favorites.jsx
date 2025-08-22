import { useMovieContext } from "../contexts/MovieContext";
import MovieCard from "../assets/components/MovieCard";
import "/src/css/Favorites.css";

function Favorites() {
  const { favorites } = useMovieContext();

  if (favorites.length === 0) {
    return (
      <div className="favorites-empty">
        <h2 style={{ color: "black" }}>No Favourite Movies Yet</h2>
        <p>Start adding movies to your favorites and they will appear here</p>
      </div>
    );
  }

  return (
    <div className="favorites">
      <h2 style={{ color: "black" }}>Your Favorites</h2>
      <div className="movies-grid">
        {favorites.map((movie) => (
          <MovieCard key={movie.imdbID} movie={movie} />
        ))}
      </div>
    </div>
  );
}

export default Favorites;
