
import "./Contact.css";

import { useRef } from "react";
import useIsTouchDevice from "../../hooks/useIsTouchDevice";
import { getEmailLinkProps } from "../../utils/emailLink";

import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useReducedMotion,
} from "framer-motion";

import {
  Mail,
  ArrowUpRight,
  MapPin,
  GitBranch,
  BriefcaseBusiness,
} from "lucide-react";

/* =====================================================
   CONTACT LINKS
===================================================== */

const contacts = [
  {
    icon: Mail,
    label: "Email",
    value: "imammularif@gmail.com",
    href: "mailto:imammularif@gmail.com",
    external: false,
  },
  {
    icon: BriefcaseBusiness,
    label: "LinkedIn",
    value: "linkedin.com/in/imammularif",
    href: "https://linkedin.com/in/imammularif",
    external: true,
  },
  {
    icon: GitBranch,
    label: "GitHub",
    value: "github.com/imammularif",
    href: "https://github.com/imammularif",
    external: true,
  },
];

/* =====================================================
   CONTACT COMPONENT
===================================================== */

export default function Contact() {
  const sectionRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();
  const isTouchDevice = useIsTouchDevice();
  const emailCardLink = getEmailLinkProps(isTouchDevice);
  const primaryEmailLink = getEmailLinkProps(
    isTouchDevice,
    "Professional Opportunity"
  );

  /* Scroll progress */

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  /* ========================================
     PARALLAX TRANSFORMS
  ======================================== */

  const backgroundRaw = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? [0, 0] : [90, -90]
  );

  const contentRaw = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? [0, 0] : [45, -35]
  );

  const cardsRaw = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? [0, 0] : [55, -45]
  );

  /* ========================================
     SPRING ANIMATIONS
  ======================================== */

  const backgroundY = useSpring(backgroundRaw, {
    stiffness: 45,
    damping: 22,
    mass: 0.5,
  });

  const contentY = useSpring(contentRaw, {
    stiffness: 60,
    damping: 22,
  });

  const cardsY = useSpring(cardsRaw, {
    stiffness: 50,
    damping: 22,
  });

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
          amount: 0.2,
        },
        transition: {
          duration: 0.65,
          ease: "easeOut",
        },
      };

  /* ========================================
     CARD ANIMATION
  ======================================== */

  const cardReveal = (index) =>
    shouldReduceMotion
      ? {
          initial: false,
          animate: { opacity: 1 },
          transition: { duration: 0 },
        }
      : {
          initial: { opacity: 0 },
          whileInView: { opacity: 1 },
          viewport: {
            once: true,
            amount: 0.2,
          },
          transition: {
            opacity: {
              duration: 0.5,
              delay: index * 0.07,
              ease: "easeOut",
            },
          },
        };

  /* ========================================
     RENDER
  ======================================== */

  return (
    <section
      className="contact-section"
      id="contact"
      ref={sectionRef}
    >
      {/* PARALLAX BACKGROUND */}

      <motion.div
        className="contact-parallax-layer"
        style={{ y: backgroundY }}
        aria-hidden="true"
      />

      <div className="contact-container">
        {/* CONTACT CONTENT */}

        <motion.div
          className="contact-content"
          style={{ y: contentY }}
          {...reveal}
        >
          {/* SECTION HEADING */}

          <span className="section-eyebrow">
            GET IN TOUCH
          </span>

          <h2>
            Let's Work <span>Together.</span>
          </h2>

          <p>
            I'm open to new professional opportunities
            and collaborations. Feel free to reach out
            if you would like to discuss a potential role
            or project.
          </p>

          {/* LOCATION */}

          <div className="contact-location">
            <MapPin size={17} />

            <span>
              Open to Opportunities in Jakarta, Indonesia
            </span>
          </div>

          {/* CONTACT LINKS */}

          <motion.div
            className="contact-links"
            style={{ y: cardsY }}
          >
            {contacts.map((item, index) => {
              const Icon = item.icon;
              const isEmail = item.label === "Email";
              const linkProps = isEmail
                ? emailCardLink
                : {
                    href: item.href,
                    target: item.external ? "_blank" : undefined,
                    rel: item.external
                      ? "noopener noreferrer"
                      : undefined,
                  };

              return (
                <motion.a
                  key={item.label}
                  className="contact-link-card"
                  {...linkProps}
                  aria-label={`${item.label}: ${item.value}`}
                  {...cardReveal(index)}
                >
                  <div className="contact-link-icon">
                    <Icon size={21} />
                  </div>

                  <div className="contact-link-info">
                    <span>{item.label}</span>
                    <strong>{item.value}</strong>
                  </div>

                  <ArrowUpRight size={18} />
                </motion.a>
              );
            })}
          </motion.div>

          {/* PRIMARY EMAIL BUTTON */}

          <motion.a
            {...primaryEmailLink}
            className="contact-primary-btn"
            whileHover={
              shouldReduceMotion
                ? undefined
                : {
                    y: -4,
                    scale: 1.02,
                  }
            }
            whileTap={
              shouldReduceMotion
                ? undefined
                : {
                    scale: 0.98,
                  }
            }
          >
            <span>Send Me an Email</span>
            <ArrowUpRight size={18} />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
