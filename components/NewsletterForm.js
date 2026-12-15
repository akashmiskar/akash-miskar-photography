'use client';
import { useState } from 'react';

export default function NewsletterForm() {
  const [done, setDone] = useState(false);
  if (done) return <p style={{ color: '#81c784', margin: 0 }}>Thank you for subscribing!</p>;
  return (
    <form
      className="newsletter"
      onSubmit={async (e) => {
        e.preventDefault();
        const email = new FormData(e.currentTarget).get('email');
        await fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name: 'Newsletter subscriber', email, service: 'Newsletter', message: 'Please add me to the newsletter.' }),
        }).catch(() => {});
        setDone(true);
      }}
    >
      <input name="email" type="email" placeholder="Your email address" required aria-label="Email" />
      <button type="submit">Subscribe <i className="fa-solid fa-arrow-right arr" /></button>
    </form>
  );
}
