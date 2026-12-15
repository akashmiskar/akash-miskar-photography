'use client';
import { useEffect, useState } from 'react';

export default function Testimonials({ items }) {
  const [i, setI] = useState(0);
  const go = (n) => setI((n + items.length) % items.length);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % items.length), 7000);
    return () => clearInterval(t);
  }, [i, items.length]);

  return (
    <section className="testimonials" style={{ '--img': "url('/photos/review-mahesh-supriya.jpg')" }}>
      <div className="container">
        <div className="t-card reveal">
          <i className="fa-solid fa-quote-right t-card__quote" />
          <div className="t-slides">
            {items.map((t, k) => (
              <div key={k} className={`t-slide${k === i ? ' active' : ''}`}>
                <p>“{t.text}”</p>
                <div className="t-author">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={t.avatar} alt="" />
                  <div><h3 className="t-name">{t.name}</h3><span>{t.meta}</span></div>
                </div>
              </div>
            ))}
          </div>
          <div className="t-nav">
            <button aria-label="Previous testimonial" onClick={() => go(i - 1)}><i className="fa-solid fa-arrow-left" /></button>
            <button aria-label="Next testimonial" onClick={() => go(i + 1)}><i className="fa-solid fa-arrow-right" /></button>
          </div>
        </div>
      </div>
    </section>
  );
}
