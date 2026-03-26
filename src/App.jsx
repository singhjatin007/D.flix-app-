import { useState, useEffect, useMemo } from 'react';
import './App.css';
import Row from './components/Row';
import Banner from './components/Banner';
import Modal from './components/Modal';
import RecommendationSlider from './components/RecommendationSlider';
import { fetchNetflixOriginals, fetchTrending, fetchTopRated, fetchActionMovies, fetchComedyMovies, fetchHorrorMovies, fetchRomanceMovies, fetchDocumentaries } from './api/tmdb';

function App() {
    const [selectedMovie, setSelectedMovie] = useState(null);
    const [showModal, setShowModal] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [netflixOriginals, setNetflixOriginals] = useState([]);
    const [trending, setTrending] = useState([]);
    const [topRated, setTopRated] = useState([]);
    const [actionMovies, setActionMovies] = useState([]);
    const [comedyMovies, setComedyMovies] = useState([]);
    const [horrorMovies, setHorrorMovies] = useState([]);
    const [romanceMovies, setRomanceMovies] = useState([]);
    const [documentaries, setDocumentaries] = useState([]);
    const [error, setError] = useState(null); // Added for error handling
  
    useEffect(() => {
      const fetchData = async () => {
        try {
          const [
            netflixOriginalsData,
            trendingData,
            topRatedData,
            actionMoviesData,
            comedyMoviesData,
            horrorMoviesData,
            romanceMoviesData,
            documentariesData,
          ] = await Promise.all([
            fetchNetflixOriginals(),
            fetchTrending(),
            fetchTopRated(),
            fetchActionMovies(),
            fetchComedyMovies(),
            fetchHorrorMovies(),
            fetchRomanceMovies(),
            fetchDocumentaries(),
          ]);
  
          setNetflixOriginals(netflixOriginalsData);
          setTrending(trendingData);
          setTopRated(topRatedData);
          setActionMovies(actionMoviesData);
          setComedyMovies(comedyMoviesData);
          setHorrorMovies(horrorMoviesData);
          setRomanceMovies(romanceMoviesData);
          setDocumentaries(documentariesData);
        } catch (err) {
          setError(err.message || 'Failed to fetch data. Check your TMDB API key.');
          console.error(err);
        }
      };
  
      fetchData();
    }, []);
  
    const handleMovieClick = (movie) => {
      setSelectedMovie(movie);
      setShowModal(true);
    };
  
    const handleCloseModal = () => {
      setSelectedMovie(null);
      setShowModal(false);
    };

    const normalizedSearch = searchTerm.trim().toLowerCase();

    const searchResults = useMemo(() => {
      if (!normalizedSearch) {
        return [];
      }

      const allMovies = [
        ...netflixOriginals,
        ...trending,
        ...topRated,
        ...actionMovies,
        ...comedyMovies,
        ...horrorMovies,
        ...romanceMovies,
        ...documentaries,
      ];

      const uniqueMovies = new Map();

      allMovies.forEach((movie) => {
        if (!movie?.id) {
          return;
        }

        uniqueMovies.set(movie.id, movie);
      });

      return Array.from(uniqueMovies.values()).filter((movie) => {
        const title = (movie.title || movie.name || movie.original_name || '').toLowerCase();
        return title.includes(normalizedSearch);
      });
    }, [
      normalizedSearch,
      netflixOriginals,
      trending,
      topRated,
      actionMovies,
      comedyMovies,
      horrorMovies,
      romanceMovies,
      documentaries,
    ]);
  
  return (
      <div className="app">
        {error && <div className="error">{error}</div>}
        <Banner netflixOriginals={netflixOriginals} />
        <div className="search">
          <input
            className="search__input"
            type="search"
            placeholder="Search movies and shows..."
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            aria-label="Search movies and shows"
          />
        </div>
        {normalizedSearch ? (
          <>
            <Row
              title={`Search Results (${searchResults.length})`}
              movies={searchResults}
              onMovieClick={handleMovieClick}
            />
            {searchResults.length === 0 && (
              <p className="search__empty">No matches found. Try a different title.</p>
            )}
          </>
        ) : (
          <>
        <RecommendationSlider
          recommendations={{
            Trending: trending,
            TopRated: topRated,
            Action: actionMovies,
            Comedy: comedyMovies,
            Horror: horrorMovies,
            Romance: romanceMovies,
            Docs: documentaries,
          }}
          onMovieClick={handleMovieClick}
        />
        <Row title="Trending Now" movies={trending} onMovieClick={handleMovieClick} />
        <Row title="Top Rated" movies={topRated} onMovieClick={handleMovieClick} />
        <Row title="Action Movies" movies={actionMovies} onMovieClick={handleMovieClick} />
        <Row title="Comedy Movies" movies={comedyMovies} onMovieClick={handleMovieClick} />
        <Row title="Horror Movies" movies={horrorMovies} onMovieClick={handleMovieClick} />
        <Row title="Romance Movies" movies={romanceMovies} onMovieClick={handleMovieClick} />
        <Row title="Documentaries" movies={documentaries} onMovieClick={handleMovieClick} />
          </>
        )}
        {showModal && <Modal movie={selectedMovie} onClose={handleCloseModal} />}
      </div>
    );
  }
  
export default App;
