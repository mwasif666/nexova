import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FaArrowRight,
  FaArrowLeft,
  FaBehance,
  FaBullhorn,
  FaBullseye,
  FaChartLine,
  FaCheck,
  FaClock,
  FaDesktop,
  FaDribbble,
  FaGem,
  FaIdBadge,
  FaMobileAlt,
  FaPaintBrush,
  FaPalette,
  FaPlay,
  FaRocket,
  FaSearch,
  FaShareAlt,
  FaShieldAlt,
  FaShoppingCart,
  FaStar,
  FaTrophy,
  FaUserTie,
} from 'react-icons/fa';
import {
  SiCanva,
  SiFigma,
  SiFramer,
  SiReact,
  SiShopify,
  SiWebflow,
  SiWordpress,
} from 'react-icons/si';
import styles from './Home.module.css';

const clientAvatars = [
  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&q=80',
  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&q=80',
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80',
];

const partnerLogos = [
  { name: 'Figma', icon: SiFigma },
  { name: 'Webflow', icon: SiWebflow },
  { name: 'WordPress', icon: SiWordpress },
  { name: 'Shopify', icon: SiShopify },
  { name: 'React', icon: SiReact },
  { name: 'Design', icon: FaPalette },
  { name: 'Canva', icon: SiCanva },
  { name: 'Framer', icon: SiFramer },
  { name: 'Dribbble', icon: FaDribbble },
  { name: 'Behance', icon: FaBehance },
];

const marqueeLogos = [...partnerLogos, ...partnerLogos];

const portfolioCategories = ['Logo', 'Web Design', 'E-Commerce', 'Mobile Apps', 'Branding Design'];

const portfolioItems = [
  {
    title: 'Aurora Mark System',
    category: 'Logo',
    image:
      'https://images.unsplash.com/photo-1611224923853-80b023f02d71?auto=format&fit=crop&w=900&q=85',
  },
  {
    title: 'Vertex Badge Identity',
    category: 'Logo',
    image:
      'https://images.unsplash.com/photo-1618005198919-d3d4b5a92ead?auto=format&fit=crop&w=900&q=85',
  },
  {
    title: 'Nova Shield Concept',
    category: 'Logo',
    image:
      'https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=900&q=85',
  },
  {
    title: 'Boldline Emblem',
    category: 'Logo',
    image:
      'https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?auto=format&fit=crop&w=900&q=85',
  },
  {
    title: 'Agency Landing Page',
    category: 'Web Design',
    image:
      'https://images.unsplash.com/photo-1545235617-9465d2a55698?auto=format&fit=crop&w=900&q=85',
  },
  {
    title: 'SaaS Dashboard Suite',
    category: 'Web Design',
    image:
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=85',
  },
  {
    title: 'Creative Studio Website',
    category: 'Web Design',
    image:
      'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=85',
  },
  {
    title: 'Conversion Landing UI',
    category: 'Web Design',
    image:
      'https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=900&q=85',
  },
  {
    title: 'Shop Growth UI',
    category: 'E-Commerce',
    image:
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=85',
  },
  {
    title: 'Fashion Storefront',
    category: 'E-Commerce',
    image:
      'https://images.unsplash.com/photo-1472851294608-062f824d29cc?auto=format&fit=crop&w=900&q=85',
  },
  {
    title: 'Product Detail System',
    category: 'E-Commerce',
    image:
      'https://images.unsplash.com/photo-1522204523234-8729aa6e3d5f?auto=format&fit=crop&w=900&q=85',
  },
  {
    title: 'Checkout Experience',
    category: 'E-Commerce',
    image:
      'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=900&q=85',
  },
  {
    title: 'Fintech Mobile Flow',
    category: 'Mobile Apps',
    image:
      'https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&w=900&q=85',
  },
  {
    title: 'Wellness App UI',
    category: 'Mobile Apps',
    image:
      'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=900&q=85',
  },
  {
    title: 'Booking App Screens',
    category: 'Mobile Apps',
    image:
      'https://images.unsplash.com/photo-1512428559087-560fa5ceab42?auto=format&fit=crop&w=900&q=85',
  },
  {
    title: 'Delivery App Concept',
    category: 'Mobile Apps',
    image:
      'https://images.unsplash.com/photo-1555774698-0b77e0d5fac6?auto=format&fit=crop&w=900&q=85',
  },
  {
    title: 'Studio Brand Kit',
    category: 'Branding Design',
    image:
      'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=900&q=85',
  },
  {
    title: 'Packaging Direction',
    category: 'Branding Design',
    image:
      'https://images.unsplash.com/photo-1586717799252-bd134ad00e26?auto=format&fit=crop&w=900&q=85',
  },
  {
    title: 'Visual Identity Board',
    category: 'Branding Design',
    image:
      'https://images.unsplash.com/photo-1535378917042-10a22c95931a?auto=format&fit=crop&w=900&q=85',
  },
  {
    title: 'Campaign Design System',
    category: 'Branding Design',
    image:
      'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=85',
  },
];

