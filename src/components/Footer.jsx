
import {
  GitBranch,
  BriefcaseBusiness,
  Mail,
  ArrowUpRight,
} from "lucide-react";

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
  return (
    <footer className="footer-section">
      <div className="footer-container">

        <div className="footer-top">
          <a href="#home" className="footer-logo">
            <span className="logo-mark">A.</span>
            <span>
              IMAMMUL<span className="logo-accent">ARIF</span>
            </span>
          </a>

          <p>
            Building digital experiences through data,
            technology, and continuous learning.
          </p>

          <div className="footer-socials">
            {socialLinks.map((social) => {
              const Icon = social.icon;

              return (
                <a
                  key={social.name}
                  href={social.href}
                  className="footer-social-link"
                  target={social.external ? "_blank" : undefined}
                  rel={social.external ? "noreferrer" : undefined}
                  aria-label={social.name}
                  title={social.name}
                >
                  <Icon size={19} strokeWidth={2} />

                  <span className="footer-social-tooltip">
                    {social.name}
                    {social.external && (
                      <ArrowUpRight size={13} />
                    )}
                  </span>
                </a>
              );
            })}
          </div>
        </div>

        <div className="footer-divider" />

        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} IMUL. All rights reserved.
          </span>

          <span>
            Designed & built by IMUL.
          </span>
        </div>

      </div>
    </footer>
  );
}
