'use client';
import { useEffect, useRef } from 'react';

export default function ServicesCarousel({ services }) {
  const track = useRef(null);
  const paused = useRef(false);

  useEffect(() => {
    const t = setInterval(() => {
      const el = track.current;
      if (!el || paused.current) return;
      const card = el.firstElementChild;
      const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 5;
      el.scrollTo({ left: atEnd ? 0 : el.scrollLeft + card.offsetWidth, behavior: 'smooth' });
    }, 3500);
    return () => clearInterval(t);
  }, []);

  const pause = () => (paused.current = true);
  const resume = () => setTimeout(() => (paused.current = false), 3000);

  return (
    <section className="services" id="services">
      <div className="services__track" ref={track} onMouseEnter={pause} onMouseLeave={resume} onTouchStart={pause} onTouchEnd={resume}>
        {services.map((s) => (
          <article className="service" key={s.title}>
            <i className={`fa-solid ${s.icon}`} />
            <h3 className="service__title">{s.title}</h3>
            <p>{s.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
