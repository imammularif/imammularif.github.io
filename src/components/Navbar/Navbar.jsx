
import "./Navbar.css";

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
  Clock3,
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
      "Hi! I'm Imammul Arif, an Informatics graduate with 1.5+ years of professional experience across Product Operations, Digital Banking Operations, and Technical Support.\n\nMy professional interests focus on data analysis, SQL, incident management, and technology operations. I enjoy investigating technical issues, analyzing data, improving operational processes, and ensuring reliable digital services.\n\nI'm currently open to opportunities where I can contribute my technical and analytical skills while continuing to grow professionally.",
  },
  {
    id: "experience",
    label: "Work Experience",
    answer:
      "I have professional experience at PLN Icon Plus and Bank Raya, working across technical support, IT operations, and digital banking operations.\n\nAt PLN Icon Plus (November 2023 - December 2024), I worked as a Technical Support Junior (L1). My responsibilities included handling operational and data-related incidents, performing SQL-based data validation and corrections, managing ITSM tickets, and supporting internal applications.\n\nKey contributions:\n• Handled 400+ operational and data-related incidents.\n• Maintained over 99% data accuracy through SQL validation and reporting.\n• Improved SQL query preparation processes, reducing manual work by approximately 20%.\n• Supported more than 100 FRAOnline users through application access and role-based access management.\n\nAt Bank Raya (June 2026 - September 2026), I worked in Product Operations - Digital Problem Management (L2), supporting digital banking and payment operations.\n\nKey contributions:\n• Handled 150+ operational incidents with a 96% resolution rate.\n• Supported QRIS, BI-FAST, Visa, fund transfers, e-wallets, and merchant settlement operations.\n• Performed transaction monitoring, investigation, and SQL-based data verification.\n• Coordinated incident follow-ups with internal teams and external payment partners.\n\nAcross both organizations, I handled 550+ incidents with an overall resolution rate above 95%.",
  },
  {
    id: "career",
    label: "Career Journey",
    answer:
      "My professional journey started in November 2023 at PLN Icon Plus, where I developed my foundation in Technical Support, SQL, ITSM, and operational data management.\n\nAfter completing my role in December 2024, I took a career break from January 2025 to May 2026, focusing on professional development, technical upskilling, and strengthening my project portfolio.\n\nIn June 2026, I continued my career at Bank Raya in Product Operations - Digital Problem Management, gaining further experience in digital banking, payment operations, and incident management.\n\nI'm now looking forward to my next professional opportunity, particularly in Product Operations, Data Analytics, SQL, and Technology Operations.",
  },
  {
    id: "skills",
    label: "Skills & Technologies",
    answer:
      "My main areas of expertise include:\n\n• Product Operations & Digital Incident Management\n• SQL Querying, Database Operations & Data Validation\n• Data Analysis, Reporting & Data Quality Management\n• Digital Banking, Payment & Transaction Operations\n• Application Support & Technical Troubleshooting\n• IT Service Management (ITSM) & Problem Management\n• Process Improvement, Automation & Technical Documentation\n\nTools & Technologies: PostgreSQL, Microsoft SQL Server, MySQL, Python, Excel, Grafana, DBeaver, Jira, Confluence, Git, React, and Next.js.",
  },
  {
    id: "projects",
    label: "Projects & Portfolio",
    answer:
      "I develop personal and academic projects to apply my knowledge of programming, databases, data processing, and modern web technologies.\n\nSome of my projects include:\n\n• TOPUPKU: A personal digital top-up web application prototype built with Next.js, TypeScript, Tailwind CSS, and Supabase.\n\n• Student Assessment Information System: An academic web application developed using PHP, MySQL, HTML, and CSS to manage student records, teacher access, and academic assessments.\n\n• Smart Attendance System: An academic project involving face recognition technology using Python, OpenCV, and the LBPH algorithm.\n\n• Lunar Exploration - Generative AI: A project exploring the application of Generative AI in a lunar exploration context.\n\nYou can explore my projects, technical documentation, and source code in the Projects section and on my GitHub profile.",
  },
  {
    id: "education",
    label: "Education & Certificates",
    answer:
      "I hold a Bachelor of Informatics degree (Sarjana Komputer / S.Kom.) from Universitas Teknologi Yogyakarta (UTY).\n\nI graduated in July 2023 with a GPA of 3.14/4.00, specializing in Intelligent Systems (Sistem Cerdas).\n\nMy academic background provided a foundation in programming, database management, information systems, software development, and intelligent systems.\n\nYou can explore my academic background and available credentials in the Education and Credentials sections of this portfolio.",
  },
  {
    id: "contact",
    label: "Contact Information",
    answer:
      "Thank you for your interest in my professional profile!\n\nI'm currently open to relevant full-time opportunities in Product Operations, Data Analytics, SQL, and Technology Operations.\n\nEmail: imammularif@gmail.com\nLinkedIn: linkedin.com/in/imammularif\nGitHub: github.com/imammularif\n\nFeel free to reach out for professional opportunities, collaborations, or discussions about technology and data. I'd be happy to connect!",
  },
];

