import { motion } from "framer-motion";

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
  return (
    <section className="contact-section" id="contact">
      <div className="contact-container">
        <motion.div
          className="contact-content"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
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
            Jakarta, Indonesia
          </div>

          <div className="contact-links">
            {contacts.map((item) => {
              const Icon = item.icon;

              return (
                <a
                  href={item.href}
                  key={item.label}
                  target={
                    item.label === "Email" ? undefined : "_blank"
                  }
                  rel={
                    item.label === "Email" ? undefined : "noreferrer"
                  }
                  className="contact-link-card"
                >
                  <div className="contact-link-icon">
                    <Icon size={21} />
                  </div>

                  <div className="contact-link-info">
                    <span>{item.label}</span>
                    <strong>{item.value}</strong>
                  </div>

                  <ArrowUpRight size={18} />
                </a>
              );
            })}
          </div>

          <a
            href="mailto:imammularif@gmail.com?subject=Professional%20Opportunity"
            className="contact-primary-btn"
          >
            Send Me an Email
            <ArrowUpRight size={18} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
