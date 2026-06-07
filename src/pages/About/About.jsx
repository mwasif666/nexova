import styles from './About.module.css';

function About() {
  return (
    <section className={styles.page}>
      <div className={styles.content}>
        <p className={styles.eyebrow}>About Nexova Design</p>
        <h1>We design clean, premium digital identities with a modern creative edge.</h1>
        <p>
          Nexova Design focuses on brand clarity, strong visual systems, and websites that feel
          polished without becoming complicated. The interface uses the official purple, white, and
          black brand palette throughout.
        </p>
      </div>
    </section>
  );
}

export default About;
