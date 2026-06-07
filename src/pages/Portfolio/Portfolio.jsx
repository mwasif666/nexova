import styles from './Portfolio.module.css';

const projects = ['Brand identity systems', 'Creative landing pages', 'Responsive agency websites'];

function Portfolio() {
  return (
    <section className={styles.page}>
      <div className={styles.heading}>
        <p className={styles.eyebrow}>Portfolio</p>
        <h1>Selected creative work for modern digital brands.</h1>
      </div>

      <div className={styles.grid}>
        {projects.map((project) => (
          <article className={styles.card} key={project}>
            <span>Featured</span>
            <h2>{project}</h2>
            <p>Premium visual direction with clean layouts and Nexova Design brand energy.</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Portfolio;
