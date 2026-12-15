function MovieCard({ movie, onSelect, isFavorite, onFavorite }) {

  return (
    <div className="movie-card">

      <div
        className="poster-container"
        onClick={() => onSelect(movie.imdbID)}
      >

        {movie.Poster && movie.Poster !== "N/A" ? (
          <img
            src={movie.Poster}
            alt={movie.Title}
            className="movie-poster"
          />
        ) : (
          <div className="no-poster">
            🎬 No Poster Available
          </div>
        )}

      </div>

      <div className="movie-info">

        <h3>{movie.Title}</h3>

        <p>{movie.Year}</p>

        <div className="movie-actions">

          <button
            className="details-btn"
            onClick={() => onSelect(movie.imdbID)}
          >
            Details
          </button>

          <button
            className="favorite-btn"
            onClick={() => onFavorite(movie)}
          >
            {isFavorite ? "♥ Saved" : "♡ Favorite"}
          </button>

        </div>

      </div>

    </div>
  );
}

export default MovieCard;