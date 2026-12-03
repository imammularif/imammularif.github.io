
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="hero-section" id="home">
      <div className="hero-container">

        {/* LEFT CONTENT */}
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="hero-availability">
            <span className="availability-dot" />
            Available for Opportunities
          </div>

          <p className="hero-eyebrow">
            PRODUCT OPERATIONS · DATA · TECHNOLOGY
          </p>

          <h1>
            Turning Data
            <br />
            Into <span>Digital</span>
            <br />
            Experiences.
          </h1>

          <p className="hero-description">
            Hi, I'm <strong>Imammul Arif</strong> — a Product Operations
            and Data Operations professional experienced in digital
            banking, payment operations, and technical support.
          </p>

          <div className="hero-location">
            <span className="location-icon">⌖</span>
            Jakarta, Indonesia
          </div>

          <div className="hero-actions">
            <a href="#projects" className="hero-primary-btn">
              Explore My Work
              <span className="hero-arrow">↗</span>
            </a>

            <a
              href={`${import.meta.env.BASE_URL}CV-Imammul-Arif.pdf`}
              className="hero-secondary-btn"
              target="_blank"
              rel="noreferrer"
            >
              <span className="download-icon">↓</span>
              Download CV
            </a>
          </div>

          <div className="hero-socials">
            <a
              href="https://github.com/imammularif"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              GH
            </a>

            <a
              href="https://linkedin.com/in/imammularif"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              in
            </a>
          </div>
        </motion.div>

        {/* RIGHT PROFILE */}
        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, x: 35 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <div className="hero-image-wrapper">

            {/* EXISTING ORBIT RINGS */}
            <div className="hero-orbit hero-orbit-one" />
            <div className="hero-orbit hero-orbit-two" />
            <div className="hero-orbit hero-orbit-three" />

            {/* NEW ORBITING LIGHTS */}
            <div className="hero-light-orbit hero-light-orbit-one">
              <span />
            </div>

            <div className="hero-light-orbit hero-light-orbit-two">
              <span />
            </div>

            {/* PROFILE IMAGE */}
            <img
              src={`${import.meta.env.BASE_URL}IMG/PROFILE/profile.png`}
              alt="Imammul Arif"
              className="hero-profile-image"
            />

          </div>
        </motion.div>

      </div>
    </section>
  );
}
