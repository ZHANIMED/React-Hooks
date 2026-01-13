import React from 'react';
import '../App.css';
const MovieFilter = ({ searchTitle, setSearchTitle, minRating, setMinRating }) => {
  return (
    <div className="filter-container">
      <div className="search-section">
        <h3 className="filter-title">Rechercher un film</h3>
        <div className="search-input-wrapper">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            className="search-input"
            placeholder="Titre du film..."
            value={searchTitle}
            onChange={(e) => setSearchTitle(e.target.value)}
          />
        </div>
      </div>

      <div className="rating-section">
        <div className="rating-header">
          <h3 className="filter-title">Note minimum</h3>
          <div className="rating-display">
            <span className="star">⭐</span>
            <span className="rating-value">{minRating.toFixed(1)}</span>
          </div>
        </div>
        <input
          type="range"
          className="rating-slider"
          min="0"
          max="10"
          step="0.1"
          value={minRating}
          onChange={(e) => setMinRating(parseFloat(e.target.value))}
        />
        <div className="slider-labels">
          <span>0.0</span>
          <span>10.0</span>
        </div>
      </div>
    </div>
  );
};

export default MovieFilter;
