
import styles from "./About.module.css";

export default function About() {
  return (
    <>
      
      <div className={styles.hero}>
        <div className={styles.content}>
          <h1>About Us</h1>
          <p>We build beautiful, fast, and clean web experiences that developers love to use.</p>
          <button className={styles.cta}>Join Our Journey</button>
        </div>
      </div>

      
      <section className={styles.aboutSection}>
        <div className={styles.aboutGrid}>
          <img
            src="https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
            alt="Our Team"
            className={styles.aboutImage}
          />

          <div className={styles.aboutText}>
            <h2>We Build Products That People Love</h2>
            <p>
              Founded in 2025 with a single mission: deliver premium-quality UI components and templates to every developer.
            </p>
            <p>
              We focus on performance, clean architecture, and pixel-perfect responsive designs that work seamlessly across all devices.
            </p>
            <div className={styles.mission}>
              <strong>Mission:</strong> Democratize beautiful design<br />
              <strong>V intertVision:</strong> Every developer deserves a stunning product
            </div>
          </div>
        </div>
      </section>

      <section className={styles.statsSection}>
        <div className={styles.statsGrid}>
          <div className={styles.statCard}>
            <h3>500+</h3>
            <p>Happy Developers</p>
          </div>
          <div className={styles.statCard}>
            <h3>50K+</h3>
            <p>Lines of Clean Code</p>
          </div>
          <div className={styles.statCard}>
            <h3>100%</h3>
            <p>Responsive Designs</p>
          </div>
        </div>
      </section>
    </>
  );
}