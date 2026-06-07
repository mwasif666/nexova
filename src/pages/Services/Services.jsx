import styles from './Services.module.css';

const services = [
  {
    title: 'Brand Identity',
    description: 'Visual direction, brand systems, and digital guidelines built around clarity.',
  },
  {
    title: 'Website Design',
    description: 'Premium purple-and-white layouts that feel modern, clean, and easy to use.',
  },
  {
    title: 'React Development',
    description: 'Reusable components, responsive pages, and maintainable front-end structure.',
  },
];

function Services() {
  return (
    <section className={styles.page}>
      <div className={styles.heading}>
        <p className={styles.eyebrow}>Services</p>
        <h1>Creative services for sharp digital brands.</h1>
      </div>

      <div className={styles.grid}>
        {services.map((service) => (
          <article className={styles.card} key={service.title}>
            <h2>{service.title}</h2>
            <p>{service.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Services;
