import "./Contact.css";

import { useRef } from "react";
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

const contacts = [
  {
    icon: Mail,
    label: "Email",
    value: "imammularif@gmail.com",
    href: "mailto:imammularif@gmail.com",
  },
  {
    icon: BriefcaseBusiness,
    label: "LinkedIn",
    value: "linkedin.com/in/imammularif",
    href: "https://linkedin.com/in/imammularif",
  },
  {
    icon: GitBranch,
    label: "GitHub",
    value: "github.com/imammularif",
    href: "https://github.com/imammularif",
  },
];

export default function Contact() {
  const sectionRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // BACKGROUND PARALLAX
  const backgroundRaw = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? [0, 0] : [90, -90]
  );

  // CONTENT PARALLAX
  const contentRaw = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? [0, 0] : [45, -35]
  );

  // CONTACT CARDS PARALLAX
  const cardsRaw = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? [0, 0] : [55, -45]
  );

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
        <motion.div
          className="contact-content"
          style={{ y: contentY }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{
            once: true,
            amount: 0.2,
          }}
          transition={{
            opacity: {
              duration: 0.65,
              ease: "easeOut",
            },
          }}
        >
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

          <div className="contact-location">
            <MapPin size={17} />
            Open to Opportunities in Jakarta, Indonesia
          </div>

          {/* CONTACT LINKS */}
          <motion.div
            className="contact-links"
            style={{ y: cardsY }}
          >
            {contacts.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.a
                  href={item.href}
                  key={item.label}
                  target={
                    item.label === "Email" ? undefined : "_blank"
                  }
                  rel={
                    item.label === "Email"
                      ? undefined
                      : "noopener noreferrer"
                  }
                  className="contact-link-card"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{
                    once: true,
                    amount: 0.2,
                  }}
                  transition={{
                    opacity: {
                      duration: 0.5,
                      delay: index * 0.07,
                      ease: "easeOut",
                    },
                  }}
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
            href="mailto:imammularif@gmail.com?subject=Professional%20Opportunity"
            className="contact-primary-btn"
            whileHover={
              shouldReduceMotion
                ? undefined
                : { y: -4, scale: 1.02 }
            }
            whileTap={
              shouldReduceMotion
                ? undefined
                : { scale: 0.98 }
            }
          >
            Send Me an Email
            <ArrowUpRight size={18} />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