function getWIBTime() {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Jakarta",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).format(new Date());
}

// AUDIO ENGINE
let sharedAudioContext = null;

function getAudioContext() {
  const AudioContextClass =
    window.AudioContext || window.webkitAudioContext;

  if (!AudioContextClass) return null;

  if (!sharedAudioContext || sharedAudioContext.state === "closed") {
    sharedAudioContext = new AudioContextClass();
  }

  return sharedAudioContext;
}

function playAskMeTone({
  startFrequency,
  endFrequency,
  volume,
  duration,
}) {
  try {
    const audioContext = getAudioContext();

    if (!audioContext) return;

    const playSound = () => {
      const oscillator = audioContext.createOscillator();
      const gain = audioContext.createGain();
      const now = audioContext.currentTime;

      oscillator.type = "sine";
      oscillator.frequency.setValueAtTime(startFrequency, now);
      oscillator.frequency.exponentialRampToValueAtTime(
        endFrequency,
        now + duration * 0.7
      );

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(
        volume,
        now + 0.015
      );
      gain.gain.exponentialRampToValueAtTime(
        0.0001,
        now + duration
      );

      oscillator.connect(gain);
      gain.connect(audioContext.destination);

      oscillator.start(now);
      oscillator.stop(now + duration + 0.01);
    };

    if (audioContext.state === "suspended") {
      audioContext.resume().then(playSound).catch(() => {
        // Audio playback may be blocked by browser policy.
      });
    } else {
      playSound();
    }
  } catch {
    // Audio is optional.
  }
}

function triggerAskMeFeedback() {
  const isMobile =
    window.matchMedia?.("(pointer: coarse)").matches ?? false;

  if (isMobile) {
    if ("vibrate" in navigator) navigator.vibrate(40);
    return;
  }

  playAskMeTone({
    startFrequency: 750,
    endFrequency: 1100,
    volume: 0.5,
    duration: 0.09,
  });
}

function triggerQuestionSound() {
  playAskMeTone({
    startFrequency: 780,
    endFrequency: 1050,
    volume: 0.35,
    duration: 0.08,
  });
}

function triggerAskMeCloseSound() {
  playAskMeTone({
    startFrequency: 850,
    endFrequency: 480,
    volume: 0.5,
    duration: 0.15,
  });
}

function triggerMessagePopSound() {
  playAskMeTone({
    startFrequency: 1000,
    endFrequency: 550,
    volume: 0.22,
    duration: 0.12,
  });
}

// TYPEWRITER
function TypewriterText({ text, speed = 7, onComplete }) {
  const [index, setIndex] = useState(0);
  const soundPlayedRef = useRef(false);
  const completionNotifiedRef = useRef(false);
  const onCompleteRef = useRef(onComplete);

  const characters = Array.from(text);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    if (index >= characters.length) {
      if (!completionNotifiedRef.current) {
        const timer = setTimeout(() => {
          completionNotifiedRef.current = true;
          onCompleteRef.current?.();
        }, 300);

        return () => clearTimeout(timer);
      }

      return;
    }

    if (index === 0 && !soundPlayedRef.current) {
      soundPlayedRef.current = true;
      triggerMessagePopSound();
    }

    const timer = setTimeout(() => {
      setIndex((previous) => previous + 1);
    }, speed);

    return () => clearTimeout(timer);
  }, [index, characters.length, speed]);

  return <>{characters.slice(0, index).join("")}</>;
}

