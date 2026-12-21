
import { useRef, useEffect, useState } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useReducedMotion,
  useMotionValue,
  useInView,
  animate,
} from "framer-motion";

import {
  Database,
  ChartNoAxesCombined,
  Workflow,
  Code2,
  Wrench,
  ShieldCheck,
  FileText,
  PanelsTopLeft,
} from "lucide-react";

import "./Skills.css";

/* ========================================
   CORE SKILL GROUPS
======================================== */

const skillGroups = [
  {
    title: "Application Support & Incident Management",
    icon: Wrench,
    description:
      "Managing application incidents, investigating technical issues, performing troubleshooting, and maintaining service reliability through structured incident resolution.",
    skills: [
      "Incident Management",
      "Technical Troubleshooting",
      "ITSM & Ticket Management",
      "System Monitoring",
      "Root Cause Analysis",
      "Incident Resolution",
    ],
  },
  {
    title: "Digital Banking & Payment Operations",
    icon: Workflow,
    description:
      "Managing digital banking operational issues, monitoring payment transactions, coordinating with payment partners, and supporting transaction reconciliation.",
    skills: [
      "QRIS & BI-FAST",
      "Payment Operations",
      "Transaction Monitoring",
      "Transaction Reconciliation",
      "Partner Coordination",
    ],
  },
  {
    title: "Database & SQL",
    icon: Database,
    description:
      "Using SQL and relational databases to retrieve, investigate, and analyze operational data to support accurate reporting and technical problem-solving.",
    skills: [
      "SQL Querying",
      "SQL JOINs & Aggregations",
      "PostgreSQL",
      "MySQL",
      "Microsoft SQL Server",
      "Database Management",
    ],
  },
  {
    title: "Data Analytics & Processing",
    icon: ChartNoAxesCombined,
    description:
      "Transforming raw and structured data through cleaning, processing, and analysis to identify patterns, generate insights, and support data-driven decisions.",
    skills: [
      "Data Analysis",
      "Python",
      "Data Cleaning",
      "Data Processing",
      "Data Visualization",
      "Microsoft Excel",
    ],
  },
  {
    title: "Product & Technical Collaboration",
    icon: Code2,
    description:
      "Bridging technical and business workflows through operational analysis, issue tracking, and cross-functional coordination.",
    skills: [
      "Product Operations",
      "Business Analysis Fundamentals",
      "Cross-functional Coordination",
      "Jira & Confluence",
      "Git & GitHub",
    ],
  },
  {
    title: "Data Quality & Validation",
    icon: ShieldCheck,
    description:
      "Maintaining data accuracy and integrity through SQL-based validation, transaction analysis, anomaly identification, and operational data verification.",
    skills: [
      "Data Quality Management",
      "SQL Data Validation",
      "Data Integrity",
      "Transaction Anomaly Detection",
      "Data Accuracy Monitoring",
    ],
  },
  {
    title: "Technical Documentation & Process Improvement",
    icon: FileText,
    description:
      "Improving operational workflows through technical documentation, process standardization, reporting, and automation of repetitive tasks.",
    skills: [
      "Technical Documentation",
      "Operational Documentation",
      "Process Improvement",
      "ITSM Documentation",
      "Excel-based SQL Automation",
    ],
  },
  {
    title: "Web Development & Prototyping",
    icon: PanelsTopLeft,
    description:
      "Building responsive web interfaces and functional application prototypes using modern frontend technologies and development tools.",
    skills: [
      "HTML & CSS",
      "JavaScript",
      "React",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
    ],
  },
];

/* ========================================
   PROFICIENCY DATA
======================================== */

const proficiencyGroups = [
  { title: "Application Support & Incident Management", score: 85 },
  { title: "Digital Banking & Payment Operations", score: 80 },
  { title: "Database & SQL", score: 75 },
  { title: "Data Analytics & Processing", score: 75 },
  { title: "Product & Technical Collaboration", score: 78 },
  { title: "Data Quality & Validation", score: 82 },
  { title: "Technical Documentation & Process Improvement", score: 80 },
  { title: "Web Development & Prototyping", score: 70 },
];

/* ========================================
   TOOLS & TECHNOLOGIES
======================================== */

const tools = [
  { name: "PostgreSQL", slug: "postgresql", color: "4169E1" },
  { name: "Microsoft SQL Server", slug: "microsoftsqlserver", color: "CC2927" },
  { name: "MySQL", slug: "mysql", color: "4479A1" },
  { name: "DBeaver", slug: "dbeaver", color: "382923" },
  { name: "Grafana", slug: "grafana", color: "F46800" },
  { name: "Jira", slug: "jira", color: "2684FF" },
  { name: "Confluence", slug: "confluence", color: "1868DB" },
  { name: "Python", slug: "python", color: "3776AB" },
  { name: "Microsoft Excel", slug: "microsoftexcel", color: "217346" },
  { name: "Google Looker Studio", slug: "looker", color: "4285F4" },
  { name: "Figma", slug: "figma", color: "F24E1E" },
  { name: "Git & GitHub", slug: "github", color: "FFFFFF" },
];

