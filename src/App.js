import React, { useState, useEffect } from 'react';
import MovieList from './components/MovieList';
import MovieFilter from './components/MovieFilter';
import AddMovie from './components/AddMovie';
import TrailerModal from './components/TrailerModal';
import './App.css';

function App() {
  const [movies, setMovies] = useState([
    { 
      id: 1, 
      titre: "Inception", 
      description: "Un voleur qui s'infiltre dans les rêves des autres pour voler leurs secrets...", 
      posterUrl: "https://play-lh.googleusercontent.com/-qtECEmfe9yjg9w57QlILDP8Bgk5mT-cOUduloX_48y_NGYaP4dgZnrY0tUP7WX5x-vXEKhOzWL-QgFXyp4=w240-h480-rw", 
      note: 8.8,
      trailerUrl: "YoHD9XEInc0"
    },
    { 
      id: 2, 
      titre: "Interstellar", 
      description: "Une équipe d'explorateurs voyage à travers un trou de ver dans...", 
      posterUrl: "https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p10543523_p_v8_as.jpg", 
      note: 8.6,
      trailerUrl: "zSWdZVtXT7E"
    },
    { 
      id: 3, 
      titre: "Au-delà de nos rêves", 
      description: "racontant l'histoire d'un couple  touché par le deuil après la perte de leurs enfants...", 
      posterUrl: "https://play-lh.googleusercontent.com/ZtxmW9f_XahuaVBtgOYwlltFHInEK7fWcSHZpzFfTV-rmwyRg1gaElZDGuHv1FEfh9M", 
      note: 9.0,
      trailerUrl: "Vzfx23J61cc"
    },
    { 
      id: 4, 
      titre: "Pulp Fiction", 
      description: "Les vies de deux tueurs à gages, d'un boxeur et d'un couple de...", 
      posterUrl: "https://upload.wikimedia.org/wikipedia/en/3/3b/Pulp_Fiction_%281994%29_poster.jpg", 
      note: 8.9,
      trailerUrl: "s7EdQ4FqbhY"
    },
    { 
      id: 5, 
      titre: "Matrix", 
      description: "Un hacker découvre que la réalité telle qu'il la connaît est une...", 
      posterUrl: "https://storage.googleapis.com/pod_public/1300/106922.jpg", 
      note: 8.7,
      trailerUrl: "vKQi3bBA1y8"
    }
  ]);

  const [searchTitle, setSearchTitle] = useState('');
  const [minRating, setMinRating] = useState(0);
  const [filteredMovies, setFilteredMovies] = useState(movies);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isTrailerOpen, setIsTrailerOpen] = useState(false);
  const [currentTrailer, setCurrentTrailer] = useState('');

  useEffect(() => {
    const filtered = movies.filter((movie) => {
      const matchesTitle = movie.titre
        .toLowerCase()
        .includes(searchTitle.toLowerCase());
      const matchesRating = movie.note >= minRating;
      return matchesTitle && matchesRating;
    });
    setFilteredMovies(filtered);
  }, [searchTitle, minRating, movies]);

  const handleAddMovie = (newMovie) => {
    setMovies([...movies, newMovie]);
  };

  const openModal = () => {
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  const handleOpenTrailer = (trailerUrl) => {
    setCurrentTrailer(trailerUrl);
    setIsTrailerOpen(true);
  };

  const closeTrailerModal = () => {
    setIsTrailerOpen(false);
    setCurrentTrailer('');
  };

  return (
    <div className="App">
      <header className="app-header">
        <h1>🎬 Votre Collection de Films</h1>
        <p className="subtitle">Découvrez et gérez votre bibliothèque cinématographique personnelle</p>
      </header>

      <MovieFilter
        searchTitle={searchTitle}
        setSearchTitle={setSearchTitle}
        minRating={minRating}
        setMinRating={setMinRating}
      />

      <button className="add-movie-btn" onClick={openModal}>
        ➕ Ajouter un film
      </button>

      <MovieList movies={filteredMovies} onOpenTrailer={handleOpenTrailer} />

      <AddMovie
        isOpen={isModalOpen}
        onClose={closeModal}
        onAddMovie={handleAddMovie}
      />

      <TrailerModal
        isOpen={isTrailerOpen}
        onClose={closeTrailerModal}
        trailerUrl={currentTrailer}
      />
    </div>
  );
}

export default App;
