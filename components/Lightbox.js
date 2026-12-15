'use client';
import { useEffect } from 'react';

export default function Lightbox({ photos, index, onClose, onChange }) {
  const open = index !== null && photos[index];

  useEffect(() => {
    if (!open) return;
    document.body.classList.add('no-scroll');
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onChange((index + 1) % photos.length);
      if (e.key === 'ArrowLeft') onChange((index - 1 + photos.length) % photos.length);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.classList.remove('no-scroll');
      window.removeEventListener('keydown', onKey);
    };
  }, [open, index, photos.length, onClose, onChange]);

  const p = open ? photos[index] : null;
  return (
    <div className={`lightbox${open ? ' show' : ''}`} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <button className="lightbox__close" aria-label="Close" onClick={onClose}><i className="fa-solid fa-xmark" /></button>
      {photos.length > 1 && (
        <button className="lightbox__nav prev" aria-label="Previous" onClick={() => onChange((index - 1 + photos.length) % photos.length)}>
          <i className="fa-solid fa-angle-left" />
        </button>
      )}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {p && <img src={p.url} alt={p.title || 'Photo'} />}
      {photos.length > 1 && (
        <button className="lightbox__nav next" aria-label="Next" onClick={() => onChange((index + 1) % photos.length)}>
          <i className="fa-solid fa-angle-right" />
        </button>
      )}
    </div>
  );
}
