import styles from './Packages.module.css';

const packages = [
  {
    title: 'Starter',
    detail: 'Brand polish and a focused website direction.',
  },
  {
    title: 'Growth',
    detail: 'Multi-page website design with responsive React structure.',
  },
  {
    title: 'Premium',
    detail: 'Complete creative identity, web UI, and launch-ready frontend.',
  },
];

function Packages() {
  return (
    <section className={styles.page}>
      <div className={styles.heading}>
        <p className={styles.eyebrow}>Packages</p>
        <h1>Flexible design packages for different project stages.</h1>
      </div>

      <div className={styles.grid}>
        {packages.map((item) => (
          <article className={styles.card} key={item.title}>
            <h2>{item.title}</h2>
            <p>{item.detail}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Packages;
