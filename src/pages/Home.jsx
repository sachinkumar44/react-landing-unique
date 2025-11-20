import styles from "./Home.module.css";

export default function Home() {
  return (
    <>
      {/* HERO SECTION */}
      <div className={styles.hero}>
        <div className={styles.content}>
          <h1>Build Beautiful, Modern React UIs</h1>
          <p>
            A clean, responsive landing page built with React, perfect for showcasing your skills.
          </p>
          <button className={styles.cta}>Get Started</button>
        </div>
      </div>

      {/* FEATURE SECTION */}
      <section className={styles.features}>
        <h2>Why Choose This UI?</h2>

        <div className={styles.featureGrid}>
          <div className={styles.card}>
            <h3>⚡ Fast Performance</h3>
            <p>Optimized with React + Vite for blazing-fast load times.</p>
          </div>

          <div className={styles.card}>
            <h3>🎨 Clean Design</h3>
            <p>A modern layout with reusable components and consistent styling.</p>
          </div>

          <div className={styles.card}>
            <h3>📱 Fully Responsive</h3>
            <p>Beautiful on all screens — desktops, tablets, and mobile devices.</p>
          </div>
        </div>
      </section>
    </>
  );
}
