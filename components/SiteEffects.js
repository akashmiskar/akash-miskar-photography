'use client';
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';

/** Scroll reveal, back-to-top button and light/dark toggle. */
export default function SiteEffects() {
  const [showTop, setShowTop] = useState(false);
  const [theme, setTheme] = useState('dark');
  const pathname = usePathname();

  useEffect(() => {
    const saved = localStorage.getItem('am-theme') || 'dark';
    setTheme(saved);
    const onScroll = () => setShowTop(window.scrollY > 600);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle('light', theme === 'light');
    document.body.classList.toggle('dark', theme !== 'light');
    localStorage.setItem('am-theme', theme);
  }, [theme]);

  // Re-scan for .reveal elements on every route change
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('visible');
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.15 }
    );
    const scan = () => document.querySelectorAll('.reveal:not(.visible)').forEach((el) => io.observe(el));
    scan();
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, [pathname]);

  return (
    <>
      <button className="theme-toggle" aria-label="Toggle light/dark mode" onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>
        <i className={theme === 'light' ? 'fa-solid fa-sun' : 'fa-solid fa-moon'} />
      </button>
      <button className={`to-top${showTop ? ' show' : ''}`} aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
        Up
      </button>
    </>
  );
}
