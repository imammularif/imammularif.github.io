
import "./Hero.css";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useReducedMotion,
} from "framer-motion";
import { ArrowUpRight, Mail } from "lucide-react";

export default function Hero({ theme }) {
  const sectionRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  const [isTouchDevice, setIsTouchDevice] = useState(() => {
    if (typeof window === "undefined") return false;
    return window.matchMedia("(pointer: coarse)").matches;
  });

  useEffect(() => {
    const mediaQuery = window.matchMedia("(pointer: coarse)");

    const handleChange = (event) => {
      setIsTouchDevice(event.matches);
    };

    mediaQuery.addEventListener("change", handleChange);

    return () => {
      mediaQuery.removeEventListener("change", handleChange);
    };
  }, []);

  const requestCvHref = isTouchDevice
    ? "mailto:imammularif@gmail.com?subject=Request%20CV%20-%20Imammul%20Arif"
    : "https://mail.google.com/mail/?view=cm&fs=1&to=imammularif@gmail.com&su=Request%20CV%20-%20Imammul%20Arif";

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const contentY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [0, 85]
  );

  const visualY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [0, -65]
  );

  const visualScale = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [1, 1] : [1, 0.94]
  );

  const smoothContentY = useSpring(contentY, {
    stiffness: 100,
    damping: 25,
    mass: 0.4,
  });

  const smoothVisualY = useSpring(visualY, {
    stiffness: 90,
    damping: 22,
    mass: 0.4,
  });

  const smoothVisualScale = useSpring(visualScale, {
    stiffness: 100,
    damping: 25,
  });

  const profileImage =
    theme === "dark"
      ? `${import.meta.env.BASE_URL}IMG/PROFILE/profile-dark.png`
      : `${import.meta.env.BASE_URL}IMG/PROFILE/profile-light.jpeg`;

  const contentMotion = prefersReducedMotion
    ? {
        initial: false,
        animate: { opacity: 1 },
        transition: { duration: 0 },
      }
    : {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        transition: { duration: 0.8 },
      };

  const visualMotion = prefersReducedMotion
    ? {
        initial: false,
        animate: { opacity: 1, x: 0 },
        transition: { duration: 0 },
      }
    : {
        initial: { opacity: 0, x: 35 },
        animate: { opacity: 1, x: 0 },
        transition: { duration: 1, delay: 0.2 },
      };

  return (
    <section
      className="hero-section"
      id="home"
      ref={sectionRef}
    >
      <div className="hero-container">
        {/* LEFT CONTENT */}
        <motion.div
          className="hero-content"
          style={{ y: smoothContentY }}
          {...contentMotion}
        >
          <div className="hero-availability">
            <span className="availability-dot" />
            Available for Opportunities
          </div>

          <p className="hero-eyebrow">
            PRODUCT OPERATIONS · DATA ANALYST · SQL SPECIALIST
          </p>

          <h1>
            Turning Data
            <br />
            Into <span>Digital</span>
            <br />
            Experiences.
          </h1>

          <p className="hero-description">
            Hi, I'm <strong>Imammul Arif</strong> - an IT and Product
            Operations professional with experience in digital banking,
            payment operations, and technical support, specializing in SQL,
            data management, and operational problem-solving.
          </p>

          <div className="hero-location">
            <span className="location-icon">⌖</span>
            Jakarta, Indonesia
          </div>

          <div className="hero-actions">
            <a
              href="#projects"
              className="hero-primary-btn"
            >
              Explore My Work
              <ArrowUpRight size={18} strokeWidth={2.2} />
            </a>

            <a
              href={requestCvHref}
              className="hero-secondary-btn"
              target={isTouchDevice ? undefined : "_blank"}
              rel={isTouchDevice ? undefined : "noopener noreferrer"}
              aria-label={
                isTouchDevice
                  ? "Request CV via email app"
                  : "Request CV via Gmail"
              }
            >
              <Mail size={17} strokeWidth={2} />
              Request CV
            </a>
          </div>

          {/* SOCIAL LINKS */}
          <div className="hero-socials">
            {/* GITHUB */}
            <a
              href="https://github.com/imammularif"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              title="GitHub"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="21"
                height="21"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M12 .5a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.05c-3.34.73-4.04-1.42-4.04-1.42-.55-1.39-1.33-1.76-1.33-1.76-1.09-.75.08-.74.08-.74 1.2.09 1.83 1.23 1.83 1.23 1.07 1.83 2.8 1.3 3.49.99.11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.34-5.47-5.95 0-1.31.47-2.38 1.23-3.22-.12-.3-.53-1.52.12-3.17 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.29-1.23 3.29-1.23.66 1.65.25 2.87.13 3.17.77.84 1.23 1.91 1.23 3.22 0 4.62-2.8 5.64-5.48 5.94.43.37.81 1.1.81 2.22v3.29c0 .32.22.69.83.57A12 12 0 0 0 12 .5Z" />
              </svg>
            </a>

            {/* LINKEDIN */}
            <a
              href="https://linkedin.com/in/imammularif"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              title="LinkedIn"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="21"
                height="21"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.35V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.26 2.37 4.26 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0Z" />
              </svg>
            </a>

            {/* MEDIUM */}
            <a
              href="https://medium.com/@imammularif"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Medium"
              title="Medium"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="21"
                height="21"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M4.37 7.2c.04-.4-.11-.8-.41-1.07L1 2.54V2h9.2l7.1 15.58L23.5 2h.5v20h-6.3l-.02-13.1-5.95 13.1h-.84L4.2 8.15v9.5c-.06.77.2 1.54.73 2.1l2.5 2.3v.55H.5v-.55L3 19.75c.52-.56.76-1.33.7-2.1V7.2h.67Z" />
              </svg>
            </a>
          </div>
        </motion.div>

        {/* RIGHT PROFILE */}
        <motion.div
          className="hero-visual"
          style={{
            y: smoothVisualY,
            scale: smoothVisualScale,
          }}
          {...visualMotion}
        >
          <div className="hero-image-wrapper">
            {/* ORBIT RINGS */}
            <div className="hero-orbit hero-orbit-one" />
            <div className="hero-orbit hero-orbit-two" />
            <div className="hero-orbit hero-orbit-three" />

            {/* ORBITING LIGHTS */}
            <div className="hero-light-orbit hero-light-orbit-one">
              <span />
            </div>

            <div className="hero-light-orbit hero-light-orbit-two">
              <span />
            </div>

            {/* PROFILE IMAGE */}
            <div className="hero-profile-wrapper">
              <img
                src={profileImage}
                alt="Imammul Arif"
                className="hero-profile-image"
                loading="eager"
                decoding="async"
                fetchPriority="high"
              />
            </div>

            {/* GLOWING CORNER FRAME */}
            <div
              className="hero-photo-frame"
              aria-hidden="true"
            >
              <span className="hero-frame-corner top-left" />
              <span className="hero-frame-corner top-right" />
              <span className="hero-frame-corner bottom-left" />
              <span className="hero-frame-corner bottom-right" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
