import React, { useState, useCallback } from 'react';
import useBooks from './hooks/useBooks';
import BookCard from './components/BookCard';
import BookModal from './components/BookModal';
import ConfirmDialog from './components/ConfirmDialog';
import Toast from './components/Toast';
import './App.css';

export default function App() {
  const {
    books, search, selectedGenre, allGenres,
    handleSearch, handleGenre,
    createBook, updateBook, deleteBook,
  } = useBooks();

  const [modalOpen,   setModalOpen]   = useState(false);
  const [editingBook, setEditingBook] = useState(null);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [deletingBook,setDeletingBook]= useState(null);
  const [toast,       setToast]       = useState(null);

  const showToast = (message, type = 'success') => setToast({ message, type });
  const dismissToast = useCallback(() => setToast(null), []);

  const openNew = () => { setEditingBook(null); setModalOpen(true); };
  const openEdit = (book) => { setEditingBook(book); setModalOpen(true); };
  const openDelete = (book) => { setDeletingBook(book); setConfirmOpen(true); };

  const handleSave = (data) => {
    if (editingBook) {
      updateBook(editingBook.id, data);
      showToast('Libro actualizado ✅');
    } else {
      createBook(data);
      showToast('Libro creado 📖');
    }
  };

  const handleConfirmDelete = () => {
    deleteBook(deletingBook.id);
    showToast('Libro eliminado 🗑️', 'info');
    setConfirmOpen(false);
    setDeletingBook(null);
  };

  const totalAll = allGenres.length
    ? /* total sin filtros */ (() => {
        const raw = localStorage.getItem('booklify_books');
        try { return raw ? JSON.parse(raw).length : 0; } catch { return 0; }
      })()
    : 0;

  return (
    <div className="app">
      {/* ── HEADER ─────────────────── */}
      <header className="header">
        <div className="header-inner">
          <div className="brand">
            <span className="brand-logo">📚</span>
            <div>
              <h1 className="brand-name">Booklify</h1>
              <span className="brand-tag">Tu biblioteca personal · {totalAll} libro{totalAll !== 1 ? 's' : ''}</span>
            </div>
          </div>
          <button className="btn-add" onClick={openNew}>+ Nuevo libro</button>
        </div>
      </header>

      {/* ── CONTROLES ──────────────── */}
      <section className="controls">
        <div className="controls-inner">
          <div className="searchbar">
            <span className="search-ico">🔍</span>
            <input
              type="text"
              placeholder="Buscar por título o autor…"
              value={search}
              onChange={e => handleSearch(e.target.value)}
            />
            {search && (
              <button className="clear-btn" onClick={() => handleSearch('')}>✕</button>
            )}
          </div>

          <div className="genre-row">
            {allGenres.map(g => (
              <button
                key={g}
                className={`gtag${selectedGenre === g ? ' active' : ''}`}
                onClick={() => handleGenre(g)}
              >
                {g}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ── MAIN ───────────────────── */}
      <main className="main">
        <p className="results-label">
          {books.length === 0
            ? (search ? `Sin resultados para "${search}"` : 'Aún no hay libros')
            : `${books.length} libro${books.length !== 1 ? 's' : ''}`}
        </p>

        {books.length === 0 ? (
          <div className="empty">
            <span>📭</span>
            <h3>{search ? 'No encontramos nada' : '¡Empieza tu biblioteca!'}</h3>
            {!search && (
              <button className="btn-add" onClick={openNew}>+ Agregar primer libro</button>
            )}
          </div>
        ) : (
          <div className="grid">
            {books.map(b => (
              <BookCard key={b.id} book={b} onEdit={openEdit} onDelete={openDelete} />
            ))}
          </div>
        )}
      </main>

      {/* ── MODALES ────────────────── */}
      <BookModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSave={handleSave}
        book={editingBook}
      />
      <ConfirmDialog
        isOpen={confirmOpen}
        onConfirm={handleConfirmDelete}
        onCancel={() => setConfirmOpen(false)}
        bookTitle={deletingBook?.title}
      />
      <Toast toast={toast} onDismiss={dismissToast} />
    </div>
  );
}
