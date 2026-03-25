import { useState, useEffect } from 'react';
import './App.css';
import Row from './components/Row';
import Banner from './components/Banner';
import Modal from './components/Modal';
import RecommendationSlider from './components/RecommendationSlider';
import { fetchNetflixOriginals, fetchTrending, fetchTopRated, fetchActionMovies, fetchComedyMovies, fetchHorrorMovies, fetchRomanceMovies, fetchDocumentaries } from './api/tmdb';

function App() {
    const [selectedMovie, setSelectedMovie] = useState(null);
    const [showModal, setShowModal] = useState(false);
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
  
  return (
      <div className="app">
        {error && <div className="error">{error}</div>}
        <Banner netflixOriginals={netflixOriginals} />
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
        {showModal && <Modal movie={selectedMovie} onClose={handleCloseModal} />}
      </div>
    );
  }
  
export default App;