/* ========================================
   DESKTOP ANIMATION VARIANTS
======================================== */

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 35,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: "easeOut",
    },
  },
};

const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

/* ========================================
   MOBILE FADE-ONLY VARIANTS
======================================== */

const mobileFade = {
  hidden: {
    opacity: 0,
  },
  visible: {
    opacity: 1,
    transition: {
      duration: 0.55,
      ease: "easeOut",
    },
  },
};

const mobileFadeContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0,
    },
  },
};

/* ========================================
   ANIMATED SKILL PROFICIENCY ROW
   Smooth transform-based progress animation
======================================== */

function SkillProficiencyRow({
  item,
  index,
  shouldReduceMotion,
}) {
  const rowRef = useRef(null);

  const isInView = useInView(rowRef, {
    once: true,
    amount: 0.35,
  });

  // Numeric counter
  const count = useMotionValue(
    shouldReduceMotion ? item.score : 0
  );

  const displayedScore = useTransform(
    count,
    (value) => `${Math.round(value)}%`
  );

  // Progress value: 0 to 1
  const fillProgress = useMotionValue(
    shouldReduceMotion ? 1 : 0
  );

  useEffect(() => {
    if (!isInView) return;

    if (shouldReduceMotion) {
      count.set(item.score);
      fillProgress.set(1);
      return;
    }

    const delay = index * 0.09;

    // Animate percentage counter
    const counterAnimation = animate(
      count,
      item.score,
      {
        duration: 1.25,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }
    );

    // Animate progress using transform value
    const progressAnimation = animate(
      fillProgress,
      item.score / 100,
      {
        duration: 1.45,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }
    );

    return () => {
      counterAnimation.stop();
      progressAnimation.stop();
    };
  }, [
    isInView,
    shouldReduceMotion,
    item.score,
    index,
    count,
    fillProgress,
  ]);

  return (
    <div className="skill-proficiency-item" ref={rowRef}>
      <div className="skill-proficiency-label">
        <span>{item.title}</span>

        <motion.span className="skill-proficiency-value">
          {displayedScore}
        </motion.span>
      </div>

      <div
        className="skill-proficiency-track"
        role="progressbar"
        aria-label={item.title}
        aria-valuenow={item.score}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <motion.div
          className="skill-proficiency-fill"
          style={{
            scaleX: fillProgress,
            transformOrigin: "left center",
          }}
        />
      </div>
    </div>
  );
}

/* ========================================
   TOOLS BRAND ICON
======================================== */

function ToolBrandIcon({ tool }) {
  const [imageFailed, setImageFailed] = useState(false);

  const iconUrl = `https://cdn.simpleicons.org/${tool.slug}/${tool.color}`;
  const isGitHub = tool.slug === "github";

  return (
    <span
      className={`tool-icon-wrapper ${
        isGitHub ? "github-icon-wrapper" : ""
      }`}
    >
      {!imageFailed ? (
        <img
          src={iconUrl}
          alt=""
          className={`tool-brand-icon ${
            isGitHub ? "github-brand-icon" : ""
          }`}
          loading="lazy"
          onError={() => setImageFailed(true)}
        />
      ) : (
        <span className="tool-icon-fallback">
          {tool.name.charAt(0)}
        </span>
      )}
    </span>
  );
}

/* ========================================
   SKILLS SECTION
======================================== */

