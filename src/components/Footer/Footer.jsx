import { Link } from 'react-router-dom';
import {
  FaChevronRight,
  FaEnvelope,
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaPhoneAlt,
  FaTwitter,
} from 'react-icons/fa';
import styles from './Footer.module.css';

const quickLinks = [
  { label: 'Home', to: '/' },
  { label: 'Services', to: '/services' },
  { label: 'Portfolio', to: '/portfolio' },
  { label: 'Packages', to: '/packages' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

const socialLinks = [
  { label: 'Facebook', href: 'https://facebook.com', icon: FaFacebookF },
  { label: 'Instagram', href: 'https://instagram.com', icon: FaInstagram },
  { label: 'LinkedIn', href: 'https://linkedin.com', icon: FaLinkedinIn },
  { label: 'Twitter', href: 'https://twitter.com', icon: FaTwitter },
];

function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.brandColumn}>
          <img src="/logo-white.png" alt="Nexova Design" className={styles.logo} />
          <p>Creative strategy, digital design, and modern web experiences built for growth.</p>
          <div className={styles.socialLinks} aria-label="Social media links">
            {socialLinks.map((item) => {
              const Icon = item.icon;

              return (
                <a key={item.label} href={item.href} aria-label={item.label}>
                  <Icon aria-hidden="true" />
                </a>
              );
            })}
          </div>
        </div>

        <nav className={styles.footerNav} aria-label="Footer quick links">
          <h2>Quick Links</h2>
          <div className={styles.linkGrid}>
            {quickLinks.map((link) => (
              <Link key={link.to} to={link.to}>
                <FaChevronRight aria-hidden="true" />
                {link.label}
              </Link>
            ))}
          </div>
        </nav>

        <div className={styles.contactColumn}>
          <h2>Contact</h2>
          <a href="tel:+15551234567">
            <span className={styles.contactIcon}>
              <FaPhoneAlt aria-hidden="true" />
            </span>
            <span>+1 (555) 123-4567</span>
          </a>
          <a href="mailto:hello@pixelcraft.com">
            <span className={styles.contactIcon}>
              <FaEnvelope aria-hidden="true" />
            </span>
            <span>hello@pixelcraft.com</span>
          </a>
        </div>
      </div>

      <div className={styles.bottomBar}>
        <div>
          <p>
            <span className={styles.copyrightIcon}>C</span>
            &copy; {new Date().getFullYear()} Nexova Design. All rights reserved.
          </p>
          <Link to="/privacy-policy">
            Privacy Policy
            <FaChevronRight aria-hidden="true" />
          </Link>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
