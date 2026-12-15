import Image from 'next/image';
import Link from 'next/link';
import { getCategories, getHomePhotos } from '@/lib/data';
import { heroSlides, posts, services, site, testimonials } from '@/lib/site';
import HeroSlider from '@/components/HeroSlider';
import ServicesCarousel from '@/components/ServicesCarousel';
import PortfolioGrid from '@/components/PortfolioGrid';
import Counter from '@/components/Counter';
import Testimonials from '@/components/Testimonials';
import ContactForm from '@/components/ContactForm';

export const revalidate = 60;

export default async function HomePage() {
  const [categories, photos] = await Promise.all([getCategories(), getHomePhotos()]);

  const instaPhotos = photos.length >= 5
    ? photos.slice(0, 5).map((p) => p.url)
    : ['/photos/photo-56.jpg', '/photos/photo-52.jpg', '/photos/photo-46.jpg', '/photos/photo-60.jpg', '/photos/photo-44.jpg'];

  return (
    <>
      <HeroSlider slides={heroSlides} />
      <ServicesCarousel services={services} />

      {/* About Intro */}
      <section className="intro">
        <div className="container intro__inner">
          <div className="reveal">
            <span className="eyebrow"><b>02 //</b> About Studio</span>
            <h2 className="title">{site.shortName} captures <em>all of your</em> beautiful memories</h2>
          </div>
          <a href="#contact" className="btn btn--bracket reveal">
            Book Us Now <i className="fa-solid fa-arrow-right arr" />
          </a>
        </div>
      </section>

      {/* About */}
      <section className="about" id="about">
        <div className="container about__grid">
          <div className="about__media reveal">
            <div className="about__stack">
              <Image
                src="/photos/photo-62.jpg"
                alt={`${site.shortName} studio`}
                width={1100}
                height={825}
                sizes="(max-width: 991px) 100vw, 50vw"
              />
            </div>
            <Link href="/gallery" className="circle-btn">
              Explore Us <i className="fa-solid fa-arrow-right arr" />
            </Link>
          </div>
          <div className="about__text reveal">
            <h5 className="line-title">About {site.shortName}</h5>
            <p className="lead">
              We are a passionate photography studio dedicated to turning fleeting moments into timeless art — from grand weddings to intimate portraits.
            </p>
            <p>
              Led by {site.shortName}, our team blends creative storytelling with technical excellence. Every shoot is planned around you: your style, your story and your memories. With professional equipment, thoughtful editing and a friendly approach, we make sure you love every single frame.
            </p>
            <ul className="checks">
              <li><i className="fa-solid fa-check" /> Candid &amp; cinematic style</li>
              <li><i className="fa-solid fa-check" /> High-resolution edited photos</li>
              <li><i className="fa-solid fa-check" /> Premium albums &amp; prints</li>
              <li><i className="fa-solid fa-check" /> On-time delivery</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Portfolio */}
      <section className="portfolio" id="portfolio">
        <div className="container">
          <div className="section-head center reveal">
            <span className="eyebrow"><b>04 //</b> Our Portfolio</span>
            <h2 className="title title--xl">Moments we captured <em>with love</em> &amp; passion</h2>
          </div>
          <PortfolioGrid photos={photos} categories={categories} />
        </div>
      </section>

      {/* Stats */}
      <section className="stats">
        <div className="container stats__grid">
          <div className="stats__left reveal">
            <h2 className="stats__big">
              <Counter to={site.stats.clients} />+ Happy<br />
              <span className="outline">Clients</span>
            </h2>
            <p>Every couple, family and brand we work with becomes part of our story. Your trust drives our creativity.</p>
            <div className="badge-stat">
              <span className="badge-stat__circle"><Counter to={site.stats.years} />+</span>
              <span>Years<br />Experience</span>
            </div>
          </div>
          <div className="stats__center">
            <Image
              src="/photos/photo-58.jpg"
              alt="Akash Miskar Photography portrait"
              width={900}
              height={1200}
              sizes="(max-width: 991px) 0px, 33vw"
            />
          </div>
          <div className="stats__right reveal">
            <div className="stat-row"><strong><Counter to={site.stats.weddings} />+</strong><span>Weddings<br />Covered</span></div>
            <div className="stat-row"><strong><Counter to={site.stats.portraits} />+</strong><span>Portrait<br />Sessions</span></div>
            <div className="stat-row"><strong><Counter to={site.stats.events} />+</strong><span>Events<br />Captured</span></div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <Testimonials items={testimonials} />

      {/* Blog */}
      <section className="blog" id="blog">
        <div className="container">
          <div className="blog__head reveal">
            <div>
              <span className="eyebrow"><b>05 //</b> Latest News</span>
              <h2 className="title">Our <em>Photography</em> Journal</h2>
            </div>
            <p><strong>Tips, stories and behind-the-scenes</strong> from our recent shoots across weddings, portraits and events.</p>
          </div>
          <div className="blog__grid">
            {posts.map((post) => (
              <article className="post reveal" key={post.title}>
                <div className="post__img">
                  <Image src={post.img} alt={post.title} width={800} height={600} sizes="(max-width: 640px) 100vw, 33vw" />
                </div>
                <span className="pill">{post.date}</span>
                <h6><a href="#contact">{post.title}</a></h6>
                <span className="post__by">By {site.shortName}</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="contact" id="contact">
        <div className="container">
          <div className="contact__card reveal">
            <h2 className="title title--xl center">Get In <em>Touch</em></h2>
            <p className="center muted">Tell us about your event or shoot — we&apos;ll get back to you within 24 hours.</p>
            <ContactForm services={services} />
          </div>
        </div>
      </section>

      {/* Info bar */}
      <section className="info">
        <div className="container info__grid">
          <div className="info__item reveal">
            <span className="info__icon"><i className="fa-brands fa-whatsapp" /></span>
            <div>
              <h5>WhatsApp Us</h5>
              <p>{site.phone}</p>
              <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener">Chat Now</a>
            </div>
          </div>
          <div className="info__item reveal">
            <span className="info__icon"><i className="fa-solid fa-phone" /></span>
            <div>
              <h5>Book Us</h5>
              <p>{site.email}</p>
              <a href={`tel:${site.phoneLink}`}>Call Now</a>
            </div>
          </div>
          <div className="info__item reveal">
            <span className="info__icon"><i className="fa-solid fa-location-dot" /></span>
            <div>
              <h5>Studio Address</h5>
              <p>{site.address}</p>
              <a href={site.mapLink} target="_blank" rel="noopener">View Map</a>
            </div>
          </div>
        </div>
      </section>

      {/* Instagram strip */}
      <section className="insta">
        {instaPhotos.map((src, i) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={i} src={src} alt="" loading="lazy" />
        ))}
        <a href={site.social.instagram} target="_blank" rel="noopener" className="insta__btn">
          <i className="fa-brands fa-instagram" /> Follow Us On Instagram
        </a>
      </section>
    </>
  );
}
