import { useEffect, useState, type CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ChevronLeft, ChevronRight, Coffee, Play, Sparkles, Star, Utensils, UserRound, X, Bed, UtensilsCrossed, Building2, Wifi } from 'lucide-react';
import { useLang } from '@/context/LangContext';
import { t, tr, rooms } from '@/data/content';
   
const photos = {
  heroMobile: '/assets/Images/welcome-Phone.webp',
  hero: '/assets/Images/welcome.webp',
  heroAlternate: '/assets/Images/NightView.webp',
  heroAlternateMobile: '/assets/Images/NightView.webp',
  heroThird: '/assets/Images/building.webp',
  heroThirdMobile: '/assets/Images/Buildingshot.webp',
  heroFourth: '/assets/Images/LemHotelVenue.webp',
  heroFourthMobile: '/assets/Images/LemHotelVenue.webp',
  heroFifth: '/assets/Images/fountain1.webp',
  heroFifthMobile: '/assets/Images/fountain1.webp',
  room: '/assets/Images/room1.webp', 
  roomTwo: '/assets/Images/room2.webp', 
  dining: '/assets/Images/menu/dorowat.webp', 
  pool: '/assets/Images/NightView.webp', 
  spa: '/assets/Images/Stage.webp', 
}; 

const culturalTours = [
  {
    image: '/assets/Images/tour/tour11.webp',
    title: 'The Hadiya "Yahudie" annual festival',
    description:
      'Dr. Abiy Ahmed, the Prime Minister of Ethiopia, attended the Hadiya "Yahudie" annual festival in Hossana City, showcasing the cultural richness and diversity of the region.',
  },
  {
    image: '/assets/Images/tour/tour2.webp',
    title: 'Cultural richness & diversity',
    description:
      'Experience the rich cultural traditions, heritage, and diversity of the Hadiya people.',
  },
  {
    image: '/assets/Images/tour/tour5.webp',
    title: 'Dr Abiy Ahmed at HOSSANA CITY',
    description:
      'Discover memorable moments and important cultural events taking place in Hossana City.',
  },
  { 
    image: '/assets/Images/tour/tour4.webp',
    title: 'The Hadiya "Yahudie" annual festival',
    description:
      'The Hadiya "Yahudie" annual festival is noted as a unique cultural feature, promoting unity, compassion, and forgiveness.',
  },
];


const heroImages = [
  { desktop: photos.heroAlternate, mobile: photos.heroAlternateMobile },
  { desktop: photos.hero, mobile: photos.heroMobile },
  { desktop: photos.heroThird, mobile: photos.heroThirdMobile },  
  { desktop: photos.room, mobile:photos.room },
  { desktop: photos.heroFourth, mobile: photos.heroFourthMobile },
  { desktop: photos.heroFifth, mobile: photos.heroFifthMobile },
]; 

const services = [
  {
    id: 'rooms',
    name: { en: 'Rooms', am: 'ክፍሎች', had: 'Rooms' },
    icon: Bed,
    image: '/assets/Images/room1.webp',
  },
  {
    id: 'restaurant',
    name: { en: 'Restaurant', am: 'ምግብ-ቤት', had: 'Restaurant' },
    icon: UtensilsCrossed,
    image: '/assets/Images/restaurant.webp',
  },
  {
    id: 'venue',
    name: { en: 'Venue', am: 'ቦታ', had: 'Venue' },
    icon: Building2,
    image: '/assets/Images/LemHotelVenue.webp',
  },
  {
    id: 'wifi',
    name: { en: 'Free-WiFi', am: 'ነጻ-ዋይፋይ', had: 'Free_WiFi' },
    icon: Wifi,
    image: '/assets/Images/Coridor.webp',
  },
];    

