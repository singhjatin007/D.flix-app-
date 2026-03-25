import React from 'react';
import './Row.css';
import { getImageUrl } from '../api/images.js';

function Row({ title, movies, onMovieClick }) {
  return (
    <div className="row">
      <h2>{title}</h2>
      <div className="row__posters">
        {movies.map((movie) => (
          <img
            key={movie.id}
            className="row__poster"
            src={getImageUrl(movie.poster_path)}
            alt={movie.title || movie.name}
            onClick={() => onMovieClick(movie)}
          />
        ))}
      </div>
    </div>
  );
}

export default Row;
