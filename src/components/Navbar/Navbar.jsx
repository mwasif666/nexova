import { NavLink } from 'react-router-dom';
import styles from './Navbar.module.css';

const navLinks = [
  { path: '/', label: 'HOME' },
  { path: '/services', label: 'SERVICES' },
  { path: '/portfolio', label: 'PORTFOLIO' },
  { path: '/packages', label: 'PACKAGES' },
  { path: '/about', label: 'ABOUT US' },
  { path: '/contact', label: 'CONTACT US' },
];

function Navbar() {
  return (
    <header className={styles.header}>
      <nav className={styles.nav} aria-label="Main navigation">
        <NavLink to="/" className={styles.logo}>
          <img src="/logo.png" alt="Nexova Design" className={styles.logoImage} />
        </NavLink>

        <ul className={styles.navList}>
          {navLinks.map((link) => (
            <li key={link.path}>
              <NavLink
                to={link.path}
                end={link.path === '/'}
                className={({ isActive }) =>
                  isActive ? `${styles.navLink} ${styles.active}` : styles.navLink
                }
              >
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>

        <NavLink to="/contact" className={styles.ctaButton}>
          GET A QUOTE
        </NavLink>
      </nav>
    </header>
  );
}

export default Navbar;
