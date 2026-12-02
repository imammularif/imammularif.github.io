import {
  ArrowUp,
  GitBranch,
  BriefcaseBusiness,
  Mail,
} from "lucide-react";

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
            <a
              href="https://github.com/imammularif"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <GitBranch size={19} />
            </a>

            <a
              href="https://www.linkedin.com/in/imammularif/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <BriefcaseBusiness size={19} />
            </a>

            <a
              href="mailto:imammularif@gmail.com"
              aria-label="Email"
            >
              <Mail size={19} />
            </a>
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

          <a href="#home" className="footer-back-top">
            Back to Top <ArrowUp size={15} />
          </a>
        </div>

      </div>
    </footer>
  );
}
