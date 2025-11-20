
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        
        
        <div className={styles.top}>
          <div className={styles.logoSection}>
            <h3>Alobha Technologies</h3>
            <p>Global IT Solutions & Services Provider</p>
          </div>

          <div className={styles.links}>
            <div className={styles.linkColumn}>
              <h4>Company</h4>
              <a href="/">Home</a>
              <a href="/about">About Us</a>
              <a href="/contact">Contact</a>
            </div>
            <div className={styles.linkColumn}>
              <h4>Contact Info</h4>
              <p>H-221, Sector-63, Noida<br />Uttar Pradesh, India 201301</p>
              <p>+91 9667001412</p>
              <p>hello@alobhatechnologies.com</p>
            </div>
          </div>
        </div>

        <div className={styles.bottom}>
          <div className={styles.copyright}>
            © 2025 Alobha Technologies Private Limited. All rights reserved.
          </div>

          <div className={styles.socialIcons}>
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
              <i className="fab fa-facebook-f"></i>
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
              <i className="fab fa-twitter"></i>
            </a>
            <a href="https://linkedin.com/company/alobha-technologies" target="_blank" rel="noopener noreferrer">
              <i className="fab fa-linkedin-in"></i>
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
              <i className="fab fa-instagram"></i>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}