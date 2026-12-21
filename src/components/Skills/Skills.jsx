
import { useRef, useEffect } from "react";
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

const proficiencyGroups = [
  {
    title: "Application Support & Incident Management",
    score: 85,
  },
  {
    title: "Digital Banking & Payment Operations",
    score: 80,
  },
  {
    title: "Database & SQL",
    score: 75,
  },
  {
    title: "Data Analytics & Processing",
    score: 75,
  },
  {
    title: "Product & Technical Collaboration",
    score: 78,
  },
  {
    title: "Data Quality & Validation",
    score: 82,
  },
  {
    title: "Technical Documentation & Process Improvement",
    score: 80,
  },
  {
    title: "Web Development & Prototyping",
    score: 70,
  },
];

const tools = [
  "PostgreSQL",
  "Microsoft SQL Server",
  "MySQL",
  "DBeaver",
  "Grafana",
  "Jira",
  "Confluence",
  "Python",
  "Microsoft Excel",
  "Google Looker Studio",
  "Figma",
  "Git & GitHub",
];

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
   ANIMATED SKILL PROFICIENCY ROW
======================================== */

function SkillProficiencyRow({
  item,
  index,
  shouldReduceMotion,
}) {
  const rowRef = useRef(null);
  const isInView = useInView(rowRef, {
    once: true,
    amount: 0.5,
  });

  const count = useMotionValue(
    shouldReduceMotion ? item.score : 0
  );

  const displayedScore = useTransform(
    count,
    (value) => `${Math.round(value)}%`
  );

  useEffect(() => {
    if (!isInView) return;

    if (shouldReduceMotion) {
      count.set(item.score);
      return;
    }

    const controls = animate(count, item.score, {
      duration: 1.2,
      delay: index * 0.12,
      ease: [0.22, 1, 0.36, 1],
    });

    return () => controls.stop();
  }, [
    isInView,
    shouldReduceMotion,
    item.score,
    index,
    count,
  ]);

  return (
    <div
      className="skill-proficiency-item"
      ref={rowRef}
    >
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
          initial={{
            width: shouldReduceMotion
              ? `${item.score}%`
              : "0%",
          }}
          whileInView={{
            width: `${item.score}%`,
          }}
          viewport={{
            once: true,
            amount: 0.5,
          }}
          transition={{
            duration: 1.2,
            delay: index * 0.12,
            ease: [0.22, 1, 0.36, 1],
          }}
        />
      </div>
    </div>
  );
}

