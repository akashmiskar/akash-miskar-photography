'use client';
import { useState } from 'react';
import Image from 'next/image';
import Lightbox from './Lightbox';

export default function MasonryGallery({ photos }) {
  const [lb, setLb] = useState(null);
  if (!photos.length) return <div className="empty">No photos in this category yet.</div>;
  return (
    <>
      <div className="masonry">
        {photos.map((p, i) => (
          <button key={p.id} className="m-item" onClick={() => setLb(i)} aria-label={`Open ${p.title || 'photo'}`}>
            <Image
              src={p.url}
              alt={p.title || p.category?.name || 'Photo'}
              width={p.width || 1200}
              height={p.height || 1500}
              sizes="(max-width: 640px) 50vw, 33vw"
            />
          </button>
        ))}
      </div>
      <Lightbox photos={photos} index={lb} onClose={() => setLb(null)} onChange={setLb} />
    </>
  );
}
