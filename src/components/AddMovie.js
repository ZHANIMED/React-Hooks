import React, { useState } from 'react';
import '../App.css';
const AddMovie = ({ isOpen, onClose, onAddMovie }) => {
  const [titre, setTitre] = useState('');
  const [description, setDescription] = useState('');
  const [posterUrl, setPosterUrl] = useState('');
  const [note, setNote] = useState(5.0);
  const [trailerUrl, setTrailerUrl] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!titre.trim()) {
      alert('Veuillez entrer un titre');
      return;
    }

    const newMovie = {
      id: Date.now(),
      titre: titre.trim(),
      description: description.trim(),
      posterUrl: posterUrl.trim() || 'https://via.placeholder.com/300x400?text=No+Poster',
      note: parseFloat(note),
      trailerUrl: trailerUrl.trim()
    };

    onAddMovie(newMovie);

    setTitre('');
    setDescription('');
    setPosterUrl('');
    setNote(5.0);
    setTrailerUrl('');
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <h2>Ajouter un nouveau film</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Titre *</label>
            <input
              type="text"
              value={titre}
              onChange={(e) => setTitre(e.target.value)}
              placeholder="Titre du film"
              required
            />
          </div>

          <div className="form-group">
            <label>Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Description du film"
              rows="4"
            />
          </div>

          <div className="form-group">
            <label>URL de l'affiche</label>
            <input
              type="text"
              value={posterUrl}
              onChange={(e) => setPosterUrl(e.target.value)}
              placeholder="https://exemple.com/affiche.jpg"
            />
          </div>

          <div className="form-group">
            <label>Note (0-10)</label>
            <input
              type="number"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              min="0"
              max="10"
              step="0.1"
            />
          </div>

          <div className="form-group">
            <label>ID YouTube de la bande-annonce</label>
            <input
              type="text"
              value={trailerUrl}
              onChange={(e) => setTrailerUrl(e.target.value)}
              placeholder="Ex: dQw4w9WgXcQ"
            />
          </div>

          <div className="modal-buttons">
            <button type="submit" className="btn-submit">Ajouter</button>
            <button type="button" className="btn-cancel" onClick={onClose}>
              Annuler
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddMovie;