const serviceCards = [
  {
    number: '01.',
    title: 'Logo Design',
    description:
      'Impact-driven logo concepts designed to help your business stand out with clean vector marks and clear usage guidelines.',
    icon: FaPaintBrush,
    slug: 'logo-design',
  },
  {
    number: '02.',
    title: 'Brand Identity',
    description:
      'Brand systems built for consistency across color palettes, typography, stationery, social templates, and launch assets.',
    icon: FaIdBadge,
    slug: 'brand-identity',
    featured: true,
  },
  {
    number: '03.',
    title: 'Website Design',
    description:
      'Responsive website layouts built for credibility, SEO structure, conversions, and a polished browsing experience.',
    icon: FaDesktop,
    slug: 'website-design',
  },
  {
    number: '04.',
    title: 'Social & Digital',
    description:
      'Social media posts, ads, and digital creatives that keep your brand consistent across every channel.',
    icon: FaShareAlt,
    slug: 'social-digital',
    featured: true,
  },
  {
    number: '05.',
    title: 'E-Commerce Design',
    description:
      'Product pages, store sections, and checkout-focused UI that make shopping simple, sharp, and conversion-ready.',
    icon: FaShoppingCart,
    slug: 'e-commerce-design',
  },
  {
    number: '06.',
    title: 'Mobile App UI',
    description:
      'Modern app screens, user flows, and interface systems designed for smooth mobile experiences.',
    icon: FaMobileAlt,
    slug: 'mobile-app-ui',
    featured: true,
  },
  {
    number: '07.',
    title: 'Marketing Design',
    description:
      'Campaign visuals, banners, launch graphics, and sales assets crafted to support growth across platforms.',
    icon: FaBullhorn,
    slug: 'marketing-design',
  },
];

const valueProps = [
  {
    number: '01',
    title: 'Premium Quality',
    description: 'Premium design quality delivered with competitive pricing to elevate your brand.',
    icon: FaGem,
  },
  {
    number: '02',
    title: 'Dedicated Manager',
    description: 'A dedicated account manager keeps communication clear from brief to delivery.',
    icon: FaUserTie,
  },
  {
    number: '03',
    title: 'ROI Focused',
    description: 'Results-focused creative work with ROI tracking baked into the process.',
    icon: FaChartLine,
  },
  {
    number: '04',
    title: '24-Hour Response',
    description: 'Fast support with a reliable 24-hour response time for active projects.',
    icon: FaClock,
  },
];

const resultStats = [
  {
    value: '300%',
    label: 'avg. ROI increase',
    icon: FaChartLine,
  },
  {
    value: '50+',
    label: 'projects delivered',
    icon: FaTrophy,
  },
  {
    value: '98%',
    label: 'client satisfaction',
    icon: FaStar,
  },
];

const testimonials = [
  {
    name: 'Sarah Mitchell',
    company: 'BrightPath Studio',
    result: '312% ROI increase',
    quote:
      'PixelCraft rebuilt our website experience around conversions, and the campaign started producing stronger leads within the first month.',
    photo:
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=220&q=80',
  },
  {
    name: 'Daniel Brooks',
    company: 'Apex Commerce',
    result: '42% higher checkout completion',
    quote:
      'Their design team understood our ecommerce goals quickly and delivered a polished storefront that made buying feel simpler.',
    photo:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=220&q=80',
  },
  {
    name: 'Maya Rodriguez',
    company: 'Northline Health',
    result: '68% more qualified inquiries',
    quote:
      'We finally have a brand and website that feel credible, modern, and easy for our customers to navigate.',
    photo:
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=220&q=80',
  },
  {
    name: 'James Carter',
    company: 'ScaleWise Labs',
    result: '54 projects launched on time',
    quote:
      'The dedicated manager kept every milestone organized, and the final product gave our sales team a sharper digital presence.',
    photo:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=220&q=80',
  },
];

