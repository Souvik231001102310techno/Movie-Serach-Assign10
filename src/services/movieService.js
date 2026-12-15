
import axios from "axios";

const API_URL = "https://www.omdbapi.com/";
const API_KEY = import.meta.env.VITE_OMDB_API_KEY;

// Check API key configuration without displaying the key.
const validateApiKey = () => {
  if (!API_KEY || !API_KEY.trim()) {
    throw new Error(
      "OMDb API key is missing. Please check your .env file."
    );
  }
};

// Search movies
export const searchMovies = async (query, page = 1) => {
  validateApiKey();

  try {
    const response = await axios.get(API_URL, {
      params: {
        apikey: API_KEY.trim(),
        s: query.trim(),
        page,
        type: "movie"
      },
      timeout: 15000
    });

    return response.data;

  } catch (error) {
    console.error(
      "Movie search API error:",
      error.response?.data || error.message
    );

    if (error.response) {
      throw new Error(
        error.response.data?.Error ||
        `API request failed with status ${error.response.status}.`
      );
    }

    if (error.code === "ECONNABORTED") {
      throw new Error("Request timed out. Please try again.");
    }

    throw new Error(
      "Unable to connect to the movie service. Check your internet connection."
    );
  }
};

// Get movie details
export const getMovieDetails = async (id) => {
  validateApiKey();

  try {
    const response = await axios.get(API_URL, {
      params: {
        apikey: API_KEY.trim(),
        i: id,
        plot: "full"
      },
      timeout: 15000
    });

    return response.data;

  } catch (error) {
    console.error(
      "Movie details API error:",
      error.response?.data || error.message
    );

    if (error.response) {
      throw new Error(
        error.response.data?.Error ||
        `API request failed with status ${error.response.status}.`
      );
    }

    if (error.code === "ECONNABORTED") {
      throw new Error("Request timed out. Please try again.");
    }

    throw new Error(
      "Unable to connect to the movie service. Check your internet connection."
    );
  }
};
