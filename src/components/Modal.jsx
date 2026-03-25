import React, { useEffect, useState } from 'react';
import './Modal.css';
import { getFallbackImage, getImageUrl } from '../api/images.js';
import { fetchMovieTrailer } from '../api/tmdb.js';

function Modal({ movie, onClose }) {
  const [trailer, setTrailer] = useState(null);
  const [isLoadingTrailer, setIsLoadingTrailer] = useState(false);
  const hasTrailer = trailer?.site === 'YouTube';

  useEffect(() => {
    let ignore = false;

    const loadTrailer = async () => {
      if (!movie) {
        return;
      }

      setIsLoadingTrailer(true);
      setTrailer(null);

      try {
        const trailerData = await fetchMovieTrailer(movie);
        if (!ignore) {
          setTrailer(trailerData);
        }
      } catch {
        if (!ignore) {
          setTrailer(null);
        }
      } finally {
        if (!ignore) {
          setIsLoadingTrailer(false);
        }
      }
    };

    loadTrailer();

    return () => {
      ignore = true;
    };
  }, [movie]);

  if (!movie) return null;

  return (
    <div className="modal__overlay" onClick={onClose}>
      <div className="modal__content" onClick={(e) => e.stopPropagation()}>
        <button className="modal__close" onClick={onClose} aria-label="Close modal">
          X
        </button>
        {hasTrailer ? (
          <div className="modal__videoWrapper">
            <iframe
              className="modal__video"
              src={`https://www.youtube.com/embed/${trailer.key}?autoplay=1&rel=0`}
              title={trailer.name || `${movie.title || movie.name} trailer`}
              allow="autoplay; encrypted-media; picture-in-picture"
              allowFullScreen
            />
          </div>
        ) : (
          <img
            className="modal__poster"
            src={getImageUrl(movie.poster_path) || getFallbackImage(movie.title || movie.name)}
            alt={movie.title || movie.name}
            onError={(event) => {
              event.currentTarget.onerror = null;
              event.currentTarget.src = getFallbackImage(movie.title || movie.name);
            }}
          />
        )}
        <h2>{movie.title || movie.name}</h2>
        {isLoadingTrailer && <p className="modal__status">Loading trailer...</p>}
        {!isLoadingTrailer && !hasTrailer && (
          <p className="modal__status modal__status--muted">No TMDB trailer available</p>
        )}
        <p>{movie.overview}</p>
        <p>Release Date: {movie.release_date || movie.first_air_date}</p>
        <p>Rating: {movie.vote_average}</p>
      </div>
    </div>
  );
}

export default Modal;
