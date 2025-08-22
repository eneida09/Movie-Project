import { useMovieContext } from "../../contexts/MovieContext";
import "/src/css/MovieCard.css";
import { Link } from "react-router-dom";

function MovieCard({ movie }) {
  const { isFavorite, addFavorite, removeFavorite } = useMovieContext();
  const favorite = isFavorite(movie.imdbID);

  const onFavoriteClick = (e) => {
    e.preventDefault();
    if (favorite) {
      removeFavorite(movie.imdbID);
    } else {
      addFavorite(movie);
    }
  };

  return (
    <Link to={`/movie/${movie.imdbID}`}>
      <div className="movie-card">
        <div className="movie-poster">
          <img src={movie.Poster} alt={movie.Title} />
          <div className="movie-overlay">
            <button
              className={`favorite-btn ${favorite ? "active" : ""}`}
              onClick={onFavoriteClick}
              aria-label={
                favorite ? "Remove from favorites" : "Add to favorites"
              }
            >
              {favorite ? "❤️" : "🤍"}
            </button>
          </div>
        </div>
        <div className="movie-info">
          <h3>{movie.Title}</h3>
          <p>{movie.Year}</p>
        </div>
      </div>
    </Link>
  );
}

export default MovieCard;
