import Link from 'next/link';

export default function Logo({ sub = false }) {
  return (
    <Link href="/" className="logo" aria-label="Akash Miskar Photography – Home">
      <span className="logo__mark">
        AKASH<i className="fa-solid fa-circle-dot" />MISKAR
      </span>
      {sub && <span className="logo__sub">Photography</span>}
    </Link>
  );
}
