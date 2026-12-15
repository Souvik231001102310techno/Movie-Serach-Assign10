import MovieCard from "./MovieCard";

function Favorites({ favorites, onSelect, onFavorite }) {

  if (favorites.length === 0) {
    return (
      <div className="empty-state">
        <h2>No Favourite Movies Yet ❤️</h2>
        <p>Add movies to your favourites to see them here.</p>
      </div>
    );
  }

  return (
    <div className="movie-grid">

      {favorites.map((movie) => (
        <MovieCard
          key={movie.imdbID}
          movie={movie}
          onSelect={onSelect}
          isFavorite={true}
          onFavorite={onFavorite}
        />
      ))}

    </div>
  );
}

export default Favorites;