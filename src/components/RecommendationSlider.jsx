import { useMemo, useRef, useState } from 'react';
import './RecommendationSlider.css';
import { getFallbackImage, getImageUrl } from '../api/images.js';

function RecommendationSlider({ recommendations, onMovieClick }) {
  const filterEntries = useMemo(
    () => [
      { key: 'all', label: 'All Picks' },
      ...Object.keys(recommendations).map((key) => ({
        key,
        label: key,
      })),
    ],
    [recommendations]
  );
  const [activeFilter, setActiveFilter] = useState('all');
  const sliderRef = useRef(null);

  const movies = useMemo(() => {
    if (activeFilter === 'all') {
      const uniqueMovies = new Map();

      Object.values(recommendations).forEach((items) => {
        items.forEach((movie) => {
          uniqueMovies.set(movie.id, movie);
        });
      });

      return Array.from(uniqueMovies.values());
    }

    return recommendations[activeFilter] || [];
  }, [activeFilter, recommendations]);

  const scrollSlider = (direction) => {
    if (!sliderRef.current) {
      return;
    }

    sliderRef.current.scrollBy({
      left: direction * 320,
      behavior: 'smooth',
    });
  };

  return (
    <section className="recommendations">
      <div className="recommendations__header">
        <div>
          <p className="recommendations__eyebrow">Because you watched d.flix</p>
          <h2 className="recommendations__title">Recommended For You</h2>
        </div>
        <div className="recommendations__controls">
          <button
            className="recommendations__nav"
            type="button"
            onClick={() => scrollSlider(-1)}
            aria-label="Scroll recommendations left"
          >
            {'<'}
          </button>
          <button
            className="recommendations__nav"
            type="button"
            onClick={() => scrollSlider(1)}
            aria-label="Scroll recommendations right"
          >
            {'>'}
          </button>
        </div>
      </div>

      <div className="recommendations__filters">
        {filterEntries.map((filter) => (
          <button
            key={filter.key}
            type="button"
            className={
              filter.key === activeFilter
                ? 'recommendations__filter recommendations__filter--active'
                : 'recommendations__filter'
            }
            onClick={() => setActiveFilter(filter.key)}
          >
            {filter.label}
          </button>
        ))}
      </div>

      <div className="recommendations__track" ref={sliderRef}>
        {movies.map((movie) => (
          <article
            key={`${activeFilter}-${movie.id}`}
            className="recommendations__card"
            onClick={() => onMovieClick(movie)}
          >
            <img
              className="recommendations__poster"
              src={getImageUrl(movie.poster_path) || getFallbackImage(movie.title || movie.name)}
              alt={movie.title || movie.name}
              onError={(event) => {
                event.currentTarget.onerror = null;
                event.currentTarget.src = getFallbackImage(movie.title || movie.name);
              }}
            />
            <div className="recommendations__meta">
              <h3>{movie.title || movie.name}</h3>
              <p>{movie.vote_average} / 10</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default RecommendationSlider;
