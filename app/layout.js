import { Sora, DM_Sans, Playfair_Display } from 'next/font/google';
import { site } from '@/lib/site';
import './globals.css';

const sora = Sora({ subsets: ['latin'], weight: ['300', '400', '600', '700', '800'], variable: '--font-sora' });
const dm = DM_Sans({ subsets: ['latin'], weight: ['400', '500', '700'], variable: '--font-dm' });
const playfair = Playfair_Display({ subsets: ['latin'], style: ['italic'], weight: ['400', '500'], variable: '--font-playfair' });

export const metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} | Weddings, Portraits & Events`, template: `%s | ${site.name}` },
  description: site.description,
  openGraph: { title: site.name, description: site.description, url: site.url, siteName: site.name, type: 'website' },
};

export const viewport = { themeColor: '#151515' };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${sora.variable} ${dm.variable} ${playfair.variable}`} suppressHydrationWarning>
      <head>
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css" />
      </head>
      <body className="dark">{children}</body>
    </html>
  );
}
