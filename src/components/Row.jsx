import React from 'react';
import './Row.css';
import { getFallbackImage, getImageUrl } from '../api/images.js';

function Row({ title, movies, onMovieClick }) {
  return (
    <div className="row">
      <h2>{title}</h2>
      <div className="row__posters">
        {movies.map((movie) => (
          <img
            key={movie.id}
            className="row__poster"
            src={getImageUrl(movie.poster_path) || getFallbackImage(movie.title || movie.name)}
            alt={movie.title || movie.name}
            onError={(event) => {
              event.currentTarget.onerror = null;
              event.currentTarget.src = getFallbackImage(movie.title || movie.name);
            }}
            onClick={() => onMovieClick(movie)}
          />
        ))}
      </div>
    </div>
  );
}

export default Row;
