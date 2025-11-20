
import { useState } from "react";
import styles from "./Contact.module.css";

export default function Contact() {
  const [status, setStatus] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("Sending...");

    const form = e.target;
    const data = new FormData(form);

    try {
      const response = await fetch("https://formspree.io/f/xblrjwpk", {
        method: "POST",
        body: data,
        headers: {
          Accept: "application/json",
        },
      });

      if (response.ok) {
        setStatus("Thank you! Your message has been sent.");
        form.reset();
      } else {
        setStatus("Oops! Something went wrong. Try again.");
      }
    } catch (error) {
      setStatus("Oops! Something went wrong. Try again.");
    }
  };

  return (
    <>
      <head>
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css"
          integrity="sha512-********" 
          crossOrigin="anonymous"
          referrerPolicy="no-referrer"
        />
      </head>

      {/* Hero */}
      <div className={styles.hero}>
        <div className={styles.content}>
          <h1>Contact Us</h1>
          <p>We would love to hear from you. Get in touch with Alobha Technologies.</p>
        </div>
      </div>

      <section className={styles.contactSection}>
        <div className={styles.contactGrid}>
          {/* Form */}
          <div className={styles.formContainer}>
            <form onSubmit={handleSubmit} className={styles.form}>
              <div className={styles.inputGroup}>
                <label htmlFor="name">Name</label>
                <input type="text" id="name" name="name" required />
              </div>
              <div className={styles.inputGroup}>
                <label htmlFor="email">Email</label>
                <input type="email" id="email" name="email" required />
              </div>
              <div className={styles.inputGroup}>
                <label htmlFor="subject">Subject</label>
                <input type="text" id="subject" name="subject" required />
              </div>
              <div className={styles.inputGroup}>
                <label htmlFor="message">Message</label>
                <textarea id="message" name="message" rows="6" required></textarea>
              </div>

              <button type="submit" className={styles.submitBtn}>
                Send Message
              </button>
              {status && <p className={styles.status}>{status}</p>}
            </form>
          </div>

          <div className={styles.infoContainer}>
            <h2>Alobha Technologies Private Limited</h2>
            <p>Global IT Solutions & Services Provider</p>

            <div className={styles.infoItem}>
              <strong>Address:</strong><br />
              H-221, 3rd Floor, Sector-63,<br />
              Noida, 201301, India
            </div>
            <div className={styles.infoItem}>
              <strong>India:</strong> +91 9667001412
            </div>
            <div className={styles.infoItem}>
              <strong>Skype:</strong> alobhatechnologies_1
            </div>
            <div className={styles.infoItem}>
              <strong>Website:</strong> www.alobhatechnologies.com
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

        <div className={styles.mapContainer}>
          <iframe
            title="Alobha Technologies Office"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3502.097337843345!2d77.382248375878!3d28.626758375672!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ceff17b0a6d2b%3A0x8e8d07b4f8e6e8a9!2sH%20221%2C%20Block%20H%2C%20Sector%2063%2C%20Noida%2C%20Uttar%20Pradesh%20201301!5e0!3m2!1sen!2sin!4v1732000000000"
            width="100%"
            height="450"
            style={{ border: 0, borderRadius: "16px" }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </section>
    </>
  );
}