export default function Navbar({ theme, toggleTheme }) {
  const [scrolled, setScrolled] = useState(false);
  const [showFloatingActions, setShowFloatingActions] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [wibTime, setWibTime] = useState(getWIBTime);
  const [activeSection, setActiveSection] = useState("home");

  // ASK ME STATE
  const [chatOpen, setChatOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState([]);
  const [chatStage, setChatStage] = useState("welcome");
  const [typing, setTyping] = useState(false);
  const [assistantTextComplete, setAssistantTextComplete] =
    useState(false);

  const chatBodyRef = useRef(null);
  const typingTimerRef = useRef(null);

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

  // SCROLL EFFECT
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;

      setScrolled(scrollPosition > 30);
      setShowFloatingActions(scrollPosition > 350);
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // ACTIVE SECTION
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
  }, [
    chatMessages,
    typing,
    chatStage,
    chatOpen,
    assistantTextComplete,
  ]);

  // CLEANUP
  useEffect(() => {
    return () => clearChatTimer();
  }, []);

  // ESCAPE KEY
  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === "Escape") {
        setMenuOpen(false);
        clearChatTimer();
        setTyping(false);
        setChatOpen(false);
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const closeMenu = (section) => {
    setMenuOpen(false);

    if (section) {
      setActiveSection(section);
    }
  };

  const handleBackToTop = () => {
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
    setActiveSection("home");
  };

  // CLOSE CHAT
  const closeChat = () => {
    triggerAskMeCloseSound();
    clearChatTimer();
    setTyping(false);
    setChatOpen(false);
  };

  // OPEN CHAT
  const openChat = () => {
    clearChatTimer();
    triggerAskMeFeedback();

    setChatMessages([]);
    setAssistantTextComplete(false);
    setChatStage("welcome");
    setTyping(true);
    setChatOpen(true);

    typingTimerRef.current = setTimeout(() => {
      setChatMessages([
        {
          id: Date.now(),
          sender: "assistant",
          text: "Hi there! 👋 Welcome to my portfolio. What would you like to know about me?",
        },
      ]);

      setTyping(false);
      setChatStage("topics");
      typingTimerRef.current = null;
    }, 650);
  };

  const handleAskMeToggle = () => {
    if (chatOpen) {
      closeChat();
    } else {
      openChat();
    }
  };

  // SELECT TOPIC
  const selectTopic = (topic) => {
    clearChatTimer();
    triggerQuestionSound();

    setAssistantTextComplete(false);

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
    }, 650);
  };

  // EXPLORE ANOTHER TOPIC
  const exploreAnotherTopic = () => {
    clearChatTimer();
    triggerQuestionSound();

    setAssistantTextComplete(false);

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

  // END CHAT
  const endChatSession = () => {
    clearChatTimer();
    triggerAskMeCloseSound();

    setAssistantTextComplete(false);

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
          text: "Thanks for visiting! Have a wonderful day. 👋",
        },
      ]);

      setTyping(false);

      typingTimerRef.current = setTimeout(() => {
        triggerAskMeCloseSound();
        setChatOpen(false);
        typingTimerRef.current = null;
      }, 2200);
    }, 650);
  };

  return (
    <>
      {/* MAIN NAVBAR */}
      <motion.header
        className={`navbar ${scrolled ? "navbar-scrolled" : ""}`}
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7 }}
      >
        <nav className="nav-container" aria-label="Main navigation">
          <a
            href="#home"
            className="nav-logo"
            onClick={() => closeMenu("home")}
            aria-label="Imammul Arif - Home"
          >
            <img
              src={
                theme === "dark"
                  ? "/logo-dark.png"
                  : "/logo-light.png"
              }
              alt="Imammul Arif"
              className="nav-logo-image"
            />
          </a>

          {/* DESKTOP NAVIGATION */}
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

          {/* NAV ACTIONS */}
          <div className="nav-actions">
            <div
              className="nav-clock"
              aria-label={`Current time ${wibTime} WIB`}
            >
              <span className="clock-icon">
                <Clock3 size={14} strokeWidth={2} />
              </span>

              <span className="clock-time">{wibTime}</span>

              <span className="clock-timezone">WIB</span>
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

              <button
                type="button"
                className={`floating-ask-button ${
                  chatOpen ? "chat-active" : ""
                }`}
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

      {/* ASK ME CHAT */}
      <AnimatePresence>
        {chatOpen && (
          <motion.section
            className={`ask-chat-window ${
              theme === "light" ? "ask-chat-light" : ""
            }`}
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

                  <motion.span
                    className="ask-chat-online"
                    animate={{
                      opacity: [1, 0.55, 1],
                      scale: [1, 1.25, 1],
                      boxShadow: [
                        "0 0 4px rgba(34,197,94,0.5)",
                        "0 0 12px rgba(34,197,94,0.95)",
                        "0 0 4px rgba(34,197,94,0.5)",
                      ],
                    }}
                    transition={{
                      duration: 1.8,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  />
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
              <div className="ask-chat-date">
                PORTFOLIO CONVERSATION
              </div>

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
                      {message.sender === "assistant" ? (
                        <TypewriterText
                          text={message.text}
                          speed={7}
                          onComplete={() =>
                            setAssistantTextComplete(true)
                          }
                        />
                      ) : (
                        message.text
                      )}
                    </div>
                  </div>
                </div>
              ))}

              {typing && (
                <div className="ask-chat-message assistant-message">
                  <div className="ask-message-avatar">
                    <MessageCircle size={13} />
                  </div>

                  <div
                    className="ask-typing-indicator"
                    aria-label="Typing"
                  >
                    <span />
                    <span />
                    <span />
                  </div>
                </div>
              )}

              {/* TOPIC OPTIONS */}
              {chatStage === "topics" &&
                !typing &&
                assistantTextComplete && (
                  <motion.div
                    className="ask-chat-options"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.3,
                      ease: "easeOut",
                    }}
                  >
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
                  </motion.div>
                )}

              {/* FOLLOW-UP OPTIONS */}
              {chatStage === "followup" &&
                !typing &&
                assistantTextComplete && (
                  <motion.div
                    className="ask-chat-options"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.3,
                      ease: "easeOut",
                    }}
                  >
                    <p>Anything else you'd like to know?</p>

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
                  </motion.div>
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
