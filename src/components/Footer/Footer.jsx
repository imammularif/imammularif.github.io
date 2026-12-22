
import "./Footer.css";
import useIsTouchDevice from "../../hooks/useIsTouchDevice";
import { getEmailLinkProps } from "../../utils/emailLink";

import {
  GitBranch,
  BriefcaseBusiness,
  Mail,
  ArrowUpRight,
} from "lucide-react";

import {
  motion,
  useReducedMotion,
} from "framer-motion";

/* =====================================================
   CUSTOM INSTAGRAM ICON
===================================================== */

const InstagramIcon = ({ size = 19 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" />
  </svg>
);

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
    name: "Instagram Profile",
    icon: InstagramIcon,
    href: "https://www.instagram.com/imammularf/",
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
  const isTouchDevice = useIsTouchDevice();
  const emailLinkProps = getEmailLinkProps(isTouchDevice);
  const currentYear = new Date().getFullYear();

  /* ========================================
     REVEAL ANIMATION
  ======================================== */

  const reveal = shouldReduceMotion
    ? {
        initial: false,
      }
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

  /* ========================================
     SOCIAL LINK ANIMATION
  ======================================== */

  const socialAnimation = shouldReduceMotion
    ? {
        initial: false,
        animate: { opacity: 1 },
        transition: { duration: 0 },
        whileHover: undefined,
      }
    : {
        initial: { opacity: 0 },
        whileInView: { opacity: 1 },
        viewport: {
          once: true,
          amount: 0.5,
        },
        transition: {
          duration: 0.8,
          ease: "easeOut",
        },
        whileHover: {
          y: -3,
          scale: 1.04,
        },
      };

  return (
    <footer className="footer-section">
      {/* AMBIENT BACKGROUND */}

      <div
        className="footer-ambient-glow"
        aria-hidden="true"
      />

      <div className="footer-container">

        {/* FOOTER TOP */}

        <motion.div
          className="footer-top"
          {...reveal}
        >
          {/* BRAND */}

          <a href="#home" className="footer-logo">
            <span className="logo-mark">
              A.
            </span>

            <span>
              IMAMMUL<span className="logo-accent">ARIF</span>
            </span>
          </a>

          {/* DESCRIPTION */}

          <p>
            Building reliable operations and practical
            solutions through data, technology, and
            continuous improvement.
          </p>

          {/* SOCIAL LINKS */}

          <div
            className="footer-socials"
            aria-label="Social media links"
          >
            {socialLinks.map((social) => {
              const Icon = social.icon;
              const isEmail = social.href.startsWith("mailto:");

              const linkProps = isEmail
                ? emailLinkProps
                : {
                    href: social.href,
                    target: social.external ? "_blank" : undefined,
                    rel: social.external
                      ? "noopener noreferrer"
                      : undefined,
                  };

              return (
                <motion.a
                  key={social.name}
                  className="footer-social-link"
                  {...linkProps}
                  aria-label={social.name}
                  title={social.name}
                  {...socialAnimation}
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
          transition={
            shouldReduceMotion
              ? { duration: 0 }
              : {
                  duration: 0.9,
                  delay: 0.1,
                }
          }
        >
          <span className="footer-divider-light" />
        </motion.div>

        {/* FOOTER BOTTOM */}

        <motion.div
          className="footer-bottom"
          {...reveal}
          transition={
            shouldReduceMotion
              ? { duration: 0 }
              : {
                  duration: 0.9,
                  delay: 0.15,
                }
          }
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
