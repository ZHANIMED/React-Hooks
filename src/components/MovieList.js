import React from 'react';
import MovieCard from './MovieCard';
import '../App.css';
const MovieList = ({ movies, onOpenTrailer }) => {
  return (
    <div className="movie-list">
      {movies.length === 0 ? (
        <p className="no-movies">Aucun film trouvé</p>
      ) : (
        movies.map((movie) => (
          <MovieCard 
            key={movie.id} 
            movie={movie} 
            onOpenTrailer={onOpenTrailer}
          />
        ))
      )}
    </div>
  );
};

export default MovieList;