const guestReviews = [
  {
    name: 'Black&white Citizen',
    text: 'Friendly staff and nice rooms, will come again.',
    experience: 'Friendly service and comfortable accommodation.',
  },
  {
    name: 'Bisrat Abera',
    text: "I had fet'ira for breakfast. It was superb. I have known the Lema family for two decades. Very humble guys. Keep up the good work. I can't wait to see the new rooms.",
    experience: 'Breakfast, hospitality, and long-standing trust.',
  },
  {
    name: 'Angel of God Angel',
    text: 'Very nice and comfortable place. Food very nice, breakfast very nice.',
    experience: 'Food quality and a comfortable atmosphere.',
  },
  {
    name: 'Biruk Bekele',
    text: 'The rooms are clean and comfortable.',
    experience: 'Room comfort and cleanliness.',
  },
  {
    name: 'Uwe Anke',
    text: 'For Ethiopia, this is a good and reasonably priced mid-range hotel. The staff is very friendly. The food is tasty.',
    experience: 'Service, food, and value for money.',
  },
  {
    name: 'Kurabachew Abiyu',
    text: 'Lemma Hotel is the best place for those who want to have a lovely time.',
    experience: 'Overall stay and atmosphere.',
  },
  {
    name: 'Mitiku Eromo',
    text: 'Good location and service.',
    experience: 'Location and customer service.',
  },
];

const googleBusinessProfileUrl =
  'https://www.google.com/maps/place/Lema+International+Hotel/@7.5446884,37.850863,264m/data=!3m1!1e3!4m9!3m8!1s0x17b237240fe131e3:0x74ce14b211d7047b!5m2!4m1!1i2!8m2!3d7.5445237!4d37.8507923!16s%2Fg%2F11h3ftlssx?entry=ttu&g_ep=EgoyMDI2MTIwOC4wIKXMDSoASAFQAw%3D%3D';

function GoogleMark() {
  return (
    <svg className="google-mark" viewBox="0 0 48 48" aria-hidden="true">
      <path fill="#4285F4" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
      <path fill="#34A853" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.76 7.18l7.73 6C44.42 38.05 47 31.9 47 24.55z" />
      <path fill="#FBBC05" d="M10.53 28.59A14.4 14.4 0 0 1 9.75 24c0-1.59.27-3.13.75-4.59l-7.98-6.19A23.9 23.9 0 0 0 0 24c0 3.87.93 7.53 2.56 10.78l7.97-6.19z" />
      <path fill="#EA4335" d="M24 48c6.48 0 11.93-2.13 15.91-5.8l-7.73-6c-2.14 1.44-4.89 2.3-8.18 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.97 6.19C6.51 42.62 14.62 48 24 48z" />
    </svg>
  );
}
     
