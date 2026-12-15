'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { getBrowserClient } from '@/lib/supabase/client';
import Logo from '@/components/Logo';

export default function AdminLogin({ notAdminEmail = null }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function onSubmit(e) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const sb = getBrowserClient();
      const { error: err } = await sb.auth.signInWithPassword({ email, password });
      if (err) throw err;
      router.refresh();
    } catch (err) {
      setError(err.message || 'Sign in failed');
    } finally {
      setLoading(false);
    }
  }

  async function signOut() {
    const sb = getBrowserClient();
    await sb.auth.signOut();
    router.refresh();
  }

  if (notAdminEmail) {
    return (
      <div className="login">
        <div className="panel" style={{ maxWidth: 420, textAlign: 'center' }}>
          <Logo />
          <h1 style={{ marginTop: 18 }}>Access Denied</h1>
          <p className="a-note" style={{ color: '#ccc', marginBottom: 20 }}>
            <b>{notAdminEmail}</b> is not listed in the <code>admin_users</code> table in Supabase.
          </p>
          <div className="a-row" style={{ justifyContent: 'center' }}>
            <button className="a-btn" onClick={signOut}>Sign Out</button>
            <Link href="/" className="a-btn a-btn--ghost">Back to Site</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="login">
      <form onSubmit={onSubmit}>
        <Logo />
        <h1>Studio Admin Login</h1>
        {error && <div className="a-msg err" style={{ margin: 0 }}>{error}</div>}
        <input
          className="a-input"
          type="email"
          placeholder="Admin Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          className="a-input"
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button className="a-btn" type="submit" disabled={loading} style={{ justifyContent: 'center' }}>
          {loading ? 'Signing in...' : 'Sign In'}
        </button>
        <Link href="/" className="a-note" style={{ textAlign: 'center' }}>← Back to Website</Link>
      </form>
    </div>
  );
}
