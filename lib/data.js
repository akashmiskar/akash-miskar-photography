import { createPublicClient, isSupabaseConfigured } from './supabase/server';
import { getSanityClient, isSanityConfigured } from '@/sanity/lib/client';

// ------------------------------------------------------------
// Local studio portfolio (shown until Supabase is connected)
// ------------------------------------------------------------
const demoCategories = [
  { id: 'c1', name: 'Wedding', slug: 'wedding', sort_order: 1, cover_url: '/photos/photo-56.jpg' },
  { id: 'c2', name: 'Pre-Wedding', slug: 'pre-wedding', sort_order: 2, cover_url: '/photos/photo-52.jpg' },
  { id: 'c3', name: 'Candid & Newborn', slug: 'candid-newborn', sort_order: 3, cover_url: '/photos/photo-62.jpg' },
  { id: 'c4', name: 'Cinematography', slug: 'cinematography', sort_order: 4, cover_url: '/photos/photo-60.jpg' },
  { id: 'c5', name: 'Maternity', slug: 'maternity', sort_order: 5, cover_url: '/photos/photo-46.jpg' },
  { id: 'c6', name: 'Videography', slug: 'videography', sort_order: 6, cover_url: '/photos/photo-59.jpg' },
];

// [photoNumber, categoryId, title, featuredOnHome]
const rawPhotos = [
  // Featured mix for homepage bento (first 12)
  ['56', 'c1', 'Golden Aura Couple', true],
  ['46', 'c1', 'Bridal Veil Grace', true],
  ['58', 'c3', 'Timeless Silhouette', true],
  ['52', 'c2', 'Sunset Romance', true],
  ['60', 'c4', 'Starry Night Frame', true],
  ['62', 'c3', 'Studio Spotlight Bride', true],
  ['49', 'c2', 'Heritage Temple Love', true],
  ['43', 'c3', 'Haldi Glow Candid', true],
  ['59', 'c1', 'Festive Haldi Colors', true],
  ['13', 'c2', 'Riverside Escape', true],
  ['22', 'c1', 'Henna & Promises', true],
  ['61', 'c1', 'Traditional Maharashtrian Bride', true],
  // Remaining Wedding photos
  ['19', 'c1', 'Mehendi Rings', false],
  ['20', 'c1', 'Floral Wedding Vows', false],
  ['21', 'c1', 'Holding Hands Forever', false],
  ['23', 'c1', 'Marathi Wedding Portrait', false],
  ['25', 'c1', 'Joyful Couple Moment', false],
  ['28', 'c1', 'Ring Exchange', false],
  ['29', 'c1', 'Sacred Moments', false],
  ['30', 'c1', 'Forever Bound', false],
  ['33', 'c1', 'Traditional Ceremony', false],
  ['44', 'c1', 'Haldi Ceremony Smile', false],
  ['47', 'c1', 'Wedding Celebration', false],
  // Remaining Pre-Wedding photos
  ['01', 'c2', 'Warm Embrace', false],
  ['02', 'c2', 'Outdoor Adventure', false],
  ['03', 'c2', 'Back to Back', false],
  ['04', 'c2', 'Monochrome Walk', false],
  ['05', 'c2', 'Open Road Together', false],
  ['06', 'c2', 'Road Trip Story', false],
  ['07', 'c2', 'Evening Elegance', false],
  ['08', 'c2', 'Heritage Steps', false],
  ['09', 'c4', 'Bokeh Night Lights', false],
  ['10', 'c2', 'Traditional Pre-Wedding', false],
  ['11', 'c2', 'Stone Archway', false],
  ['12', 'c2', 'Architectural Monochrome', false],
  ['14', 'c2', 'By The Water', false],
  ['15', 'c2', 'Temple Courtyard', false],
  ['16', 'c2', 'Saree Twirl', false],
  ['17', 'c2', 'Windmill Horizon', false],
  ['18', 'c2', 'Blue Sky Drive', false],
  ['26', 'c2', 'Garden Engagement', false],
  ['27', 'c2', 'Golden Park Stroll', false],
  ['31', 'c2', 'Quiet Affection', false],
  ['32', 'c2', 'Forehead Kiss', false],
  ['34', 'c2', 'Lakeside Elegance', false],
  ['35', 'c2', 'Nature Walk', false],
  ['36', 'c2', 'Candid Laughs', false],
  ['37', 'c2', 'Coastal Breeze', false],
  ['38', 'c2', 'By The Shore', false],
  ['39', 'c2', 'Sunset Lookback', false],
  ['40', 'c2', 'Emerald Evening', false],
  ['41', 'c2', 'Forest Path', false],
  ['42', 'c2', 'Ancient Temple Charm', false],
  ['45', 'c2', 'Under The Sky', false],
  ['48', 'c2', 'Classic Steps', false],
  ['50', 'c2', 'Temple Architecture', false],
  ['51', 'c2', 'Red Saree Drama', false],
  ['53', 'c2', 'Black & White Love', false],
  ['54', 'c2', 'Palm Silhouette', false],
  // Remaining Candid & Portraits
  ['24', 'c3', 'Bridal Candid', false],
  ['55', 'c3', 'Shadow Profile', false],
  ['57', 'c3', 'Soft Backlight Portrait', false],
];

