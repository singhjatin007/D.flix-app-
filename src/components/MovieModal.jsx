import { getPosterUrl } from '../api/tmdb.js';
import './MovieModal.css';

export default function MovieModal({ movie, onClose }) {
  return (
    <div className="modalBackdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal__close" onClick={onClose}>X</button>
        <img className="modal__poster" src={getPosterUrl(movie.poster_path)} alt={movie.title} />
        <div className="modal__details">
          <h2>{movie.title || movie.name}</h2>
          <p>{movie.overview}</p>
          <p><strong>Rating:</strong> {movie.vote_average} / 10</p>
          <p><strong>Release:</strong> {movie.release_date}</p>
        </div>
      </div>
    </div>
  );
}
