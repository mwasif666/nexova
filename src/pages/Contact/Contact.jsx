import Button from '../../components/Button/Button';
import styles from './Contact.module.css';

function Contact() {
  return (
    <section className={styles.page}>
      <div className={styles.heading}>
        <p className={styles.eyebrow}>Contact</p>
        <h1>Tell us about your project.</h1>
        <p>Share what you want to build, refresh, or launch with Nexova Design.</p>
      </div>

      <form className={styles.form}>
        <label>
          Name
          <input type="text" name="name" placeholder="Your name" />
        </label>

        <label>
          Email
          <input type="email" name="email" placeholder="you@example.com" />
        </label>

        <label>
          Message
          <textarea name="message" rows="5" placeholder="How can we help?" />
        </label>

        <Button type="submit">Send message</Button>
      </form>
    </section>
  );
}

export default Contact;
