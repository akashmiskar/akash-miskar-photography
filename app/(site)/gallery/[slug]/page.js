import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getCategories, getCategoryBySlug, getPhotos } from '@/lib/data';
import MasonryGallery from '@/components/MasonryGallery';

export const revalidate = 60;

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const category = await getCategoryBySlug(slug);
  if (!category) return { title: 'Category Not Found' };
  return { title: `${category.name} Photography` };
}

export default async function CategoryGalleryPage({ params }) {
  const { slug } = await params;
  const [categories, category] = await Promise.all([getCategories(), getCategoryBySlug(slug)]);
  if (!category) notFound();

  const photos = await getPhotos({ categoryId: category.id });
  const heroImg = category.cover_url || photos[0]?.url || '/photos/photo-56.jpg';

  return (
    <>
      <section className="page-hero" style={{ '--img': `url('${heroImg}')` }}>
        <div className="container">
          <h1>{category.name} <em>Gallery</em></h1>
          <p className="crumbs">
            <Link href="/">Home</Link>
            <span>//</span>
            <Link href="/gallery">Gallery</Link>
            <span>//</span>
            {category.name}
          </p>
        </div>
      </section>

      <section className="section-pad">
        <div className="container">
          <div className="filters">
            <Link href="/gallery">All</Link>
            {categories.map((c) => (
              <Link key={c.id} href={`/gallery/${c.slug}`} className={c.id === category.id ? 'on' : ''}>
                {c.name}
              </Link>
            ))}
          </div>
          <MasonryGallery photos={photos} />
        </div>
      </section>
    </>
  );
}
