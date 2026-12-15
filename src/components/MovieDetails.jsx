function MovieDetails({ movie, onClose, isFavorite, onFavorite }) {

  if (!movie) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>

      <div
        className="details-modal"
        onClick={(e) => e.stopPropagation()}
      >

        <button
          className="close-btn"
          onClick={onClose}
        >
          ✕
        </button>

        <div className="details-content">

          {movie.Poster !== "N/A" && (
            <img
              src={movie.Poster}
              alt={movie.Title}
              className="details-poster"
            />
          )}

          <div className="details-text">

            <h1>{movie.Title}</h1>

            <p>
              <strong>Year:</strong> {movie.Year}
            </p>

            <p>
              <strong>Genre:</strong> {movie.Genre}
            </p>

            <p>
              <strong>Director:</strong> {movie.Director}
            </p>

            <p>
              <strong>Actors:</strong> {movie.Actors}
            </p>

            <p>
              <strong>Runtime:</strong> {movie.Runtime}
            </p>

            <p>
              <strong>IMDb Rating:</strong> ⭐ {movie.imdbRating}
            </p>

            <p>
              <strong>Plot:</strong> {movie.Plot}
            </p>

            <button
              className="favorite-btn"
              onClick={() => onFavorite(movie)}
            >
              {isFavorite ? "♥ Remove Favorite" : "♡ Add to Favorites"}
            </button>

          </div>

        </div>

      </div>

    </div>
  );
}

export default MovieDetails;