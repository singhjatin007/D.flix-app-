import React, { useState, useEffect } from 'react';
import './Banner.css';
import { getFallbackImage, getImageUrl } from '../api/images.js';

function Banner({ netflixOriginals }) {
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    if (netflixOriginals.length > 0) {
      setMovie(netflixOriginals[Math.floor(Math.random() * netflixOriginals.length)]);
    }
  }, [netflixOriginals]);

  const truncate = (string, n) => {
    return string?.length > n ? string.substr(0, n - 1) + '...' : string;
  };

  return (
    <header
      className="banner"
      style={{
        backgroundSize: 'cover',
        backgroundImage: `url("${getImageUrl(movie?.backdrop_path, 'original') || getFallbackImage(movie?.title || movie?.name, 'banner')}")`,
        backgroundPosition: 'center center',
      }}
    >
      <div className="banner__topbar">
        <div className="banner__brand">D.flix</div>
      </div>
      <div className="banner__contents">
        <h1 className="banner__title">{movie?.title || movie?.name || movie?.original_name}</h1>
        <div className="banner__buttons">
          <button className="banner__button">Play</button>
          <button className="banner__button">My List</button>
        </div>
        <h1 className="banner__description">{truncate(movie?.overview, 150)}</h1>
      </div>
      <div className="banner--fadeBottom" />
    </header>
  );
}

export default Banner;
