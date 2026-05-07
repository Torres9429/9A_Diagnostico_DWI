import React from 'react';
import './ConfirmDialog.css';

export default function ConfirmDialog({ isOpen, onConfirm, onCancel, bookTitle }) {
  if (!isOpen) return null;
  return (
    <div className="cd-overlay" onClick={onCancel}>
      <div className="cd-box" onClick={e => e.stopPropagation()}>
        <div className="cd-icon">🗑️</div>
        <h3>¿Eliminar libro?</h3>
        <p>Vas a eliminar <strong>"{bookTitle}"</strong>.<br/>Esta acción no se puede deshacer.</p>
        <div className="cd-actions">
          <button className="cd-cancel" onClick={onCancel}>Cancelar</button>
          <button className="cd-confirm" onClick={onConfirm}>Sí, eliminar</button>
        </div>
      </div>
    </div>
  );
}
