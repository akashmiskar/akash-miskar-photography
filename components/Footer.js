import Link from 'next/link';
import { site } from '@/lib/site';
import Logo from './Logo';
import NewsletterForm from './NewsletterForm';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <ul className="footer__links">
          <li><Link href="/#about">About Us</Link></li>
          <li><Link href="/#services">Services</Link></li>
          <li><Link href="/gallery">Gallery</Link></li>
          <li><Link href="/#contact">Packages</Link></li>
          <li><Link href="/#blog">Journal</Link></li>
        </ul>
        <div className="footer__center">
          <Logo sub />
          <p>Sign up for all the latest news and offers</p>
          <NewsletterForm />
        </div>
        <ul className="footer__links right">
          <li><Link href="/#contact">Booking</Link></li>
          <li><Link href="/gallery/wedding">Weddings</Link></li>
          <li><Link href="/gallery/pre-wedding">Pre-Wedding</Link></li>
          <li><Link href="/gallery/maternity">Maternity</Link></li>
          <li><Link href="/gallery/candid-newborn">Newborn</Link></li>
        </ul>
      </div>
      <div className="container footer__bottom">
        <p>© {new Date().getFullYear()} {site.name}. All Rights Reserved.</p>
        <div className="socials socials--pill">
          <a href={site.social.instagram} target="_blank" rel="noopener" aria-label="Instagram"><i className="fa-brands fa-instagram" /></a>
          <a href={site.social.youtube} target="_blank" rel="noopener" aria-label="YouTube"><i className="fa-brands fa-youtube" /></a>
          <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener" aria-label="WhatsApp"><i className="fa-brands fa-whatsapp" /></a>
          <a href={`mailto:${site.email}`} aria-label="Email"><i className="fa-regular fa-envelope" /></a>
        </div>
      </div>
    </footer>
  );
}
