
import { useState, useEffect } from "react";

import Navbar from "./components/Navbar";
import SearchBar from "./components/SearchBar";
import MovieList from "./components/MovieList";
import MovieDetails from "./components/MovieDetails";
import Favorites from "./components/Favorites";
import Pagination from "./components/Pagination";

import {
  searchMovies,
  getMovieDetails
} from "./services/movieService";

import "./App.css";

function App() {
  const [search, setSearch] = useState("");
  const [movies, setMovies] = useState([]);

  const [page, setPage] = useState(1);
  const [totalResults, setTotalResults] = useState(0);

  const [selectedMovie, setSelectedMovie] = useState(null);

  const [favorites, setFavorites] = useState(() => {
    try {
      return JSON.parse(
        localStorage.getItem("favorites") || "[]"
      );
    } catch {
      return [];
    }
  });

  const [activeTab, setActiveTab] = useState("home");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Save favorites in LocalStorage
  useEffect(() => {
    localStorage.setItem(
      "favorites",
      JSON.stringify(favorites)
    );
  }, [favorites]);

  // Debounced movie search
  useEffect(() => {
    const query = search.trim();

    if (!query || activeTab !== "home") {
      setMovies([]);
      setTotalResults(0);
      setError("");
      setLoading(false);
      return;
    }

    let cancelled = false;

    const timer = setTimeout(async () => {
      try {
        setLoading(true);
        setError("");

        const data = await searchMovies(query, page);

        if (cancelled) return;

        if (data.Response === "True") {
          setMovies(data.Search || []);
          setTotalResults(Number(data.totalResults) || 0);
        } else {
          setMovies([]);
          setTotalResults(0);
          setError(data.Error || "No movies found.");
        }

      } catch (err) {
        if (cancelled) return;

        console.error("Movie search failed:", err);

        setMovies([]);
        setTotalResults(0);

        setError(
          err.message || "Unable to fetch movies."
        );

      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }, 500);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };

  }, [search, page, activeTab]);

  // Change search keyword
  const handleSearchChange = (value) => {
    setSearch(value);
    setPage(1);
    setActiveTab("home");
    setError("");
  };

  // Open movie details
  const handleSelectMovie = async (id) => {
    try {
      setLoading(true);
      setError("");

      const data = await getMovieDetails(id);

      if (data.Response === "True") {
        setSelectedMovie(data);
      } else {
        setError(
          data.Error || "Movie details not found."
        );
      }

    } catch (err) {
      console.error("Movie details failed:", err);

      setError(
        err.message || "Unable to load movie details."
      );

    } finally {
      setLoading(false);
    }
  };

  // Add or remove favorite
  const handleFavorite = (movie) => {
    setFavorites((previous) => {
      const exists = previous.some(
        (fav) => fav.imdbID === movie.imdbID
      );

      if (exists) {
        return previous.filter(
          (fav) => fav.imdbID !== movie.imdbID
        );
      }

      return [...previous, movie];
    });
  };

  // Check whether selected movie is favorite
  const isSelectedFavorite = selectedMovie
    ? favorites.some(
        (fav) => fav.imdbID === selectedMovie.imdbID
      )
    : false;

  // Calculate total pages
  const totalPages = Math.min(
    100,
    Math.ceil(totalResults / 10)
  );

  return (
    <div className="app">

      <Navbar
        activeTab={activeTab}
        setActiveTab={(tab) => {
          setActiveTab(tab);
          setError("");
        }}
        favoritesCount={favorites.length}
      />

      <main className="container">

        {activeTab === "home" ? (
          <>
            <section className="hero">

              <h1>Discover Your Next Movie</h1>

              <p>
                Search thousands of movies and explore
                their details.
              </p>

              <SearchBar
                search={search}
                setSearch={handleSearchChange}
                onSearch={() => setPage(1)}
              />

            </section>

            <section className="results-section">

              <h2>
                {search.trim()
                  ? `Search Results for "${search}"`
                  : "Explore Movies"}
              </h2>

              {loading && (
                <div className="loading">
                  <div className="spinner"></div>
                  <p>Loading movies...</p>
                </div>
              )}

              {error && (
                <div className="error-message">
                  {error}
                </div>
              )}

              {!loading && !error && !search.trim() && (
                <div className="empty-state">
                  <h2>🎬 Find Your Favourite Movie</h2>
                  <p>
                    Enter a movie title in the search box.
                  </p>
                </div>
              )}

              {!loading && !error && search.trim() && (
                <MovieList
                  movies={movies}
                  onSelect={handleSelectMovie}
                  favorites={favorites}
                  onFavorite={handleFavorite}
                />
              )}

              {!loading && !error && search.trim() && (
                <Pagination
                  page={page}
                  totalPages={totalPages}
                  onPageChange={setPage}
                />
              )}

            </section>
          </>
        ) : (
          <section className="results-section">

            <h1>❤️ My Favorite Movies</h1>

            {error && (
              <div className="error-message">
                {error}
              </div>
            )}

            <Favorites
              favorites={favorites}
              onSelect={handleSelectMovie}
              onFavorite={handleFavorite}
            />

          </section>
        )}

      </main>

      {selectedMovie && (
        <MovieDetails
          movie={selectedMovie}
          onClose={() => setSelectedMovie(null)}
          isFavorite={isSelectedFavorite}
          onFavorite={handleFavorite}
        />
      )}

    </div>
  );
}

export default App;
