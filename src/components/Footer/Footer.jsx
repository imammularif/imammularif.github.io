import "./Footer.css";

import {
  GitBranch,
  BriefcaseBusiness,
  Mail,
  ArrowUpRight,
} from "lucide-react";

import { motion, useReducedMotion } from "framer-motion";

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

export default function Footer() {
  const shouldReduceMotion = useReducedMotion();

  const reveal = shouldReduceMotion
    ? {}
    : {
        initial: { opacity: 0 },
        whileInView: { opacity: 1 },
        viewport: { once: true, amount: 0.25 },
        transition: {
          duration: 0.9,
          ease: [0.22, 1, 0.36, 1],
        },
      };

  return (
    <footer className="footer-section">
      <div className="footer-ambient-glow" />

      <div className="footer-container">
        <motion.div className="footer-top" {...reveal}>
          <a href="#home" className="footer-logo">
            <span className="logo-mark">A.</span>
            <span>
              IMAMMUL<span className="logo-accent">ARIF</span>
            </span>
          </a>

          <p>
            Building reliable operations and practical solutions through data, technology, and continuous improvement.
          </p>

          <div className="footer-socials">
            {socialLinks.map((social) => {
              const Icon = social.icon;

              return (
                <motion.a
                  key={social.name}
                  href={social.href}
                  className="footer-social-link"
                  target={social.external ? "_blank" : undefined}
                  rel={social.external ? "noreferrer" : undefined}
                  aria-label={social.name}
                  title={social.name}
                  initial={shouldReduceMotion ? false : { opacity: 0 }}
                  whileInView={
                    shouldReduceMotion ? {} : { opacity: 1 }
                  }
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{
                    duration: 0.8,
                    ease: "easeOut",
                  }}
                  whileHover={
                    shouldReduceMotion
                      ? {}
                      : { y: -3, scale: 1.04 }
                  }
                >
                  <Icon size={19} strokeWidth={2} />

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

        <motion.div
          className="footer-divider"
          {...reveal}
          transition={{ duration: 0.9, delay: 0.1 }}
        >
          <span className="footer-divider-light" />
        </motion.div>

        <motion.div
          className="footer-bottom"
          {...reveal}
          transition={{ duration: 0.9, delay: 0.15 }}
        >
          <span>
            © {new Date().getFullYear()} IMUL. All rights reserved.
          </span>

          <span>
            Designed & built by IMUL.
          </span>
        </motion.div>
      </div>
    </footer>
  );
}
