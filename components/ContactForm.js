'use client';
import { useState } from 'react';
import { site } from '@/lib/site';

export default function ContactForm({ services }) {
  const [status, setStatus] = useState({ type: '', text: '' });
  const [loading, setLoading] = useState(false);

  async function onSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setLoading(true);
    setStatus({ type: '', text: '' });
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || 'Something went wrong');
      if (!json.emailed && !json.saved) {
        const msg = `Hello ${site.name},%0A%0AName: ${encodeURIComponent(data.name || '')}%0AEmail: ${encodeURIComponent(data.email || '')}%0APhone: ${encodeURIComponent(data.phone || '')}%0AService: ${encodeURIComponent(data.service || '')}%0ADate/Venue: ${encodeURIComponent(data.event_date || '')}%0AMessage: ${encodeURIComponent(data.message || '')}`;
        setStatus({ type: 'ok', text: 'Opening WhatsApp to send your enquiry...' });
        setTimeout(() => window.open(`https://wa.me/${site.whatsapp}?text=${msg}`, '_blank'), 600);
      } else {
        setStatus({ type: 'ok', text: "Thank you! Your enquiry has been sent. We'll get back to you within 24 hours." });
      }
      form.reset();
    } catch (err) {
      setStatus({ type: 'err', text: err.message + '. You can also WhatsApp us directly.' });
    } finally {
      setLoading(false);
    }
  }

  return (
    <form className="form" onSubmit={onSubmit}>
      <input type="text" name="name" placeholder="Name" required maxLength={100} />
      <input type="email" name="email" placeholder="Email" required maxLength={150} />
      <input type="tel" name="phone" placeholder="Phone" maxLength={20} />
      <select name="service" aria-label="Service" defaultValue="">
        <option value="">Select Service</option>
        {services.map((s) => <option key={s.title}>{s.title}</option>)}
      </select>
      <input type="text" name="event_date" placeholder="Event date & venue" className="full" maxLength={150} />
      <textarea name="message" rows={4} placeholder="Your message" maxLength={3000} />
      {/* Honeypot – hidden from humans, bots fill it */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" style={{ position: 'absolute', left: '-9999px' }} aria-hidden="true" />
      <div className="center full">
        <button type="submit" className="btn btn--dark btn--bracket" disabled={loading}>
          {loading ? 'Sending...' : 'Send Message'} <i className="fa-solid fa-arrow-right arr" />
        </button>
      </div>
      {status.text && (
        <p className="form__msg full center" style={{ color: status.type === 'ok' ? '#4caf50' : '#ff6b6b' }}>
          {status.text}{' '}
          {status.type === 'err' && (
            <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener" style={{ textDecoration: 'underline' }}>WhatsApp</a>
          )}
        </p>
      )}
    </form>
  );
}
