'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { site } from '@/lib/site';
import Logo from './Logo';

const links = [
  { href: '/', label: 'Home' },
  { href: '/#services', label: 'Services' },
  { href: '/#about', label: 'About' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/#blog', label: 'Blog' },
  { href: '/#contact', label: 'Contact' },
];

export default function Header() {
  const [sticky, setSticky] = useState(false);
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setSticky(window.scrollY > 60);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle('no-scroll', open);
    const onKey = (e) => e.key === 'Escape' && (setOpen(false), setSearch(false));
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const isActive = (href) => (href === '/' ? pathname === '/' : href === '/gallery' && pathname.startsWith('/gallery'));

  return (
    <>
      <header className={`header${sticky ? ' sticky' : ''}`}>
        <div className="header__inner">
          <Logo sub />
          <nav className="nav" aria-label="Main">
            {links.map((l) => (
              <Link key={l.href} href={l.href} className={isActive(l.href) ? 'active' : ''}>
                {l.label}
              </Link>
            ))}
          </nav>
          <div className="header__actions">
            <button className="icon-btn" aria-label="Search" onClick={() => setSearch(true)}>
              <i className="fa-solid fa-magnifying-glass" />
            </button>
            <span className="divider" />
            <button className="burger" aria-label="Open menu" onClick={() => setOpen(true)}>
              <span /><span /><span />
            </button>
          </div>
        </div>
      </header>

      <div className={`overlay${open ? ' show' : ''}`} onClick={() => setOpen(false)} />
      <aside className={`drawer${open ? ' open' : ''}`} aria-hidden={!open}>
        <div className="drawer__top">
          <Logo />
          <button className="drawer__close" onClick={() => setOpen(false)}>
            Close <i className="fa-solid fa-xmark" />
          </button>
        </div>
        <nav className="drawer__nav">
          {links.map((l) => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)}>
              {l.label} <i className="fa-solid fa-angle-right" />
            </Link>
          ))}
        </nav>
        <ul className="drawer__contact">
          <li><i className="fa-regular fa-envelope" /> {site.email}</li>
          <li><i className="fa-solid fa-location-dot" /> {site.address}</li>
          <li><i className="fa-solid fa-phone" /> {site.phone}</li>
        </ul>
        <h6 className="drawer__title"><span>//</span> Follow Us</h6>
        <div className="socials socials--square">
          <a href={site.social.instagram} target="_blank" rel="noopener" aria-label="Instagram"><i className="fa-brands fa-instagram" /></a>
          <a href={site.social.youtube} target="_blank" rel="noopener" aria-label="YouTube"><i className="fa-brands fa-youtube" /></a>
          <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener" aria-label="WhatsApp"><i className="fa-brands fa-whatsapp" /></a>
          <a href={`mailto:${site.email}`} aria-label="Email"><i className="fa-regular fa-envelope" /></a>
        </div>
      </aside>

      <div className={`search-pop${search ? ' show' : ''}`}>
        <button className="search-pop__close" aria-label="Close search" onClick={() => setSearch(false)}>
          <i className="fa-solid fa-xmark" />
        </button>
        <form
          className="search-pop__form"
          onSubmit={(e) => {
            e.preventDefault();
            const q = new FormData(e.currentTarget).get('q');
            setSearch(false);
            window.location.href = `/gallery?q=${encodeURIComponent(q || '')}`;
          }}
        >
          <input name="q" type="search" placeholder="Search gallery..." aria-label="Search" />
          <button type="submit" aria-label="Submit search"><i className="fa-solid fa-magnifying-glass" /></button>
        </form>
      </div>
    </>
  );
}
