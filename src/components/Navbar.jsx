
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  X,
  ArrowUp,
  ArrowUpRight,
  Sun,
  Moon,
  MessageCircle,
} from "lucide-react";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Journey", href: "#journey" },
  { name: "Credentials", href: "#certificates" },
  { name: "Beyond", href: "#beyond" },
  { name: "Contact", href: "#contact" },
];

function getWIBTime() {
  return new Intl.DateTimeFormat("id-ID", {
    timeZone: "Asia/Jakarta",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).format(new Date());
}

export default function Navbar({ theme, toggleTheme }) {
  const [scrolled, setScrolled] = useState(false);
  const [showFloatingActions, setShowFloatingActions] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [wibTime, setWibTime] = useState(getWIBTime());
  const [activeSection, setActiveSection] = useState("home");

  // LIVE WIB CLOCK
  useEffect(() => {
    const timer = setInterval(() => {
      setWibTime(getWIBTime());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // NAVBAR AND FLOATING ACTIONS SCROLL EFFECT
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;

      setScrolled(scrollPosition > 30);
      setShowFloatingActions(scrollPosition > 350);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // ACTIVE SECTION OBSERVER
  useEffect(() => {
    const sections = navLinks
      .map((link) => document.querySelector(link.href))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-30% 0px -60% 0px",
        threshold: 0,
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  // CLOSE MENU WITH ESCAPE
  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const closeMenu = (section) => {
    setMenuOpen(false);

    if (section) {
      setActiveSection(section);
    }
  };

  // BACK TO TOP
  const handleBackToTop = () => {
    setMenuOpen(false);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });

    setActiveSection("home");
  };

  return (
    <>
      <motion.header
        className={`navbar ${scrolled ? "navbar-scrolled" : ""}`}
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7 }}
      >
        <nav className="nav-container" aria-label="Main navigation">

          {/* BRAND */}
          <a
            href="#home"
            className="nav-logo"
            onClick={() => closeMenu("home")}
            aria-label="Imammul Arif - Home"
          >
            IMAMMUL<span className="logo-accent"> ARIF</span>
          </a>

          {/* NAVIGATION */}
          <div
            className={`nav-links ${menuOpen ? "active" : ""}`}
            id="primary-navigation"
          >
            {navLinks.map((link) => {
              const sectionId = link.href.slice(1);
              const isActive = activeSection === sectionId;

              return (
                <a
                  key={link.name}
                  href={link.href}
                  className={isActive ? "active" : ""}
                  aria-current={isActive ? "location" : undefined}
                  onClick={() => closeMenu(sectionId)}
                >
                  <span className="nav-link-label">{link.name}</span>

                  {isActive && (
                    <motion.span
                      className="nav-active-indicator"
                      layoutId="nav-active-indicator"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 28,
                      }}
                    >
                      <span className="nav-active-dot" />
                      <span className="nav-active-line" />
                    </motion.span>
                  )}
                </a>
              );
            })}
          </div>

          {/* ACTIONS */}
          <div className="nav-actions">
            <div
              className="nav-clock"
              aria-label={`Current time ${wibTime} WIB`}
            >
              <span className="clock-dot" />
              <span>{wibTime}</span>
              <small>WIB</small>
            </div>

            <button
              type="button"
              className="nav-theme-toggle"
              onClick={toggleTheme}
              aria-label={
                theme === "dark"
                  ? "Switch to light mode"
                  : "Switch to dark mode"
              }
              title={theme === "dark" ? "Light Mode" : "Dark Mode"}
            >
              {theme === "dark" ? (
                <Sun size={19} />
              ) : (
                <Moon size={19} />
              )}
            </button>

            <a
              href="#contact"
              className="nav-cta"
              onClick={() => closeMenu("contact")}
            >
              Let's Talk <ArrowUpRight size={16} />
            </a>
          </div>

          {/* MOBILE MENU TOGGLE */}
          <button
            type="button"
            className="nav-toggle"
            onClick={() => setMenuOpen((current) => !current)}
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
          >
            <span className="menu-icon">
              <motion.span
                animate={
                  menuOpen
                    ? { rotate: 45, y: 7 }
                    : { rotate: 0, y: 0 }
                }
              />
              <motion.span
                animate={
                  menuOpen
                    ? { opacity: 0, x: -8 }
                    : { opacity: 1, x: 0 }
                }
              />
              <motion.span
                animate={
                  menuOpen
                    ? { rotate: -45, y: -7 }
                    : { rotate: 0, y: 0 }
                }
              />
            </span>
          </button>

        </nav>
      </motion.header>

      {/* ========================================
          FLOATING ACTION DOCK
      ======================================== */}

      <AnimatePresence>
        {showFloatingActions && (
          <motion.div
            className="floating-navigation"
            initial={{ opacity: 0, y: 25, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 25, scale: 0.9 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
          >
            <div className="floating-navigation-dock">

              {/* BACK TO TOP */}
              <button
                type="button"
                className="floating-action-button back-to-top-button"
                onClick={handleBackToTop}
                aria-label="Back to top"
                title="Back to Top"
              >
                <ArrowUp size={20} strokeWidth={2.3} />
              </button>

              <span className="floating-dock-divider" />

              {/* ASK ME - COMING SOON */}
              <button
                type="button"
                className="floating-ask-button"
                disabled
                aria-label="Ask Me - Coming Soon"
                title="Ask Me - Coming Soon"
              >
                <span className="floating-ask-icon">
                  <MessageCircle size={18} />
                </span>

                <span className="floating-ask-label">
                  <strong>Ask Me</strong>
                  <small>Coming Soon</small>
                </span>
              </button>

            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
