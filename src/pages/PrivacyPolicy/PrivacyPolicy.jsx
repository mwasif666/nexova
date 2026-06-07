import styles from './PrivacyPolicy.module.css';

function PrivacyPolicy() {
  return (
    <section className={styles.page}>
      <div className={styles.content}>
        <p className={styles.eyebrow}>Privacy Policy</p>
        <h1>Privacy Policy</h1>
        <p>
          Nexova Design collects only the information needed to respond to inquiries, prepare
          project recommendations, and communicate about requested services.
        </p>
        <p>
          We do not sell personal information. Contact details shared through our website are used
          for business communication and project follow-up.
        </p>
        <p>
          For privacy questions or data requests, contact us at{' '}
          <a href="mailto:hello@pixelcraft.com">hello@pixelcraft.com</a>.
        </p>
      </div>
    </section>
  );
}

export default PrivacyPolicy;
