import { useState, useEffect, useCallback } from 'react';
import bookStorage from '../services/bookStorage';

/**
 * Hook central que maneja el estado de los libros.
 * Lee/escribe en localStorage a través de bookStorage.
 */
function useBooks() {
  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('Todos');
  const [allGenres, setAllGenres] = useState([]);

  // Recarga libros aplicando los filtros actuales
  const refresh = useCallback(() => {
    const result = bookStorage.getAll({
      search,
      genre: selectedGenre,
    });
    setBooks(result);
    setAllGenres(['Todos', ...bookStorage.getGenres()]);
  }, [search, selectedGenre]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const createBook = (data) => {
    bookStorage.create(data);
    refresh();
  };

  const updateBook = (id, data) => {
    bookStorage.update(id, data);
    refresh();
  };

  const deleteBook = (id) => {
    bookStorage.delete(id);
    refresh();
  };

  const handleSearch = (value) => {
    setSearch(value);
    setSelectedGenre('Todos');
  };

  const handleGenre = (genre) => {
    setSelectedGenre(genre);
    setSearch('');
  };

  return {
    books,
    search,
    selectedGenre,
    allGenres,
    handleSearch,
    handleGenre,
    createBook,
    updateBook,
    deleteBook,
  };
}

export default useBooks;
