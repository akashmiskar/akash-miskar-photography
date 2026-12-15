'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { site } from '@/lib/site';

export default function HeroSlider({ slides }) {
  const [index, setIndex] = useState(0);
  const touchX = useRef(null);
  const go = useCallback((i) => setIndex((i + slides.length) % slides.length), [slides.length]);

  useEffect(() => {
    const t = setInterval(() => go(index + 1), 6000);
    return () => clearInterval(t);
  }, [index, go]);

  return (
    <section className="hero" id="home">
      <div className="hero__side">
        <span className="hero__vertical">Our Works</span>
        <Link href="/gallery" className="hero__expand" aria-label="View gallery"><i className="fa-solid fa-expand" /></Link>
      </div>
      <div
        className="hero__slider"
        onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (touchX.current === null) return;
          const dx = e.changedTouches[0].clientX - touchX.current;
          if (Math.abs(dx) > 50) go(index + (dx < 0 ? 1 : -1));
          touchX.current = null;
        }}
      >
        {slides.map((s, i) => (
          <div key={i} className={`hero__slide${i === index ? ' active' : ''}`} style={{ '--img': `url('${s.img}')` }}>
            <div className="hero__caption">
              <span>{s.label}</span>
              {i === 0 ? (
                <h1>{s.title} <em>{s.em}</em></h1>
              ) : (
                <h2 className="hero__h">{s.title} <em>{s.em}</em></h2>
              )}
            </div>
          </div>
        ))}
        <div className="hero__frame" aria-hidden="true"><span className="hero__circle" /><span className="hero__tick" /></div>
        <div className="socials socials--round hero__socials">
          <a href={site.social.instagram} target="_blank" rel="noopener" aria-label="Instagram"><i className="fa-brands fa-instagram" /></a>
          <a href={site.social.youtube} target="_blank" rel="noopener" aria-label="YouTube"><i className="fa-brands fa-youtube" /></a>
          <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener" aria-label="WhatsApp"><i className="fa-brands fa-whatsapp" /></a>
          <a href={`tel:${site.phoneLink}`} aria-label="Call"><i className="fa-solid fa-phone" /></a>
        </div>
        <div className="hero__controls">
          <button onClick={() => go(index - 1)}>Prev</button>
          <div className="hero__dots">
            {slides.map((_, i) => (
              <button key={i} aria-label={`Go to slide ${i + 1}`} className={i === index ? 'active' : ''} onClick={() => go(i)} />
            ))}
          </div>
          <button onClick={() => go(index + 1)}>Next</button>
        </div>
      </div>
    </section>
  );
}
