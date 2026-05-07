// ─── bookStorage.js ───────────────────────────────────────────
// Toda la persistencia de datos vive aquí, usando localStorage.
// Reemplaza por completo al backend y a la base de datos.
// ──────────────────────────────────────────────────────────────

const STORAGE_KEY = 'booklify_books';

// Helpers internos
const load = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
};

const save = (books) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(books));
};

const generateId = () =>
  Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

// ── API pública ────────────────────────────────────────────────

const bookStorage = {
  /** Devuelve todos los libros, con filtros opcionales */
  getAll({ search = '', genre = '' } = {}) {
    let books = load();
    if (search.trim()) {
      const kw = search.trim().toLowerCase();
      books = books.filter(
        b =>
          b.title.toLowerCase().includes(kw) ||
          b.author.toLowerCase().includes(kw)
      );
    }
    if (genre && genre !== 'Todos') {
      books = books.filter(
        b => b.genre.toLowerCase() === genre.toLowerCase()
      );
    }
    return books;
  },

  /** Devuelve un libro por ID, o undefined */
  getById(id) {
    return load().find(b => b.id === id);
  },

  /** Crea un libro nuevo. Lanza error si el ISBN ya existe. */
  create(bookData) {
    const books = load();
    if (books.some(b => b.isbn === bookData.isbn)) {
      throw new Error(`Ya existe un libro con el ISBN: ${bookData.isbn}`);
    }
    const newBook = { ...bookData, id: generateId() };
    save([...books, newBook]);
    return newBook;
  },

  /** Actualiza un libro existente. Lanza error si no existe. */
  update(id, bookData) {
    const books = load();
    const idx = books.findIndex(b => b.id === id);
    if (idx === -1) throw new Error('Libro no encontrado');

    // Verificar ISBN duplicado en otro libro
    const isbnConflict = books.find(
      b => b.isbn === bookData.isbn && b.id !== id
    );
    if (isbnConflict) throw new Error('El ISBN ya está en uso por otro libro');

    const updated = { ...books[idx], ...bookData, id };
    books[idx] = updated;
    save(books);
    return updated;
  },

  /** Elimina un libro por ID. */
  delete(id) {
    const books = load();
    const filtered = books.filter(b => b.id !== id);
    if (filtered.length === books.length)
      throw new Error('Libro no encontrado');
    save(filtered);
  },

  /** Devuelve los géneros únicos presentes en la colección */
  getGenres() {
    const books = load();
    const genres = [...new Set(books.map(b => b.genre))].sort();
    return genres;
  },
};

export default bookStorage;