export default function Skills() {
  const sectionRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  /* ========================================
     DETECT MOBILE VIEWPORT
  ======================================== */

  const [isMobile, setIsMobile] = useState(() => {
    if (typeof window === "undefined") return false;

    return window.matchMedia("(max-width: 768px)").matches;
  });

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 768px)");

    const handleViewportChange = (event) => {
      setIsMobile(event.matches);
    };

    setIsMobile(mediaQuery.matches);

    mediaQuery.addEventListener("change", handleViewportChange);

    return () => {
      mediaQuery.removeEventListener(
        "change",
        handleViewportChange
      );
    };
  }, []);

  /* ========================================
     PARALLAX SCROLL
  ======================================== */

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const backgroundRaw = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? [0, 0] : [100, -100]
  );

  const headingRaw = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? [0, 0] : [45, -40]
  );

  const cardsRaw = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? [0, 0] : [35, -35]
  );

  const proficiencyRaw = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? [0, 0] : [50, -50]
  );

  const toolsRaw = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? [0, 0] : [65, -55]
  );

  /* ========================================
     DESKTOP SPRING MOVEMENT
  ======================================== */

  const backgroundY = useSpring(backgroundRaw, {
    stiffness: 45,
    damping: 22,
    mass: 0.5,
  });

  const headingY = useSpring(headingRaw, {
    stiffness: 65,
    damping: 22,
  });

  const cardsY = useSpring(cardsRaw, {
    stiffness: 55,
    damping: 22,
  });

  const proficiencyY = useSpring(proficiencyRaw, {
    stiffness: 50,
    damping: 22,
  });

  const toolsY = useSpring(toolsRaw, {
    stiffness: 50,
    damping: 22,
  });

  /* ========================================
     RESPONSIVE ANIMATION SETTINGS
  ======================================== */

  const revealVariant = isMobile ? mobileFade : fadeUp;

  const containerVariant = isMobile
    ? mobileFadeContainer
    : staggerContainer;

  const revealViewport = {
    once: isMobile,
    amount: isMobile ? 0.08 : 0.2,
  };

  const parallaxStyle = (desktopValue) => ({
    y: isMobile ? 0 : desktopValue,
  });

  return (
    <section
      className={`skills-section ${
        isMobile ? "skills-mobile-mode" : ""
      }`}
      id="skills"
      ref={sectionRef}
    >
      {/* ========================================
          PARALLAX BACKGROUND
      ======================================== */}

      <motion.div
        className="skills-parallax-layer"
        style={parallaxStyle(backgroundY)}
        aria-hidden="true"
      />

      <div className="skills-container">
        {/* ========================================
            SECTION HEADING
        ======================================== */}

        <motion.div
          className="skills-heading"
          style={parallaxStyle(headingY)}
          variants={revealVariant}
          initial="hidden"
          whileInView="visible"
          viewport={revealViewport}
        >
          <span className="section-eyebrow">
            MY EXPERTISE
          </span>

          <h2>
            Skills & <span>Competencies.</span>
          </h2>

          <p>
            Professional competencies and technical capabilities
            developed through hands-on experience in digital banking,
            telecommunications, product operations, data management,
            and continuous learning.
          </p>
        </motion.div>

        {/* ========================================
            CORE COMPETENCIES
        ======================================== */}

        <motion.div
          className="skills-grid"
          style={parallaxStyle(cardsY)}
          variants={containerVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: isMobile,
            amount: isMobile ? 0.03 : 0.1,
          }}
        >
          {skillGroups.map((group, index) => {
            const Icon = group.icon;

            return (
              <motion.article
                className="skill-card"
                key={group.title}
                variants={revealVariant}
                whileHover={
                  isMobile || shouldReduceMotion
                    ? undefined
                    : {
                        y: -7,
                        transition: { duration: 0.25 },
                      }
                }
              >
                <div className="skill-card-heading">
                  <motion.div
                    className="skill-icon"
                    whileHover={
                      isMobile || shouldReduceMotion
                        ? undefined
                        : {
                            scale: 1.12,
                            rotate: 8,
                          }
                    }
                    transition={{ duration: 0.25 }}
                  >
                    <Icon size={22} />
                  </motion.div>

                  <div>
                    <span className="skill-number">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <h3>{group.title}</h3>
                  </div>
                </div>

                <p className="skill-description">
                  {group.description}
                </p>

                <div className="skill-tags">
                  {group.skills.map((skill) => (
                    <motion.span
                      key={skill}
                      whileHover={
                        isMobile || shouldReduceMotion
                          ? undefined
                          : { y: -3 }
                      }
                      transition={{ duration: 0.2 }}
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </motion.div>

        {/* ========================================
            OVERALL SKILL PROFICIENCY
        ======================================== */}

        <motion.div style={parallaxStyle(proficiencyY)}>
          <motion.div
            className="skill-proficiency"
            initial={
              shouldReduceMotion
                ? false
                : isMobile
                  ? { opacity: 0 }
                  : { opacity: 0, y: 30 }
            }
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
              amount: 0.2,
            }}
            transition={{
              duration: 0.7,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <div className="skill-proficiency-heading">
              <span className="section-eyebrow">
                SKILL OVERVIEW
              </span>

              <h3>
                Overall Skill <span>Proficiency.</span>
              </h3>

              <p>
                A self-assessed overview of professional competencies
                and technical capabilities based on practical
                experience, project contributions, and continuous
                learning.
              </p>
            </div>

            <div className="skill-proficiency-list">
              {proficiencyGroups.map((item, index) => (
                <SkillProficiencyRow
                  key={item.title}
                  item={item}
                  index={index}
                  shouldReduceMotion={shouldReduceMotion}
                />
              ))}
            </div>
          </motion.div>
        </motion.div>

        {/* ========================================
            TOOLS & TECHNOLOGIES
        ======================================== */}

        <motion.div
          className="tools-section"
          style={parallaxStyle(toolsY)}
          variants={revealVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: isMobile,
            amount: isMobile ? 0.08 : 0.15,
          }}
        >
          <div className="tools-heading">
            <span className="section-eyebrow">
              MY TECH STACK
            </span>

            <h3>
              Tools & <span>Technologies.</span>
            </h3>

            <p>
              Technologies, database platforms, and productivity tools
              used across professional operations, data analysis,
              and development projects.
            </p>
          </div>

          <motion.div
            className="tools-list"
            variants={containerVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{
              once: isMobile,
              amount: isMobile ? 0.05 : 0.2,
            }}
          >
            {tools.map((tool) => (
              <motion.span
                className="tool-item"
                key={tool.name}
                variants={revealVariant}
                whileHover={
                  isMobile || shouldReduceMotion
                    ? undefined
                    : {
                        y: -5,
                        scale: 1.04,
                      }
                }
                transition={{ duration: 0.2 }}
              >
                <ToolBrandIcon tool={tool} />

                <span className="tool-name">
                  {tool.name}
                </span>
              </motion.span>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}


