'use client';
import { useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Lightbox from './Lightbox';

// Repeating bento pattern (fills a 3-column grid with no gaps every 6 items)
const pattern = ['w-tall', '', 'w-tall', '', 'w-wide', ''];
const PAGE = 6;

export default function PortfolioGrid({ photos, categories }) {
  const [active, setActive] = useState('all');
  const [visible, setVisible] = useState(PAGE);
  const [lb, setLb] = useState(null);

  // only show category tabs that actually have photos
  const usedCats = useMemo(
    () => categories.filter((c) => photos.some((p) => p.category_id === c.id)),
    [categories, photos]
  );
  const filtered = useMemo(
    () => (active === 'all' ? photos : photos.filter((p) => p.category_id === active)),
    [photos, active]
  );
  const shown = filtered.slice(0, visible);

  return (
    <>
      {usedCats.length > 1 && (
        <div className="filters" role="tablist">
          <button className={active === 'all' ? 'on' : ''} onClick={() => { setActive('all'); setVisible(PAGE); }}>All</button>
          {usedCats.map((c) => (
            <button key={c.id} className={active === c.id ? 'on' : ''} onClick={() => { setActive(c.id); setVisible(PAGE); }}>
              {c.name}
            </button>
          ))}
        </div>
      )}

      {shown.length === 0 ? (
        <div className="empty">Photos coming soon. Upload your work from the admin panel.</div>
      ) : (
        <div className="bento">
          {shown.map((p, i) => (
            <a
              key={p.id}
              href={p.url}
              className={`work ${pattern[i % pattern.length]}`}
              onClick={(e) => { e.preventDefault(); setLb(i); }}
            >
              <Image src={p.url} alt={p.title || p.category?.name || 'Photo'} fill sizes="(max-width: 640px) 100vw, (max-width: 991px) 50vw, 33vw" />
              <div className="work__info">
                <h3 className="work__title">{p.title || p.category?.name}</h3>
                <span>{p.category?.name}</span>
              </div>
              <i className="work__arrow fa-solid fa-angle-right" />
            </a>
          ))}
        </div>
      )}

      <div className="center">
        {visible < filtered.length ? (
          <button className="btn" onClick={() => setVisible((v) => v + PAGE)}>
            Load More Projects <i className="fa-solid fa-arrow-right arr" />
          </button>
        ) : (
          <Link className="btn" href="/gallery">
            View Full Gallery <i className="fa-solid fa-arrow-right arr" />
          </Link>
        )}
      </div>

      <Lightbox photos={shown} index={lb} onClose={() => setLb(null)} onChange={setLb} />
    </>
  );
}
