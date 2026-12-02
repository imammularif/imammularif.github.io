
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="hero-section" id="home">
      <div className="hero-container">

        <motion.div
          className="hero-content"
          initial={{ opacity: 0, x: -35 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="hero-availability">
            <span className="availability-dot" />
            Open to Work
          </div>

          <p className="hero-eyebrow">
            PRODUCT OPERATIONS · DATA · TECHNOLOGY
          </p>

          <h1>
            Building Digital
            <span> Experiences</span>
            <br />
            Through Data.
          </h1>

          <p className="hero-description">
            Hi, I'm <strong>Imammul Arif</strong>. A Product Operations
            and Data Operations professional with experience in
            digital banking, payment operations, and enterprise
            technical support.
          </p>

          <div className="hero-location">
            <span>⌖</span> Jakarta, Indonesia
          </div>

          <div className="hero-actions">
            <a href="#projects" className="hero-primary-btn">
              Explore My Work ↗
            </a>

            <a href="/CV-Imammul-Arif.pdf" className="hero-secondary-btn">
              Download CV ↓
            </a>
          </div>

          <div className="hero-socials">
            <a href="https://github.com/imammularif"
              target="_blank" rel="noreferrer">
              GH
            </a>

            <a href="https://linkedin.com/in/imammularif"
              target="_blank" rel="noreferrer">
              in
            </a>
          </div>
        </motion.div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <div className="hero-glow" />

          <div className="hero-image-frame">
            <div className="hero-image-placeholder">
              <span style={{ fontSize: 36 }}>✦</span>
              <span>YOUR PHOTO</span>
              <small>Place your profile image here</small>
            </div>
          </div>

          <div className="hero-floating-card">
            <div className="floating-icon">✦</div>
            <div>
              <strong>1.5+ Years</strong>
              <span>Professional Experience</span>
            </div>
          </div>

          <div className="hero-orbit orbit-one" />
          <div className="hero-orbit orbit-two" />
        </motion.div>

      </div>
    </section>
  );
}
