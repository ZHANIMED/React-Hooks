import React from 'react';
import '../App.css';
const MovieCard = ({ movie, onOpenTrailer }) => {
  return (
    <div className="movie-card">
      <img src={movie.posterUrl} alt={movie.titre} />
      <div className="movie-info">
        <h3>{movie.titre}</h3>
        <p className="rating">⭐ {movie.note}/10</p>
        <p className="description">{movie.description}</p>
        {movie.trailerUrl && (
          <button 
            className="trailer-button" 
            onClick={() => onOpenTrailer(movie.trailerUrl)}
          >
            🎬 Voir la bande-annonce
          </button>
        )}
      </div>
    </div>
  );
};

export default MovieCard;
