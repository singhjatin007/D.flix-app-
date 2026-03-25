import axios from 'axios';
import { mockCategories } from './mockData.js';

const API_KEY = import.meta.env.VITE_TMDB_KEY;
const BASE_URL = 'https://api.themoviedb.org/3';

const hasValidApiKey =
  typeof API_KEY === 'string' &&
  API_KEY.trim() !== '' &&
  API_KEY !== 'your_tmdb_api_key' &&
  API_KEY !== '"your_tmdb_api_key"';

const requests = {
  fetchNetflixOriginals: `${BASE_URL}/discover/tv?api_key=${API_KEY}&with_networks=213`,
  fetchTrending: `${BASE_URL}/trending/all/week?api_key=${API_KEY}&language=en-US`,
  fetchTopRated: `${BASE_URL}/movie/top_rated?api_key=${API_KEY}&language=en-US`,
  fetchActionMovies: `${BASE_URL}/discover/movie?api_key=${API_KEY}&with_genres=28`,
  fetchComedyMovies: `${BASE_URL}/discover/movie?api_key=${API_KEY}&with_genres=35`,
  fetchHorrorMovies: `${BASE_URL}/discover/movie?api_key=${API_KEY}&with_genres=27`,
  fetchRomanceMovies: `${BASE_URL}/discover/movie?api_key=${API_KEY}&with_genres=10749`,
  fetchDocumentaries: `${BASE_URL}/discover/movie?api_key=${API_KEY}&with_genres=99`,
};

const getMediaType = (movie) => {
  if (movie.media_type === 'movie' || movie.media_type === 'tv') {
    return movie.media_type;
  }

  if (movie.first_air_date && !movie.release_date) {
    return 'tv';
  }

  return 'movie';
};

const getResults = async (requestKey) => {
  if (!hasValidApiKey) {
    return mockCategories[requestKey];
  }

  try {
    const response = await axios.get(requests[requestKey]);
    return response.data.results;
  } catch (error) {
    console.error(`Falling back to mock data for ${requestKey}`, error);
    return mockCategories[requestKey];
  }
};

export const fetchNetflixOriginals = async () => {
  return getResults('fetchNetflixOriginals');
};

export const fetchTrending = async () => {
  return getResults('fetchTrending');
};

export const fetchTopRated = async () => {
  return getResults('fetchTopRated');
};

export const fetchActionMovies = async () => {
  return getResults('fetchActionMovies');
};

export const fetchComedyMovies = async () => {
  return getResults('fetchComedyMovies');
};

export const fetchHorrorMovies = async () => {
  return getResults('fetchHorrorMovies');
};

export const fetchRomanceMovies = async () => {
  return getResults('fetchRomanceMovies');
};

export const fetchDocumentaries = async () => {
  return getResults('fetchDocumentaries');
};

export const fetchMovieTrailer = async (movie) => {
  if (!movie?.id) {
    return null;
  }

  if (!hasValidApiKey) {
    return {
      site: 'YouTube',
      key: 'dQw4w9WgXcQ',
      name: `${movie.title || movie.name} Trailer`,
    };
  }

  try {
    const mediaType = getMediaType(movie);
    const response = await axios.get(
      `${BASE_URL}/${mediaType}/${movie.id}/videos?api_key=${API_KEY}&language=en-US`
    );

    const results = response.data.results || [];
    const trailer =
      results.find((video) => video.site === 'YouTube' && video.type === 'Trailer' && video.official) ||
      results.find((video) => video.site === 'YouTube' && video.type === 'Trailer') ||
      results.find((video) => video.site === 'YouTube' && video.type === 'Teaser') ||
      null;

    return trailer;
  } catch (error) {
    console.error(`Trailer request failed for ${movie.title || movie.name}`, error);
    return {
      site: 'YouTube',
      key: 'dQw4w9WgXcQ',
      name: `${movie.title || movie.name} Trailer`,
    };
  }
};
