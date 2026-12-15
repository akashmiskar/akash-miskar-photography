'use client';
import { NextStudio } from 'next-sanity/studio';
import Link from 'next/link';
import config from '@/sanity.config';

export default function StudioPage() {
  if (!process.env.NEXT_PUBLIC_SANITY_PROJECT_ID) {
    return (
      <div className="login">
        <div className="panel" style={{ maxWidth: 560 }}>
          <h1>Connect Sanity CMS (Free, Never Pauses)</h1>
          <p className="a-note" style={{ fontSize: 15, lineHeight: 1.7, color: '#ccc' }}>
            Follow these 3 quick steps to enable your dynamic photo &amp; category dashboard:
          </p>
          <ol style={{ margin: '16px 0 20px 20px', lineHeight: 1.9, color: '#bbb', fontSize: 14 }}>
            <li>Sign up free at <b>sanity.io</b> and create a new project (e.g. <i>Akash Miskar Photography</i>).</li>
            <li>In Sanity Manage → <b>API → CORS Origins</b>, add your live website URL (e.g. <code>https://akash-miskar-photography.vercel.app</code>) and check <b>Allow credentials</b>.</li>
            <li>Copy your <b>Project ID</b> into <b>Vercel → Settings → Environment Variables</b> as <code>NEXT_PUBLIC_SANITY_PROJECT_ID</code> (and <code>NEXT_PUBLIC_SANITY_DATASET=production</code>), then redeploy.</li>
          </ol>
          <Link href="/" className="a-btn">← Back to Website</Link>
        </div>
      </div>
    );
  }

  return <NextStudio config={config} />;
}