export default function Home({ onBook }: { onBook: () => void }) {
  const { lang } = useLang();
  const [heroIndex, setHeroIndex] = useState(0);
  const [isVideoOpen, setIsVideoOpen] = useState(false);
  const [activeService, setActiveService] = useState<string | null>(null);
  const [activeReviewIndex, setActiveReviewIndex] = useState(1);
    
  useEffect(() => {
    setHeroIndex(0);
  }, [lang]);   
  
 
  useEffect(() => {
    const cycle = window.setInterval(() => {
      setHeroIndex((current: number) => (current === 0 ? 1 : 0));
    }, 4200);

      
    return () => window.clearInterval(cycle);
  }, []);

  useEffect(() => {
    if (!isVideoOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsVideoOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isVideoOpen]);

  const heroLines = [
    tr(t.hero.title1, lang), 
    tr(t.hero.welcome, lang)
  ];

  const moveReview = (direction: -1 | 1) => {
    setActiveReviewIndex((current) =>
      (current + direction + guestReviews.length) % guestReviews.length
    );
  };

  return (
    <main>
      <section
        className="hero"
      >
        <div className="hero-image-layers" aria-hidden="true">
          {heroImages.map((image, index) => (
            <div
              className="hero-image-layer"
              key={image.desktop}
              style={{
                '--hero-image-desktop': `url(${activeService ? services.find(s => s.id === activeService)?.image : image.desktop})`,
                '--hero-image-mobile': `url(${activeService ? services.find(s => s.id === activeService)?.image : image.mobile})`,
                '--hero-image-delay': `${index * -6}s`,
              } as CSSProperties}
            />
          ))}
        </div>
        <div className="hero-overlay" />
        <div className="hero-content">
          <p className="eyebrow light">{tr(t.hero.eyebrow, lang)}</p>
          <h1 className="hero-title" aria-live="polite">
            <span className="hero-title-rotator">
              {heroLines.map((line, index) => (
                <span
                  key={`${line}-${lang}`}
                  className={
                    index === heroIndex
                      ? 'hero-title-layer active'
                      : 'hero-title-layer' 
                  }
                >
                  {line}

                  {index === 0 && (
                    <span className="hero-title-secondary">
                      <em>{tr(t.hero.title2, lang)}</em>
                    </span>
                  )}
                </span>
              ))}
            </span>
          </h1>
          <p className="hero-copy">{tr(t.hero.copy, lang)}</p>
          <div className="hero-actions">
            <button className="primary-button" onClick={onBook}>{tr(t.hero.cta1, lang)} <ArrowUpRight size={18} /></button>
            <button className="play-button" type="button" onClick={() => setIsVideoOpen(true)}><span><Play size={14} fill="currentColor" /></span> {tr(t.hero.cta2, lang)}</button>
          </div>
        </div>
      </section>

      <div className="home-content">
        <div className="services-circles">
        {services.map((service) => {
          const IconComponent = service.icon;
          return (
            <button
              key={service.id}
              className={`service-circle ${activeService === service.id ? 'active' : ''}`}
              onClick={() => setActiveService(activeService === service.id ? null : service.id)}
              type="button"
              aria-label={tr(service.name, lang)}
            >
              <div className="service-circle-image" style={{ backgroundImage: `url(${service.image})` }} />
              <div className="service-circle-icon">
                <IconComponent size={18} />
              </div>
              <div className="service-circle-content">
                <h4>{tr(service.name, lang)}</h4>
              </div>
            </button>


          );
        })}
      </div>

      <section className="booking-bar">
        <div className="booking-field"><span className="field-icon">📅</span><label>{tr(t.booking.checkin, lang)} <strong>21 Aug 2026</strong></label></div>
        <div className="booking-field"><span className="field-icon">📅</span><label>{tr(t.booking.checkout, lang)} <strong>24 Aug 2026</strong></label></div>
        <div className="booking-field"><span className="field-icon">👥</span><label>{tr(t.booking.guests, lang)} <strong>2 adults, 1 room</strong></label></div>
        <button onClick={onBook}>{tr(t.booking.check, lang)}</button>
      </section>

      <section className="feature-section section-pad" id="stay">
        <div className="section-heading">
          <div className="section-heading-main">
            <p className="eyebrow">{tr(t.sections.stayEyebrow, lang)}</p>
            <h2>{tr(t.sections.stayTitle1, lang)}<br /><em>{tr(t.sections.stayTitle2, lang)}</em></h2>
            <p className="section-lead">{tr(t.rooms.subtitle, lang)}</p>
          </div>
          <Link className="text-link" to="/rooms">{tr(t.sections.viewAll, lang)} <ArrowUpRight size={16} /></Link>
        </div>
        <div className="room-grid">
          <Link to={`/rooms/${rooms[0].id}`} className="room-card">
            <div className="room-card-media">
              <img src={photos.room} alt={tr(rooms[0].name, lang)} />
            </div>
            <div className="room-info">
              <div>
                <p className="eyebrow">01 / 03</p>
                <h3>{tr(rooms[0].name, lang)}</h3>
                <span>{rooms[0].bed} · {tr(rooms[0].view, lang)} · {rooms[0].size}</span>
              </div>
              <div className="price">{tr(t.rooms.from, lang)} <strong>ETB {rooms[0].price.toLocaleString()}</strong> <ArrowUpRight size={17} /></div>
            </div>
          </Link>
          <Link to={`/rooms/${rooms[1].id}`} className="room-card">
            <div className="room-card-media">
              <img src={photos.roomTwo} alt={tr(rooms[1].name, lang)} />
            </div>
            <div className="room-info">
              <div>
                <p className="eyebrow">02 / 03</p>
                <h3>{tr(rooms[1].name, lang)}</h3>
                <span>{rooms[1].bed} · {tr(rooms[1].view, lang)} · {rooms[1].size}</span>
              </div>
              <div className="price">{tr(t.rooms.from, lang)} <strong>ETB {rooms[1].price.toLocaleString()}</strong> <ArrowUpRight size={17} /></div>
            </div>
          </Link>
        </div>
      </section>

      <section className="experience-section section-pad">
        <div className="experience-grid">
          <div className="experience-image" style={{ backgroundImage: `url(${photos.pool})` }}>
            <div className="image-label">{tr(t.sections.expTitle1, lang)}<br /><span>{tr(t.sections.expTitle2, lang)}</span></div>
          </div>
          <div className="experience-copy">
            <p className="eyebrow">{tr(t.sections.expEyebrow, lang)}</p>
            <h2>{tr(t.sections.expTitle1, lang)}<br /><em>{tr(t.sections.expTitle2, lang)}</em></h2>
            <p>{tr(t.hero.copy, lang)}</p>
            <div className="amenity-list">
              <div><Coffee size={21} /><span>{tr(t.about.value1, lang)}<small>{tr(t.about.value1Desc, lang)}</small></span></div>
              <div><Utensils size={21} /><span>{tr(t.sections.diningTitle1, lang)}<small>{tr(t.sections.diningTitle2, lang)}</small></span></div>
              <div><Sparkles size={21} /><span>{tr(t.about.value3, lang)}<small>{tr(t.about.value3Desc, lang)}</small></span></div>
            </div>
            <Link className="text-link" to="/menu">{tr(t.sections.diningTitle1, lang)} <ArrowUpRight size={16} /></Link>
          </div>
        </div>
      </section>

      <section className="guest-reviews-section" aria-labelledby="guest-reviews-title">
        <div className="guest-reviews-inner">
          <div className="guest-reviews-heading">
            <div>
              <p className="eyebrow">Guest reviews</p>
              <h2 id="guest-reviews-title">What Our Guests Say</h2>
              <p className="guest-reviews-intro">
                Genuine experiences, warm hospitality, and memorable stays at Lema International Hotel.
              </p>
            </div>
            <div className="google-rating">
              <div className="google-rating-brand">
                <GoogleMark />
                <span>Google</span>
              </div>
              <p className="google-rating-score"><strong>4.2</strong> <span>/ 5.0</span></p>
              <div className="google-rating-stars" role="img" aria-label="4.2 out of 5 stars">
                {[0, 1, 2, 3].map((star) => (
                  <Star key={star} size={19} fill="currentColor" />
                ))}
                <span className="google-rating-partial-star">
                  <Star size={19} />
                  <span><Star size={19} fill="currentColor" /></span>
                </span>
              </div>
              <p className="google-review-count">53 Google Reviews</p>
              <a
                className="google-rating-link"
                href={googleBusinessProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Read All Google Reviews <ArrowUpRight size={15} />
              </a>
            </div>
          </div>

          <div className="guest-reviews-carousel" role="region" aria-roledescription="carousel" aria-label="Guest reviews">
            <div className="guest-review-stage" aria-live="polite">
              {[-1, 0, 1].map((offset) => {
                const reviewIndex =
                  (activeReviewIndex + offset + guestReviews.length) % guestReviews.length;
                const review = guestReviews[reviewIndex];
                const isActive = offset === 0;

                return (
                  <article
                    className={`guest-review-card ${isActive ? 'is-active' : 'is-neighbor'}`}
                    key={offset}
                    role="group"
                    aria-roledescription="slide"
                    aria-label={`Review ${reviewIndex + 1} of ${guestReviews.length} by ${review.name}`}
                    aria-hidden={!isActive}
                  >
                    <div className="guest-review-author">
                      <span className="guest-review-avatar" aria-hidden="true">
                        <UserRound size={19} />
                      </span>
                      <strong>{review.name}</strong>
                    </div>
                    <div className="guest-review-stars" role="img" aria-label="5 out of 5 stars">
                      {Array.from({ length: 5 }, (_, index) => (
                        <Star key={index} size={15} fill="currentColor" />
                      ))}
                    </div>
                    <blockquote>{review.text}</blockquote>
                    <p className="guest-review-experience">
                      <span>Guest experience</span>
                      {review.experience}
                    </p>
                    <div className="guest-review-footer">
                      <span className="guest-review-source"><GoogleMark />Google review</span>
                    </div>
                  </article>
                );
              })}
            </div>
            <div className="guest-reviews-carousel-controls">
              <button
                className="guest-carousel-arrow"
                type="button"
                onClick={() => moveReview(-1)}
                aria-label="Previous review"
              >
                <ChevronLeft size={19} />
              </button>
              <div className="guest-review-pagination" aria-label="Choose a review">
                {guestReviews.map((review, index) => (
                  <button
                    className={index === activeReviewIndex ? 'is-active' : ''}
                    key={review.name}
                    type="button"
                    onClick={() => setActiveReviewIndex(index)}
                    aria-label={`Show review ${index + 1} of ${guestReviews.length}: ${review.name}`}
                    aria-current={index === activeReviewIndex ? 'true' : undefined}
                  />
                ))}
              </div>
              <button
                className="guest-carousel-arrow"
                type="button"
                onClick={() => moveReview(1)}
                aria-label="Next review"
              >
                <ChevronRight size={19} />
              </button>
            </div>
          </div>

          <div className="guest-reviews-actions">
            <a
              className="guest-reviews-google-cta"
              href={googleBusinessProfileUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <GoogleMark />
              Read All Reviews on Google
              <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      </section>

      <section className="dining-section section-pad">
        <div className="dining-inner">
          <div className="dining-copy">
            <p className="eyebrow">{tr(t.sections.diningEyebrow, lang)}</p>
            <h2>{tr(t.sections.diningTitle1, lang)}<br /><em>{tr(t.sections.diningTitle2, lang)}</em></h2>
            <p>{tr(t.menu.subtitle, lang)}</p>
            <Link className="text-link" to="/menu">{tr(t.nav.menu, lang)} <ArrowUpRight size={16} /></Link>
          </div>
          <div className="dining-image" style={{ backgroundImage: `url(${photos.dining})` }}>
            <span>{tr(t.menu.breakfast, lang)} · {tr(t.menu.lunch, lang)} · {tr(t.menu.dinner, lang)}</span>
          </div>
        </div>
      </section>

      {/* CULTURAL TOUR SECTION */}
      <section className="cultural-section section-pad">
        <div className="cultural-grid">
          {culturalTours.map((tour) => (
            <article className="cultural-card" key={tour.image}>
              <img
                src={tour.image}
                alt={tour.title}
                className="cultural-card-image"
              />

              <div className="cultural-card-overlay" />

              <div className="cultural-card-content">
                <p className="cultural-card-text">
                  {tour.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>


      <section className="gallery-section section-pad">
        <div className="section-inner">
          <div className="section-heading">
            <div>
              <p className="eyebrow">{tr(t.sections.galleryEyebrow, lang)}</p>
              <h2>{tr(t.sections.galleryTitle1, lang)}<br /><em>{tr(t.sections.galleryTitle2, lang)}</em></h2>
            </div>
            <Link className="text-link" to="/gallery">{tr(t.nav.gallery, lang)} <ArrowUpRight size={16} /></Link>
          </div>
          <div className="gallery-grid">
            <img className="gallery-large" src={photos.spa} alt="Spa" />
            <img src={photos.pool} alt="Pool" />
            <img src={rooms[1].image} alt="Room" />
          </div>
        </div>
      </section>

      {isVideoOpen && (
        <div className="modal-backdrop" onClick={() => setIsVideoOpen(false)}>
          <div className="video-modal" onClick={(event) => event.stopPropagation()} role="dialog" aria-modal="true" aria-label="Hotel video player">
            <button className="close-modal video-modal-close" type="button" onClick={() => setIsVideoOpen(false)} aria-label="Close video">
              <X size={20} />
            </button>
            <p className="eyebrow">Featured video</p>
            <h2>Experience Lem Hotel</h2>
            <div className="video-modal-frame">
              <iframe
                src="https://www.youtube.com/embed/y--2fNZ0sV8?autoplay=1&rel=0&modestbranding=1"
                title="Lem Hotel video"
                allow="autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture;"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      )}
      </div>
    </main>
  );
}
