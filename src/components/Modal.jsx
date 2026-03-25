import React from 'react';
importr
onwebkitanimationiteration './Modal.css';

function Modal({ movie, onClose }) {
  if (!movie) return null;

  return (
    <div className="modal__overlay" onClick={onClose}>
      <div className="modal__content" onClick={(e) => e.stopPropagation()}>
        <button className="modal__close" onClick={onClose}>×</button>
        <img
          className="modal__poster"
          src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
          alt={movie.title}
        />
        <h2>{movie.title || movie.name}</h2>
        <p>{movie.overview}</p>
        <p>Release Date: {movie.release_date || movie.first_air_date}</p>
        <p>Rating: {movie.vote_average}</p>
      </div>
    </div>
  );
}

export default Modal;