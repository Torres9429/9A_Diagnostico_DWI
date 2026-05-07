import React, { useState, useEffect } from 'react';
import './BookModal.css';

const GENRES = [
  'Ficción', 'No ficción', 'Ciencia ficción', 'Fantasía', 'Terror',
  'Romance', 'Thriller', 'Historia', 'Biografía', 'Autoayuda',
  'Infantil', 'Juvenil', 'Poesía', 'Filosofía', 'Ciencia', 'Otro',
];

const EMPTY = {
  title: '', author: '', isbn: '',
  genre: '', publicationYear: '', description: '',
};

export default function BookModal({ isOpen, onClose, onSave, book }) {
  const [form, setForm]     = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState('');

  useEffect(() => {
    setForm(book ? { ...book } : EMPTY);
    setErrors({});
    setApiError('');
  }, [book, isOpen]);

  const validate = () => {
    const e = {};
    if (!form.title.trim())   e.title  = 'El título es obligatorio';
    if (!form.author.trim())  e.author = 'El autor es obligatorio';
    if (!form.isbn.trim())    e.isbn   = 'El ISBN es obligatorio';
    if (!form.genre)          e.genre  = 'Selecciona un género';
    if (!form.publicationYear) {
      e.publicationYear = 'El año es obligatorio';
    } else if (+form.publicationYear < 1000 || +form.publicationYear > 2100) {
      e.publicationYear = 'Año inválido (1000–2100)';
    }
    return e;
  };

  const handleChange = ({ target: { name, value } }) => {
    setForm(p => ({ ...p, [name]: value }));
    setErrors(p => ({ ...p, [name]: '' }));
    setApiError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    try {
      onSave({ ...form, publicationYear: +form.publicationYear });
      onClose();
    } catch (err) {
      setApiError(err.message);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-box" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{book ? '✏️ Editar libro' : '📖 Nuevo libro'}</h2>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>

        {apiError && <div className="alert-error">{apiError}</div>}

        <form onSubmit={handleSubmit} className="modal-form">
          <div className="form-grid">
            <Field label="Título *" error={errors.title}>
              <input name="title" value={form.title} onChange={handleChange}
                placeholder="Cien años de soledad"
                className={errors.title ? 'err' : ''} />
            </Field>

            <Field label="Autor *" error={errors.author}>
              <input name="author" value={form.author} onChange={handleChange}
                placeholder="Gabriel García Márquez"
                className={errors.author ? 'err' : ''} />
            </Field>

            <Field label="ISBN *" error={errors.isbn}>
              <input name="isbn" value={form.isbn} onChange={handleChange}
                placeholder="978-3-16-148410-0"
                className={errors.isbn ? 'err' : ''} />
            </Field>

            <Field label="Género *" error={errors.genre}>
              <select name="genre" value={form.genre} onChange={handleChange}
                className={errors.genre ? 'err' : ''}>
                <option value="">Seleccionar género</option>
                {GENRES.map(g => <option key={g} value={g}>{g}</option>)}
              </select>
            </Field>

            <Field label="Año de publicación *" error={errors.publicationYear}>
              <input name="publicationYear" type="number"
                value={form.publicationYear} onChange={handleChange}
                placeholder="2001" min="1000" max="2100"
                className={errors.publicationYear ? 'err' : ''} />
            </Field>
          </div>

          <Field label="Descripción" fullWidth>
            <textarea name="description" value={form.description}
              onChange={handleChange} rows="3"
              placeholder="Breve descripción del libro..." />
          </Field>

          <div className="modal-actions">
            <button type="button" className="btn-sec" onClick={onClose}>Cancelar</button>
            <button type="submit" className="btn-pri">
              {book ? 'Actualizar' : 'Crear libro'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function Field({ label, error, children, fullWidth }) {
  return (
    <div className={`field${fullWidth ? ' full' : ''}`}>
      <label>{label}</label>
      {children}
      {error && <span className="field-error">{error}</span>}
    </div>
  );
}
