import MovieCard from "./MovieCard";

function MovieList({
  movies,
  onSelect,
  favorites,
  onFavorite
}) {

  if (movies.length === 0) {
    return (
      <div className="empty-state">
        <h2>No movies found</h2>
        <p>Try searching with another movie title.</p>
      </div>
    );
  }

  return (
    <div className="movie-grid">

      {movies.map((movie) => {

        const isFavorite = favorites.some(
          (fav) => fav.imdbID === movie.imdbID
        );

        return (
          <MovieCard
            key={movie.imdbID}
            movie={movie}
            onSelect={onSelect}
            isFavorite={isFavorite}
            onFavorite={onFavorite}
          />
        );

      })}

    </div>
  );
}

export default MovieList;