const demoPhotos = rawPhotos.map(([num, cat, title, featured], i) => ({
  id: 'p' + num,
  category_id: cat,
  title,
  url: `/photos/photo-${num}.jpg`,
  featured,
  sort_order: i,
}));

const withCategory = (photos, categories) =>
  photos.map((p) => ({ ...p, category: categories.find((c) => c.id === p.category_id) || null }));

export async function getCategories() {
  if (isSanityConfigured()) {
    try {
      const data = await getSanityClient().fetch(
        `*[_type == "category"] | order(sortOrder asc, name asc) {
          "id": _id,
          name,
          "slug": slug.current,
          "sort_order": coalesce(sortOrder, 0),
          "cover_url": cover.asset->url
        }`,
        {},
        { next: { revalidate: 60 } }
      );
      if (data?.length) return data;
    } catch (err) {
      console.error('Sanity getCategories error:', err.message);
    }
  }
  if (!isSupabaseConfigured()) return demoCategories;
  const { data, error } = await createPublicClient()
    .from('categories')
    .select('*')
    .order('sort_order')
    .order('name');
  if (error) {
    console.error('getCategories', error.message);
    return [];
  }
  return data;
}

/** All photos (optionally only featured, or only one category). */
export async function getPhotos({ featuredOnly = false, categoryId = null, limit = null } = {}) {
  const categories = await getCategories();
  if (isSanityConfigured()) {
    try {
      const filters = ['_type == "photo"', 'defined(image.asset)'];
      if (featuredOnly) filters.push('featured == true');
      if (categoryId) filters.push('category._ref == $categoryId');
      const slice = limit ? `[0...${Number(limit)}]` : '';
      const data = await getSanityClient().fetch(
        `*[${filters.join(' && ')}] | order(sortOrder asc, _createdAt desc)${slice} {
          "id": _id,
          "category_id": category._ref,
          title,
          "url": image.asset->url,
          "width": image.asset->metadata.dimensions.width,
          "height": image.asset->metadata.dimensions.height,
          "featured": coalesce(featured, false),
          "sort_order": coalesce(sortOrder, 0)
        }`,
        categoryId ? { categoryId } : {},
        { next: { revalidate: 60 } }
      );
      if (data?.length || featuredOnly || categoryId) {
        return withCategory(data || [], categories);
      }
    } catch (err) {
      console.error('Sanity getPhotos error:', err.message);
    }
  }
  if (!isSupabaseConfigured()) {
    let list = demoPhotos;
    if (featuredOnly) list = list.filter((p) => p.featured);
    if (categoryId) list = list.filter((p) => p.category_id === categoryId);
    if (limit) list = list.slice(0, limit);
    return withCategory(list, categories);
  }
  let q = createPublicClient()
    .from('photos')
    .select('*')
    .order('sort_order')
    .order('created_at', { ascending: false });
  if (featuredOnly) q = q.eq('featured', true);
  if (categoryId) q = q.eq('category_id', categoryId);
  if (limit) q = q.limit(limit);
  const { data, error } = await q;
  if (error) {
    console.error('getPhotos', error.message);
    return [];
  }
  return withCategory(data, categories);
}

/** Homepage photos: featured ones, falling back to the latest uploads. */
export async function getHomePhotos() {
  const featured = await getPhotos({ featuredOnly: true, limit: 24 });
  if (featured.length) return featured;
  return getPhotos({ limit: 12 });
}

export async function getCategoryBySlug(slug) {
  const cats = await getCategories();
  return cats.find((c) => c.slug === slug) || null;
}