export default function Skills() {
  const sectionRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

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

  return (
    <section
      className="skills-section"
      id="skills"
      ref={sectionRef}
    >
      <style>{`
        /* ========================================
           OVERALL SKILL PROFICIENCY
        ======================================== */

        .skill-proficiency {
          width: 100%;
          max-width: 100%;
          margin: 65px auto 75px;
          padding: 32px;
          border: 1px solid var(--border-color);
          border-radius: 20px;
          background: var(--bg-card);
          position: relative;
          overflow: hidden;
          transition:
            border-color 0.35s ease,
            box-shadow 0.35s ease,
            background 0.35s ease;
        }

        .skill-proficiency:hover {
          border-color: rgba(96, 165, 250, 0.55);
          box-shadow:
            0 12px 35px rgba(37, 99, 235, 0.08),
            0 0 18px rgba(59, 130, 246, 0.08);
        }

        .skill-proficiency-heading {
          margin-bottom: 30px;
        }

        .skill-proficiency-heading h3 {
          margin: 10px 0;
        }

        .skill-proficiency-heading p {
          margin: 0;
          color: var(--text-secondary);
        }

        .skill-proficiency-list {
          display: flex;
          flex-direction: column;
          gap: 23px;
        }

        .skill-proficiency-item {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .skill-proficiency-label {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
        }

        .skill-proficiency-label span:first-child {
          color: var(--text-primary);
          font-size: 0.92rem;
          font-weight: 500;
        }

        .skill-proficiency-value {
          color: var(--accent);
          font-size: 0.9rem;
          font-weight: 700;
          font-variant-numeric: tabular-nums;
        }

        .skill-proficiency-track {
          width: 100%;
          height: 8px;
          overflow: hidden;
          position: relative;
          border-radius: 50px;
          background: var(--border-color);
        }

        .skill-proficiency-fill {
          height: 100%;
          position: relative;
          overflow: hidden;
          border-radius: inherit;
          background: linear-gradient(
            90deg,
            #2563eb,
            #60a5fa
          );
          box-shadow: 0 0 10px rgba(59, 130, 246, 0.25);
        }

        /* MOVING LIGHT */
        .skill-proficiency-fill::after {
          content: "";
          position: absolute;
          inset: 0;
          width: 45%;
          background: linear-gradient(
            90deg,
            transparent,
            rgba(255, 255, 255, 0.8),
            transparent
          );
          transform: skewX(-20deg);
          animation: skillLightSweep 1.5s ease-in-out infinite;
        }

        @keyframes skillLightSweep {
          0% {
            left: -60%;
            opacity: 0;
          }

          20% {
            opacity: 1;
          }

          70% {
            opacity: 1;
          }

          100% {
            left: 130%;
            opacity: 0;
          }
        }

        /* GLOWING STAR AT BAR END */
        .skill-proficiency-fill::before {
          content: "";
          position: absolute;
          right: 0;
          top: 50%;
          width: 8px;
          height: 8px;
          border-radius: 50%;
          transform: translateY(-50%);
          background: #ffffff;
          box-shadow:
            0 0 5px #ffffff,
            0 0 10px #60a5fa,
            0 0 18px #3b82f6;
          z-index: 2;
          animation: skillStarTwinkle 1.8s ease-in-out infinite;
        }

        @keyframes skillStarTwinkle {
          0%, 100% {
            opacity: 0.65;
            box-shadow:
              0 0 4px #ffffff,
              0 0 8px #60a5fa,
              0 0 14px #3b82f6;
          }

          50% {
            opacity: 1;
            box-shadow:
              0 0 7px #ffffff,
              0 0 14px #60a5fa,
              0 0 24px #3b82f6;
          }
        }

        @media (max-width: 768px) {
          .skill-proficiency {
            padding: 24px 20px;
            margin: 45px auto 55px;
          }

          .skill-proficiency-label span:first-child {
            font-size: 0.82rem;
          }

          .skill-proficiency-list {
            gap: 20px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .skill-proficiency-fill::after,
          .skill-proficiency-fill::before {
            animation: none;
          }

          .skill-proficiency {
            transition: none;
          }
        }
      `}</style>

      {/* PARALLAX BACKGROUND */}
      <motion.div
        className="skills-parallax-layer"
        style={{ y: backgroundY }}
        aria-hidden="true"
      />

      <div className="skills-container">

        {/* SECTION HEADING */}
        <motion.div
          className="skills-heading"
          style={{ y: headingY }}
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: false,
            amount: 0.2,
          }}
        >
          <span className="section-eyebrow">
            MY EXPERTISE
          </span>

          <h2>
            Skills & <span>Competencies.</span>
          </h2>

          <p>
            Professional competencies and technical capabilities developed through hands-on experience in digital banking, telecommunications, product operations, data management, and continuous learning.
          </p>
        </motion.div>

        {/* CORE COMPETENCIES */}
        <motion.div
          className="skills-grid"
          style={{ y: cardsY }}
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: false,
            amount: 0.1,
          }}
        >
          {skillGroups.map((group, index) => {
            const Icon = group.icon;

            return (
              <motion.article
                className="skill-card"
                key={group.title}
                variants={fadeUp}
                whileHover={{
                  y: -7,
                  transition: {
                    duration: 0.25,
                  },
                }}
              >
                <div className="skill-card-heading">
                  <motion.div
                    className="skill-icon"
                    whileHover={{
                      scale: 1.12,
                      rotate: 8,
                    }}
                    transition={{
                      duration: 0.25,
                    }}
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
                      whileHover={{ y: -3 }}
                      transition={{
                        duration: 0.2,
                      }}
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </motion.div>

        {/* OVERALL SKILL PROFICIENCY */}
        <motion.div style={{ y: proficiencyY }}>
          <motion.div
            className="skill-proficiency"
            initial={
              shouldReduceMotion
                ? false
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
                A self-assessed overview of professional competencies and technical capabilities based on practical experience, project contributions, and continuous learning.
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

        {/* TOOLS & TECHNOLOGIES */}
        <motion.div
          className="tools-section"
          style={{ y: toolsY }}
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: false,
            amount: 0.15,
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
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{
              once: false,
              amount: 0.2,
            }}
          >
            {tools.map((tool) => (
              <motion.span
                key={tool}
                variants={fadeUp}
                whileHover={{
                  y: -5,
                  scale: 1.04,
                }}
                transition={{
                  duration: 0.2,
                }}
              >
                {tool}
              </motion.span>
            ))}
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
}
