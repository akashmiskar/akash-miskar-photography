// ============================================================
//  BUSINESS DETAILS – Akash Miskar Photography
// ============================================================
export const site = {
  name: 'Akash Miskar Photography',
  shortName: 'Akash Miskar',
  tagline: 'Capturing all of your beautiful memories',
  description:
    'Akash Miskar Photography in Pune — Wedding, Pre-Wedding, Maternity, Candid & Newborn Portraits, Cinematography and Videography.',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3005',

  phone: '+91 99217 99008',
  phoneLink: '+919921799008',
  whatsapp: '919921799008',
  email: 'miskarakash@gmail.com',
  address: 'Pune, Maharashtra, India',
  city: 'Pune',
  mapLink: 'https://maps.google.com/?q=Pune,Maharashtra,India',

  social: {
    instagram: 'https://www.instagram.com/akash_miskar_photography?dmpr=MTc5a3RmaWUzYXpuMg==',
    youtube: 'https://youtube.com/@akashmiskarphotography2710?si=fS9hLx3uy-8W43HP',
  },

  stats: {
    clients: 5000,
    years: 10,
    weddings: 800,
    portraits: 1200,
    events: 350,
  },
};

export const services = [
  { icon: 'fa-ring', title: 'Wedding Photography', text: 'Candid and traditional coverage of your big day, telling your story frame by frame.' },
  { icon: 'fa-heart', title: 'Pre-Wedding Shoots', text: 'Cinematic couple shoots at scenic locations that reflect your unique chemistry.' },
  { icon: 'fa-baby-carriage', title: 'Maternity Photography', text: 'Graceful, warm maternity sessions celebrating the beauty of motherhood.' },
  { icon: 'fa-film', title: 'Cinematography', text: 'Story-driven wedding films with cinematic grading, drone shots and soulful music.' },
  { icon: 'fa-camera-retro', title: 'Candid & Newborn Portraits', text: 'Natural expressions and delicate newborn portraits preserved forever.' },
  { icon: 'fa-video', title: 'Videography', text: 'Full-length high-definition event coverage so you never miss a single moment.' },
];

export const testimonials = [
  {
    text: 'We booked Akash Miskar Photography for our wedding & candid portraits. So patient, creative and warm — every single photograph is a treasure for our family!',
    name: 'Vishal & Shraddha',
    meta: 'Wedding & Candid, Pune',
    avatar: '/photos/photo-23.jpg',
  },
  {
    text: "Our pre-wedding shoot was so much fun! Akash knows exactly how to make you comfortable in front of the camera. The final pictures look straight out of a movie.",
    name: 'Mahesh & Supriya',
    meta: 'Pre-Wedding, Pune',
    avatar: '/photos/review-mahesh-supriya.jpg',
  },
];

export const posts = [
  { date: '12 Dec 2026', title: '10 Tips to Look Your Best in Wedding & Haldi Photos', img: '/photos/photo-44.jpg' },
  { date: '28 Nov 2026', title: 'Top Pre-Wedding Shoot Locations Around Pune', img: '/photos/photo-13.jpg' },
  { date: '05 Nov 2026', title: 'Capturing Heritage & Traditional Maharashtrian Weddings', img: '/photos/photo-49.jpg' },
];

export const heroSlides = [
  { label: 'Wedding Stories · Pune', title: 'Akash', em: 'Miskar', img: '/photos/photo-56.jpg' },
  { label: 'Pre-Wedding', title: 'Moments of', em: 'Love', img: '/photos/photo-52.jpg' },
  { label: 'Bridal & Candid', title: 'Timeless', em: 'Portraits', img: '/photos/photo-46.jpg' },
  { label: 'Cinematography', title: 'Every', em: 'Celebration', img: '/photos/photo-60.jpg' },
];
