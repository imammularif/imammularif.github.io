
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  ArrowUp,
  ArrowUpRight,
  Sun,
  Moon,
  MessageCircle,
  Send,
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

const topics = [
  {
    id: "about",
    label: "About Me",
    answer:
      "Hi! I'm Imammul Arif, an Informatics graduate and an IT professional with approximately 1.5 years of experience across Product Operations, Digital Banking Operations, and Technical Support.\n\nI have a strong interest in Product Operations, Data Analytics, and SQL. I enjoy investigating operational issues, working with data, improving processes, and supporting reliable digital services.\n\nMy professional focus is on turning data and technical insights into practical operational solutions. I'm continuously developing my analytical, technical, and problem-solving capabilities.",
  },
  {
    id: "experience",
    label: "Work Experience",
    answer:
      "I have professional experience in telecommunications and digital banking operations, with approximately 1.5 years of combined experience.\n\nAt PLN Icon Plus (PT Indonesia Comnets Plus), I worked as a Technical Support Junior (L1) from November 2023 to December 2024. My responsibilities included handling operational and data-related incidents, performing SQL-based data validation, supporting ITSM processes, and preparing operational reports.\n\nKey contributions:\n• Handled more than 400 operational and data-related incidents.\n• Achieved an incident resolution rate above 95%.\n• Maintained data accuracy above 99% through SQL validation and reporting.\n• Improved manual data-entry processes by 20% using Excel-generated bulk SQL INSERT queries.\n\nAt Bank Raya, I worked in Product Operations – Digital Problem Management from June to September 2026. I supported digital banking and payment operations, investigated transaction issues, performed database checks, and coordinated with internal teams and external partners.\n\nKey contributions:\n• Handled more than 150 operational incidents, with a 96% resolution rate.\n• Supported services involving QRIS, BI-FAST, Visa, transfers, e-wallets, and merchant settlements.\n• Conducted SQL-based validation and transaction investigations.\n• Supported operational monitoring, reconciliation procedures, and incident coordination with multiple partners.\n\nAcross both roles, I handled more than 550 incidents and developed practical experience in incident management, data validation, SQL, and digital operations.",
  },
  {
    id: "skills",
    label: "Skills & Technologies",
    answer:
      "My competencies cover eight areas of technical and operational work:\n\n1. Application Support & Incident Management\nIncident handling, technical troubleshooting, ITSM ticket management, system monitoring, root cause analysis, and incident resolution.\n\n2. Digital Banking & Payment Operations\nQRIS, BI-FAST, payment operations, transaction monitoring, transaction reconciliation, and partner coordination.\n\n3. Database & SQL\nSQL querying, JOINs, aggregations, PostgreSQL, MySQL, Microsoft SQL Server, and database management.\n\n4. Data Analytics & Processing\nData analysis, Python, data cleaning, data processing, data visualization, and Microsoft Excel.\n\n5. Product & Technical Collaboration\nProduct Operations, business analysis fundamentals, cross-functional coordination, Jira, Confluence, Git, and GitHub.\n\n6. Data Quality & Validation\nData quality management, SQL data validation, data integrity, transaction anomaly detection, and data accuracy monitoring.\n\n7. Technical Documentation & Process Improvement\nTechnical documentation, operational documentation, process improvement, ITSM documentation, and Excel-based SQL automation.\n\n8. Web Development & Prototyping\nHTML, CSS, JavaScript, React, Next.js, TypeScript, and Tailwind CSS.\n\nTools and technologies I have worked with include PostgreSQL, Microsoft SQL Server, MySQL, DBeaver, Grafana, Jira, Confluence, Python, Microsoft Excel, Google Looker Studio, Figma, and GitHub.",
  },
  {
    id: "projects",
    label: "Projects & Portfolio",
    answer:
      "I develop personal and academic projects to apply my technical knowledge and continuously improve my skills.\n\nTOPUPKU is one of my current personal projects. It is a digital top-up web application prototype built using Next.js, React, TypeScript, Tailwind CSS, and Supabase, with Midtrans Snap Sandbox for payment-flow experimentation.\n\nThe project explores user authentication, profile management, transaction flows, order history, and a responsive user interface. It is still a development project and is not a fully operational commercial service.\n\nI also maintain my personal portfolio, built to present my professional background, technical competencies, projects, and learning journey.\n\nYou can explore the available project details and repositories through the Projects section of this website and my GitHub profile.",
  },
  {
    id: "education",
    label: "Education & Certificates",
    answer:
      "I hold a Bachelor of Informatics degree (Sarjana Komputer / S.Kom.) from Universitas Teknologi Yogyakarta.\n\nEducation:\n• University: Universitas Teknologi Yogyakarta.\n• Degree: Bachelor of Informatics (S.Kom.).\n• Study period: September 2019 – July 2023.\n• GPA: 3.14 / 4.00.\n• Academic concentration: Intelligent Systems (Sistem Cerdas).\n\nMy academic background provided a foundation in programming, databases, information systems, and software development.\n\nI also continue developing my knowledge through independent learning and professional courses related to Data Analytics, Artificial Intelligence, Machine Learning, Programming, and Software Engineering.\n\nFor available certificates and credentials, please visit the Credentials section of this portfolio.",
  },
  {
    id: "contact",
    label: "Contact Information",
    answer:
      "Thank you for your interest in my profile!\n\nYou can reach me through the following channels:\n\nEmail: imammularif@gmail.com\nLinkedIn: linkedin.com/in/imammularif\nGitHub: github.com/imammularif\n\nI'm open to relevant professional opportunities, particularly in Product Operations, Data Analytics, SQL-related roles, and technology operations.\n\nFeel free to contact me for professional opportunities, collaboration, or discussions about technology and projects. I'd be happy to connect!",
  },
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

  // ASK ME CHAT STATE
  const [chatOpen, setChatOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState([]);
  const [chatStage, setChatStage] = useState("welcome");
  const [typing, setTyping] = useState(false);

  const chatBodyRef = useRef(null);
  const typingTimerRef = useRef(null);

  // CLEAR PENDING CHAT TIMER
  const clearChatTimer = () => {
    if (typingTimerRef.current !== null) {
      clearTimeout(typingTimerRef.current);
      typingTimerRef.current = null;
    }
  };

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

  // CHAT AUTO SCROLL
  useEffect(() => {
    if (chatBodyRef.current && chatOpen) {
      chatBodyRef.current.scrollTo({
        top: chatBodyRef.current.scrollHeight,
        behavior: "smooth",
      });
    }
  }, [chatMessages, typing, chatStage, chatOpen]);

  // CLEANUP CHAT TIMER ON UNMOUNT
  useEffect(() => {
    return () => {
      if (typingTimerRef.current !== null) {
        clearTimeout(typingTimerRef.current);
        typingTimerRef.current = null;
      }
    };
  }, []);

  // CLOSE MENU AND CHAT WITH ESCAPE
  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === "Escape") {
        setMenuOpen(false);

        if (typingTimerRef.current !== null) {
          clearTimeout(typingTimerRef.current);
          typingTimerRef.current = null;
        }

        setTyping(false);
        setChatOpen(false);
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  // CLOSE MENU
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

  // CLOSE ASK ME
  const closeChat = () => {
    clearChatTimer();
    setTyping(false);
    setChatOpen(false);
  };

  // OPEN AND RESET ASK ME SESSION
  const openChat = () => {
    clearChatTimer();

    setChatMessages([]);
    setChatStage("welcome");
    setTyping(true);
    setChatOpen(true);

    typingTimerRef.current = setTimeout(() => {
      setChatMessages([
        {
          id: Date.now(),
          sender: "assistant",
          text: "Hi there! 👋 Welcome to my portfolio. I'm here to help you learn more about my background, experience, skills, and projects.",
        },
      ]);

      setTyping(false);
      setChatStage("topics");
      typingTimerRef.current = null;
    }, 850);
  };

  // TOGGLE ASK ME CHAT
  const handleAskMeToggle = () => {
    if (chatOpen) {
      closeChat();
    } else {
      openChat();
    }
  };

  // SELECT A TOPIC
  const selectTopic = (topic) => {
    clearChatTimer();

    setChatMessages((previous) => [
      ...previous,
      {
        id: Date.now(),
        sender: "user",
        text: topic.label,
      },
    ]);

    setChatStage("answering");
    setTyping(true);

    typingTimerRef.current = setTimeout(() => {
      setChatMessages((previous) => [
        ...previous,
        {
          id: Date.now() + 1,
          sender: "assistant",
          text: topic.answer,
        },
      ]);

      setTyping(false);
      setChatStage("followup");
      typingTimerRef.current = null;
    }, 1000);
  };

  // EXPLORE ANOTHER TOPIC
  const exploreAnotherTopic = () => {
    clearChatTimer();

    setChatMessages((previous) => [
      ...previous,
      {
        id: Date.now(),
        sender: "user",
        text: "Yes, explore another topic",
      },
      {
        id: Date.now() + 1,
        sender: "assistant",
        text: "Of course! What else would you like to know?",
      },
    ]);

    setChatStage("topics");
  };

  // END CHAT SESSION
  const endChatSession = () => {
    clearChatTimer();

    setChatMessages((previous) => [
      ...previous,
      {
        id: Date.now(),
        sender: "user",
        text: "No, end this session",
      },
    ]);

    setChatStage("closing");
    setTyping(true);

    typingTimerRef.current = setTimeout(() => {
      setChatMessages((previous) => [
        ...previous,
        {
          id: Date.now() + 1,
          sender: "assistant",
          text: "Thank you for visiting my portfolio! It was great having you here. Feel free to explore the rest of my website. Have a wonderful day! 👋",
        },
      ]);

      setTyping(false);

      typingTimerRef.current = setTimeout(() => {
        setChatOpen(false);
        typingTimerRef.current = null;
      }, 2200);
    }, 900);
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

      {/* FLOATING ACTION DOCK */}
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
              {/* SNAKE LIGHT BORDER */}
              <svg
                className="floating-dock-snake-light"
                viewBox="0 0 100 60"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="dockSnakeGradient">
                    <stop offset="0%" stopColor="#2563eb" />
                    <stop offset="55%" stopColor="#06b6d4" />
                    <stop offset="100%" stopColor="#ffffff" />
                  </linearGradient>
                </defs>

                {/* Soft glow trail */}
                <rect
                  className="dock-snake-blur"
                  x="1"
                  y="1"
                  width="98"
                  height="58"
                  rx="13"
                  pathLength="300"
                  stroke="url(#dockSnakeGradient)"
                  strokeWidth="4"
                  strokeDasharray="42 258"
                  fill="none"
                />

                {/* Main moving light */}
                <rect
                  className="dock-snake-line"
                  x="1"
                  y="1"
                  width="98"
                  height="58"
                  rx="13"
                  pathLength="300"
                  stroke="url(#dockSnakeGradient)"
                  strokeWidth="1.8"
                  strokeDasharray="42 258"
                  fill="none"
                />
              </svg>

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

              {/* ASK ME */}
              <button
                type="button"
                className={`floating-ask-button ${chatOpen ? "chat-active" : ""}`}
                onClick={handleAskMeToggle}
                aria-label={
                  chatOpen
                    ? "Close Ask Me assistant"
                    : "Open Ask Me assistant"
                }
                title={chatOpen ? "Close Ask Me" : "Ask Me"}
                aria-expanded={chatOpen}
              >
                <span className="floating-ask-icon">
                  {chatOpen ? (
                    <X size={18} />
                  ) : (
                    <MessageCircle size={18} />
                  )}
                </span>

                <span className="floating-ask-label">
                  <strong>Ask Me</strong>
                  <small>
                    {chatOpen ? "Close Assistant" : "Portfolio Assistant"}
                  </small>
                </span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ASK ME CHAT POPUP */}
      <AnimatePresence>
        {chatOpen && (
          <motion.section
            className={`ask-chat-window ${theme === "light" ? "ask-chat-light" : ""}`}
            initial={{ opacity: 0, y: 25, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.94 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            role="dialog"
            aria-modal="false"
            aria-label="Ask Me portfolio assistant"
          >
            {/* CHAT HEADER */}
            <div className="ask-chat-header">
              <div className="ask-chat-profile">
                <div className="ask-chat-avatar">
                  <MessageCircle size={19} />
                  <span className="ask-chat-online" />
                </div>

                <div>
                  <strong>Ask Me</strong>
                  <small>Portfolio Assistant · Online</small>
                </div>
              </div>

              <button
                type="button"
                className="ask-chat-close"
                onClick={closeChat}
                aria-label="Close chat"
                title="Close"
              >
                <X size={19} />
              </button>
            </div>

            {/* CHAT MESSAGES */}
            <div className="ask-chat-body" ref={chatBodyRef}>
              <div className="ask-chat-date">PORTFOLIO CONVERSATION</div>

              {chatMessages.map((message) => (
                <div
                  key={message.id}
                  className={`ask-chat-message ${
                    message.sender === "user"
                      ? "user-message"
                      : "assistant-message"
                  }`}
                >
                  {message.sender === "assistant" && (
                    <div className="ask-message-avatar">
                      <MessageCircle size={13} />
                    </div>
                  )}

                  <div className="ask-message-content">
                    <div className="ask-message-bubble">
                      {message.text}
                    </div>
                  </div>
                </div>
              ))}

              {typing && (
                <div className="ask-chat-message assistant-message">
                  <div className="ask-message-avatar">
                    <MessageCircle size={13} />
                  </div>

                  <div className="ask-typing-indicator" aria-label="Typing">
                    <span />
                    <span />
                    <span />
                  </div>
                </div>
              )}

              {/* TOPIC SELECTION */}
              {chatStage === "topics" && !typing && (
                <div className="ask-chat-options">
                  <p>What would you like to know?</p>

                  <div className="ask-topic-list">
                    {topics.map((topic) => (
                      <button
                        key={topic.id}
                        type="button"
                        className="ask-topic-button"
                        onClick={() => selectTopic(topic)}
                      >
                        <span>{topic.label}</span>
                        <ArrowUpRight size={15} />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* FOLLOW-UP OPTIONS */}
              {chatStage === "followup" && !typing && (
                <div className="ask-chat-options">
                  <p>Would you like to know anything else?</p>

                  <div className="ask-followup-actions">
                    <button
                      type="button"
                      className="ask-followup-yes"
                      onClick={exploreAnotherTopic}
                    >
                      Yes, explore another topic
                    </button>

                    <button
                      type="button"
                      className="ask-followup-no"
                      onClick={endChatSession}
                    >
                      No, end this session
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* CHAT FOOTER */}
            <div className="ask-chat-footer">
              <span>
                <Send size={12} />
                Choose a topic to get started
              </span>
              <small>Powered by portfolio information</small>
            </div>
          </motion.section>
        )}
      </AnimatePresence>
    </>
  );
}
