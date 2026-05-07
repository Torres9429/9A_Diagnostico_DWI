import React, { useEffect } from 'react';
import './Toast.css';

export default function Toast({ toast, onDismiss }) {
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(onDismiss, 2800);
    return () => clearTimeout(t);
  }, [toast, onDismiss]);

  if (!toast) return null;
  return (
    <div className={`toast toast--${toast.type}`} onClick={onDismiss}>
      {toast.message}
    </div>
  );
}
