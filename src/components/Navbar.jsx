
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Menu,
  X,
  ArrowUpRight,
  Sun,
  Moon,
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

  // NAVBAR SCROLL EFFECT
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };

    window.addEventListener("scroll", handleScroll);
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

  return (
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
  );
}
