import Image from 'next/image';
import Link from 'next/link';
import { getCategories, getPhotos } from '@/lib/data';
import MasonryGallery from '@/components/MasonryGallery';

export const revalidate = 60;
export const metadata = { title: 'Gallery' };

export default async function GalleryPage({ searchParams }) {
  const params = await searchParams;
  const query = (params?.q || '').trim().toLowerCase();
  const [categories, allPhotos] = await Promise.all([getCategories(), getPhotos()]);

  const filtered = query
    ? allPhotos.filter(
        (p) =>
          (p.title || '').toLowerCase().includes(query) ||
          (p.category?.name || '').toLowerCase().includes(query)
      )
    : allPhotos;

  const cards = categories.map((cat) => {
    const items = allPhotos.filter((p) => p.category_id === cat.id);
    return { ...cat, count: items.length, cover: cat.cover_url || items[0]?.url || null };
  });

  return (
    <>
      <section className="page-hero" style={{ '--img': "url('/photos/photo-56.jpg')" }}>
        <div className="container">
          <h1>Our <em>Gallery</em></h1>
          <p className="crumbs">
            <Link href="/">Home</Link>
            <span>//</span>
            Gallery
          </p>
        </div>
      </section>

      <section className="section-pad">
        <div className="container">
          {!query && cards.length > 0 && (
            <>
              <div className="section-head center">
                <span className="eyebrow"><b>01 //</b> Browse By Category</span>
                <h2 className="title">Explore our <em>collections</em></h2>
              </div>
              <div className="cat-grid">
                {cards.map((c) => (
                  <Link href={`/gallery/${c.slug}`} className="cat-card" key={c.id}>
                    {c.cover && <Image src={c.cover} alt={c.name} fill sizes="(max-width: 640px) 100vw, (max-width: 991px) 50vw, 33vw" />}
                    <div className="cat-card__info">
                      <div>
                        <h3>{c.name}</h3>
                        <span>{c.count} {c.count === 1 ? 'Photo' : 'Photos'}</span>
                      </div>
                      <i className="fa-solid fa-arrow-right" />
                    </div>
                  </Link>
                ))}
              </div>
            </>
          )}

          <div className="section-head center">
            <span className="eyebrow"><b>{query ? 'SEARCH' : '02 //'}</b> {query ? `Results for "${params.q}"` : 'All Photos'}</span>
            <h2 className="title">{query ? `${filtered.length} matching photos` : <>Latest <em>uploads</em></>}</h2>
          </div>

          <div className="filters">
            <Link href="/gallery" className={!query ? 'on' : ''}>All</Link>
            {categories.map((c) => (
              <Link key={c.id} href={`/gallery/${c.slug}`}>{c.name}</Link>
            ))}
          </div>

          <MasonryGallery photos={filtered} />
        </div>
      </section>
    </>
  );
}
