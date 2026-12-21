
import "./Footer.css";

import {
  GitBranch,
  BriefcaseBusiness,
  Mail,
  ArrowUpRight,
} from "lucide-react";

import { motion, useReducedMotion } from "framer-motion";


/* =====================================================
   SOCIAL LINKS
===================================================== */

const socialLinks = [
  {
    name: "GitHub Repository",
    icon: GitBranch,
    href: "https://github.com/imammularif",
    external: true,
  },
  {
    name: "LinkedIn Profile",
    icon: BriefcaseBusiness,
    href: "https://www.linkedin.com/in/imammularif/",
    external: true,
  },
  {
    name: "Send an Email",
    icon: Mail,
    href: "mailto:imammularif@gmail.com",
    external: false,
  },
];


/* =====================================================
   FOOTER COMPONENT
===================================================== */

export default function Footer() {
  const shouldReduceMotion = useReducedMotion();
  const currentYear = new Date().getFullYear();

  /* Reveal animation */

  const reveal = shouldReduceMotion
    ? {}
    : {
        initial: { opacity: 0 },
        whileInView: { opacity: 1 },
        viewport: {
          once: true,
          amount: 0.25,
        },
        transition: {
          duration: 0.9,
          ease: [0.22, 1, 0.36, 1],
        },
      };

  return (
    <footer className="footer-section">
      {/* Ambient background */}

      <div className="footer-ambient-glow" />

      <div className="footer-container">

        {/* FOOTER TOP */}

        <motion.div
          className="footer-top"
          {...reveal}
        >
          {/* Brand */}

          <a href="#home" className="footer-logo">
            <span className="logo-mark">
              A.
            </span>

            <span>
              IMAMMUL<span className="logo-accent">ARIF</span>
            </span>
          </a>

          {/* Description */}

          <p>
            Building reliable operations and practical
            solutions through data, technology, and
            continuous improvement.
          </p>

          {/* Social links */}

          <div
            className="footer-socials"
            aria-label="Social media links"
          >
            {socialLinks.map((social) => {
              const Icon = social.icon;

              return (
                <motion.a
                  key={social.name}
                  href={social.href}
                  className="footer-social-link"

                  target={
                    social.external ? "_blank" : undefined
                  }

                  rel={
                    social.external
                      ? "noopener noreferrer"
                      : undefined
                  }

                  aria-label={social.name}
                  title={social.name}

                  initial={
                    shouldReduceMotion
                      ? false
                      : { opacity: 0 }
                  }

                  whileInView={
                    shouldReduceMotion
                      ? {}
                      : { opacity: 1 }
                  }

                  viewport={{
                    once: true,
                    amount: 0.5,
                  }}

                  transition={{
                    duration: 0.8,
                    ease: "easeOut",
                  }}

                  whileHover={
                    shouldReduceMotion
                      ? {}
                      : {
                          y: -3,
                          scale: 1.04,
                        }
                  }
                >
                  <Icon
                    size={19}
                    strokeWidth={2}
                  />

                  <span className="footer-social-tooltip">
                    {social.name}

                    {social.external && (
                      <ArrowUpRight size={13} />
                    )}
                  </span>
                </motion.a>
              );
            })}
          </div>
        </motion.div>


        {/* FOOTER DIVIDER */}

        <motion.div
          className="footer-divider"
          {...reveal}
          transition={{
            duration: 0.9,
            delay: 0.1,
          }}
        >
          <span className="footer-divider-light" />
        </motion.div>


        {/* FOOTER BOTTOM */}

        <motion.div
          className="footer-bottom"
          {...reveal}
          transition={{
            duration: 0.9,
            delay: 0.15,
          }}
        >
          <span>
            © {currentYear} IMUL. All rights reserved.
          </span>

          <span>
            Designed & built by IMUL.
          </span>
        </motion.div>

      </div>
    </footer>
  );
}
