import React from 'react';
import './BookCard.css';

export default function BookCard({ book, onEdit, onDelete }) {
  return (
    <article className="bcard">
      <div className="bcard-top">
        <span className="bcard-genre">{book.genre}</span>
        <span className="bcard-year">{book.publicationYear}</span>
      </div>
      <h3 className="bcard-title">{book.title}</h3>
      <p  className="bcard-author">✍️ {book.author}</p>
      <p  className="bcard-isbn">ISBN · {book.isbn}</p>
      {book.description && (
        <p className="bcard-desc">{book.description}</p>
      )}
      <div className="bcard-actions">
        <button className="bcard-edit"   onClick={() => onEdit(book)}>✏️ Editar</button>
        <button className="bcard-delete" onClick={() => onDelete(book)}>🗑️ Eliminar</button>
      </div>
    </article>
  );
}