const processSteps = [
  {
    number: '01',
    title: 'Discovery',
    description: 'We clarify your goals, audience, current challenges, and success metrics.',
    icon: FaSearch,
  },
  {
    number: '02',
    title: 'Strategy',
    description: 'We map the creative direction, messaging, structure, and conversion plan.',
    icon: FaBullseye,
  },
  {
    number: '03',
    title: 'Execution',
    description: 'We design, build, review, and refine every asset with clear milestones.',
    icon: FaRocket,
  },
  {
    number: '04',
    title: 'Optimization',
    description: 'We track performance, improve weak spots, and keep the work moving forward.',
    icon: FaChartLine,
  },
];

function Home() {
  const [activePortfolioCategory, setActivePortfolioCategory] = useState('Logo');
  const [activeTestimonialIndex, setActiveTestimonialIndex] = useState(0);
  const visiblePortfolioItems = portfolioItems.filter(
    (item) => item.category === activePortfolioCategory,
  );
  const orderedTestimonials = testimonials.map(
    (_, index) => testimonials[(activeTestimonialIndex + index) % testimonials.length],
  );
  const getResultParts = (result) => {
    const [value, ...labelParts] = result.split(' ');

    return {
      value,
      label: labelParts.join(' '),
    };
  };
  const showPreviousTestimonial = () => {
    setActiveTestimonialIndex((current) => (current - 1 + testimonials.length) % testimonials.length);
  };
  const showNextTestimonial = () => {
    setActiveTestimonialIndex((current) => (current + 1) % testimonials.length);
  };

  return (
    <>
      <section className={styles.hero}>
        <div className={styles.glowSpot} aria-hidden="true" />

        <div className={styles.reviewBadge}>
          <div className={styles.avatarStack}>
            {clientAvatars.map((avatar) => (
              <img key={avatar} src={avatar} alt="" className={styles.avatar} />
            ))}
          </div>
          <div className={styles.reviewInfo}>
            <span className={styles.reviewCta}>What Clients Say About Us &rarr;</span>
            <span className={styles.reviewStars}>
              {[...Array(5)].map((_, index) => (
                <FaStar key={index} aria-hidden="true" />
              ))}
              based on 100+ reviews
            </span>
          </div>
        </div>

        <h1 className={styles.headline}>
          TAILORED <span className={styles.accent}>WEB SOLUTIONS</span> TO
          <br />
          TURN CLICKS INTO CONVERSIONS
        </h1>

        <p className={styles.description}>
          Scale your business with our expert-vetted team specializing in web design, development,
          e-commerce and CRO, dedicated to driving growth and maximizing engagement.
        </p>

        <div className={styles.actions}>
          <Link to="/contact" className={styles.btnPrimary}>
            <span className={styles.iconCircle}>
              <FaCheck aria-hidden="true" />
            </span>
            Book a 15 min call
          </Link>
          <Link to="/portfolio" className={styles.btnSecondary}>
            <span className={styles.iconCircle}>
              <FaPlay aria-hidden="true" />
            </span>
            View Our Work
          </Link>
        </div>

        {/* <div className={styles.trustRow}>
          {trustPlatforms.map((platform) => {
            const Icon = platform.icon;

            return (
              <div key={platform.name} className={styles.trustBadge}>
                <Icon aria-hidden="true" />
                <span>{platform.name}</span>
              </div>
            );
          })}
        </div> */}

        <div className={styles.logoMarquee} aria-label="Nexova Design partner logo marquee">
          <div className={styles.marqueeTrack}>
            {marqueeLogos.map((item, index) => {
              const Icon = item.icon;

              return (
                <div key={`${item.name}-${index}`} className={styles.logoCard}>
                  <Icon aria-hidden="true" />
                  <span>{item.name}</span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className={styles.portfolioPreview} aria-labelledby="portfolio-title">
        <div className={styles.portfolioInner}>
          <div className={styles.portfolioHeader}>
            <span className={styles.portfolioEyebrow}>Our Work</span>
            <h2 id="portfolio-title" className={styles.portfolioTitle}>
              Selected Creative Work
            </h2>
            <p className={styles.portfolioSubtitle}>
              Explore our portfolio of brand identities, web designs, and digital experiences.
            </p>
          </div>

          <div className={styles.portfolioTabsWrap} aria-label="Portfolio categories">
            {portfolioCategories.map((category) => (
              <button
                className={`${styles.portfolioTab} ${
                  activePortfolioCategory === category ? styles.portfolioTabActive : ''
                }`}
                key={category}
                type="button"
                onClick={() => setActivePortfolioCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="row g-2">
            {visiblePortfolioItems.map((item) => (
              <div className="col-lg-3 col-md-6 col-12" key={item.title}>
                <article className={styles.portfolioCard}>
                  <img src={item.image} alt={item.title} loading="lazy" />
                  <div className={styles.portfolioOverlay}>
                    <span>{item.category}</span>
                    <h3>{item.title}</h3>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.servicesOverview} aria-labelledby="services-title">
        <div className={styles.servicesHeader}>
          <h2 id="services-title">
            Our Full-Service <span>Solutions</span>
          </h2>
          <p>
            Inspired by agencies like DesignCentura, we cover everything from concept sketches to
            launch-ready digital assets, keeping your brand design under one roof.
          </p>
        </div>

        <div className={styles.servicesGrid}>
          {serviceCards.map((service) => {
            const Icon = service.icon;

            return (
              <Link
                className={`${styles.serviceOverviewCard} ${
                  service.featured ? styles.serviceOverviewCardFeatured : ''
                }`}
                key={service.title}
                to={`/services#${service.slug}`}
              >
                <div className={styles.serviceCardTop}>
                  <span>{service.number}</span>
                  <Icon aria-hidden="true" />
                </div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <span className={styles.learnMore}>
                  Learn More
                  <FaArrowRight aria-hidden="true" />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      <section className={styles.valueProposition} aria-labelledby="value-title">
        <div className={styles.valueHeader}>
          <span>Why Choose Us</span>
          <h2 id="value-title">
            Why PixelCraft <strong>Stands Out</strong>
          </h2>
          <p>
            We combine creativity, strategy, and reliability to deliver design solutions that drive
            real results for your brand.
          </p>
        </div>

        <div className={styles.valueGrid}>
          {valueProps.map((item) => {
            const Icon = item.icon;

            return (
              <article className={styles.valueCard} key={item.title}>
                <div className={styles.valueCardTop}>
                  <span className={styles.valueIcon}>
                    <Icon aria-hidden="true" />
                  </span>
                  <span className={styles.valueNumber}>{item.number}</span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <Link to="/about" className={styles.valueLearnMore}>
                  Learn More
                  <FaArrowRight aria-hidden="true" />
                </Link>
              </article>
            );
          })}
        </div>
      </section>

      <section className={styles.resultsSection} aria-labelledby="results-title">
        <div className={styles.resultsInner}>
          <div className={styles.resultsHeader}>
            <span>Results / Statistics</span>
            <h2 id="results-title">Proven Results for Our Clients</h2>
          </div>

          <div className={styles.resultsGrid}>
            {resultStats.map((stat) => {
              const Icon = stat.icon;

              return (
                <article className={styles.resultCard} key={stat.label}>
                  <Icon aria-hidden="true" />
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className={styles.testimonialsSection} aria-labelledby="testimonials-title">
        <div className={styles.testimonialsHeader}>
          <span>Testimonials</span>
          <h2 id="testimonials-title">What Our Clients Say</h2>
          <div className={styles.testimonialsAccent} aria-hidden="true" />
        </div>

        <div className={styles.testimonialsLayout} key={activeTestimonialIndex}>
          <article className={`${styles.testimonialCard} ${styles.testimonialCardFeatured}`}>
            <div className={styles.testimonialRating} aria-label="5 star review">
              {[...Array(5)].map((_, index) => (
                <FaStar key={index} aria-hidden="true" />
              ))}
            </div>
            <p>
              <span>&ldquo;</span>
              {orderedTestimonials[0].quote}
              <span>&rdquo;</span>
            </p>
            <div className={styles.testimonialFeaturedFooter}>
              <div className={styles.testimonialPerson}>
                <img
                  src={orderedTestimonials[0].photo}
                  alt={orderedTestimonials[0].name}
                  loading="lazy"
                />
                <div>
                  <strong>{orderedTestimonials[0].name}</strong>
                  <span>{orderedTestimonials[0].company}</span>
                </div>
              </div>
              <div className={styles.testimonialResult}>
                <strong>{getResultParts(orderedTestimonials[0].result).value}</strong>
                <span>{getResultParts(orderedTestimonials[0].result).label}</span>
              </div>
            </div>
          </article>

          <div className={styles.testimonialsSide}>
            {orderedTestimonials.slice(1, 3).map((testimonial) => {
              const result = getResultParts(testimonial.result);

              return (
                <article
                  className={`${styles.testimonialCard} ${styles.testimonialCardWide}`}
                  key={testimonial.name}
                >
                  <div className={styles.testimonialMiniHeader}>
                    <img src={testimonial.photo} alt={testimonial.name} loading="lazy" />
                    <div>
                      <strong>{testimonial.name}</strong>
                      <span>{testimonial.company}</span>
                      <div className={styles.testimonialRating} aria-label="5 star review">
                        {[...Array(5)].map((_, starIndex) => (
                          <FaStar key={starIndex} aria-hidden="true" />
                        ))}
                      </div>
                    </div>
                    <div className={styles.testimonialResult}>
                      <strong>{result.value}</strong>
                      <span>{result.label}</span>
                    </div>
                  </div>

                  <p>
                    <span>&ldquo;</span>
                    {testimonial.quote}
                    <span>&rdquo;</span>
                  </p>
                </article>
              );
            })}
          </div>
        </div>

        <div className={styles.testimonialControls} aria-label="Testimonial navigation">
          <button type="button" onClick={showPreviousTestimonial} aria-label="Previous testimonial">
            <FaArrowLeft aria-hidden="true" />
          </button>
          <button type="button" onClick={showNextTestimonial} aria-label="Next testimonial">
            <FaArrowRight aria-hidden="true" />
          </button>
        </div>
      </section>

      <section className={styles.processSection} aria-labelledby="process-title">
        <div className={styles.processHeader}>
          <span>Process</span>
          <h2 id="process-title">How We Work</h2>
          <p>A clear, collaborative process that turns strategy into measurable results.</p>
        </div>

        <div className={styles.processGrid}>
          {processSteps.map((step) => {
            const Icon = step.icon;

            return (
              <article className={styles.processCard} key={step.title}>
                <div className={styles.processIcon}>
                  <Icon aria-hidden="true" />
                </div>
                <span className={styles.processNumber}>{step.number}</span>
                <div className={styles.processCardBody}>
                  <h3>{step.title}</h3>
                  <span className={styles.processDivider} aria-hidden="true" />
                  <p>{step.description}</p>
                </div>
              </article>
            );
          })}
        </div>

        <div className={styles.processPill}>
          <FaCheck aria-hidden="true" />
          <span>
            Transparent. Collaborative. <strong>Results-Driven.</strong>
          </span>
        </div>
      </section>

      <section className={styles.finalCta} aria-labelledby="final-cta-title">
        <div className={styles.finalCtaBanner}>
          <div className={styles.finalCtaIconWrap}>
            <FaRocket aria-hidden="true" />
          </div>
          <div className={styles.finalCtaContent}>
            <span className={styles.finalCtaEyebrow}>Get Your Free Strategy Call Today</span>
            <h2 id="final-cta-title">Ready to Grow Your Business?</h2>
            <p>Let&apos;s build a strategy that drives real results for your brand.</p>
          </div>
          <div className={styles.finalCtaAction}>
            <Link to="/contact" className={styles.finalCtaButton}>
              Schedule Free Call
              <span className={styles.finalCtaArrow}>
                <FaArrowRight aria-hidden="true" />
              </span>
            </Link>
            <p className={styles.finalCtaNote}>
              <FaShieldAlt aria-hidden="true" />
              No obligation. Just real conversation.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;
