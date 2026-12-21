
import "./Journey.css";

import { useRef, useState, useEffect } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useSpring,
  useReducedMotion,
} from "framer-motion";

import {
  MapPin,
  BadgeCheck,
} from "lucide-react";

/* ========================================
   JOURNEY DATA
======================================== */

const journey = [
  {
    type: "education",
    period: "2017 - 2019",
    title: "Senior High School",
    organization: "SMA Negeri 1 Dompu",
    location: "Dompu, West Nusa Tenggara, Indonesia",
    description:
      "Completed senior high school education in the Mathematics and Natural Sciences (MIPA) program, with an academic focus on mathematics.",
    details: [
      { type: "section", title: "Academic Information" },
      { type: "meta", label: "Major", value: "Mathematics and Natural Sciences (MIPA)" },
      { type: "meta", label: "Academic Focus", value: "Mathematics" },
      { type: "meta", label: "Education Level", value: "Senior High School" },
    ],
  },
  {
    type: "education",
    period: "September 2019 - July 2023",
    title: "Bachelor of Informatics",
    organization: "Universitas Teknologi Yogyakarta",
    location: "Sleman, Special Region of Yogyakarta, Indonesia",
    description:
      "Completed a Bachelor's degree in Informatics with a concentration in Intelligent Systems (Sistem Cerdas).",
    details: [
      { type: "section", title: "Academic Information" },
      { type: "meta", label: "Degree", value: "Bachelor of Informatics (S.Kom.)" },
      { type: "meta", label: "GPA", value: "3.14 / 4.00" },
      { type: "meta", label: "Concentration", value: "Intelligent Systems" },

      { type: "section", title: "Academic Projects" },
      {
        type: "project",
        label: "KP",
        title: "Student Assessment Website",
        description: "Contributed to the development of a student assessment website.",
        technologies: "PHP · MySQL · HTML · CSS",
      },
      {
        type: "project",
        label: "TA",
        title: "Smart Attendance System",
        description: "Face recognition-based attendance system using computer vision.",
        technologies: "Python · OpenCV · LBPH",
      },

      { type: "section", title: "Community Engagement" },
      {
        type: "experience",
        label: "Committee Member · January 2023",
        title:
          "Introduction to Digital Marketing to Foster Entrepreneurial Mindset in Grogol Tourism Village Community",
      },

      { type: "section", title: "Skills & Knowledge Gained" },
      {
        type: "skills",
        items: [
          "Python (Programming Language)",
          "MySQL",
          "Relational Database Management Systems (RDBMS)",
          "Figma (Software)",
          "WordPress",
          "User Interface & User Experience (UI/UX) Design",
        ],
      },
    ],
  },
  {
    type: "work",
    period: "November 2023 - December 2024",
    title: "Junior Technical Support (L1)",
    organization: "PT Indonesia Comnets Plus (PLN Icon Plus)",
    location: "South Jakarta, DKI Jakarta, Indonesia",
    description:
      "Provided technical support and operational data management by resolving data-related incidents, validating operational records, and supporting enterprise users across regional offices and units.",
    details: [
      { type: "section", title: "Key Contributions" },
      {
        type: "achievement",
        label: "400+ Incidents",
        title: "Operational Data & Technical Support",
        description: "Handled more than 400 operational data incidents and technical issues.",
      },
      {
        type: "achievement",
        label: "95%+ Resolution",
        title: "Incident Resolution",
        description: "Achieved an incident resolution rate above 95%.",
      },
      {
        type: "achievement",
        label: "20% Efficiency",
        title: "SQL Process Improvement",
        description:
          "Generated bulk SQL INSERT queries using Microsoft Excel, reducing manual processing time by 20%.",
      },
      {
        type: "achievement",
        label: "99%+ Accuracy",
        title: "Data Quality & Validation",
        description:
          "Maintained reporting data accuracy above 99% through SQL validation and verification.",
      },
      {
        type: "achievement",
        label: "100+ Users",
        title: "FRAOnline & Access Management",
        description:
          "Supported the migration of more than 100 users to FRAOnline and the implementation of Role-Based Access Control (RBAC).",
      },
    ],
  },
  {
    type: "career",
    period: "January 2025 - May 2026",
    title: "Career Break & Professional Development",
    organization: "Independent Learning",
    location: null,
    description:
      "A period focused on independent learning, technical skill development, and professional preparation for the next career opportunity.",
    details: [
      { type: "section", title: "Professional Development" },
      {
        type: "achievement",
        label: "SQL & Database",
        title: "Strengthened Technical Fundamentals",
        description:
          "Strengthened SQL and database fundamentals through independent learning and practice.",
      },
      {
        type: "achievement",
        label: "Data Analytics",
        title: "Analytical Skills Development",
        description: "Practiced data analytics and technical problem-solving.",
      },
      {
        type: "achievement",
        label: "Independent Projects",
        title: "Practical Learning",
        description: "Completed independent learning and development projects.",
      },
      {
        type: "achievement",
        label: "Career Preparation",
        title: "Professional Growth",
        description:
          "Prepared for continued professional growth and the next career opportunity.",
      },
    ],
  },
  {
    type: "work",
    period: "June 2026 - September 2026",
    title: "Product Operations - Digital Problem Management (Middle/L2)",
    organization: "PT Bank Raya Indonesia Tbk",
    location: "South Jakarta, DKI Jakarta, Indonesia",
    description:
      "Supported digital banking operations through incident management, transaction monitoring, payment troubleshooting, SQL-based data validation, and coordination with engineering teams and external partners.",
    details: [
      { type: "section", title: "Key Contributions" },
      {
        type: "achievement",
        label: "150+ Incidents",
        title: "Digital Banking Incident Management",
        description: "Handled more than 150 digital banking operational incidents.",
      },
      {
        type: "achievement",
        label: "96% Resolution",
        title: "Incident Resolution",
        description: "Achieved a 96% incident resolution rate.",
      },
      {
        type: "achievement",
        label: "Payment Operations",
        title: "Digital Payment Ecosystem",
        description:
          "Supported payment operations across QRIS, BI-FAST, interbank transfers, e-wallets, and merchant settlements.",
      },
      {
        type: "achievement",
        label: "SQL & Reconciliation",
        title: "Transaction Validation",
        description: "Performed transaction reconciliation and SQL-based data validation.",
      },
      {
        type: "achievement",
        label: "9+ Partners",
        title: "Cross-functional Collaboration",
        description:
          "Collaborated with engineering teams and external banking and payment partners using Grafana, Jira, Confluence, and database tools.",
      },
    ],
  },
];

const journeyGroups = [
  {
    id: "education",
    number: "01",
    label: "Education",
    count: "02",
    types: ["education"],
  },
  {
    id: "work",
    number: "02",
    label: "Work Experience",
    count: "02",
    types: ["work"],
  },
  {
    id: "career",
    number: "03",
    label: "Career Development",
    count: "01",
    types: ["career"],
  },
];

/* ========================================
   JOURNEY DETAILS
======================================== */

function JourneyDetails({ details }) {
  return (
    <ul className="journey-details">
      {details.map((detail, detailIndex) => {
        const key = `${detail.type}-${detailIndex}`;

        if (detail.type === "section") {
          return (
            <li className="journey-detail-section" key={key}>
              {detail.title}
            </li>
          );
        }

        if (detail.type === "meta") {
          return (
            <li className="journey-detail-meta" key={key}>
              <span>{detail.label}</span>
              <strong>{detail.value}</strong>
            </li>
          );
        }

        if (detail.type === "project") {
          return (
            <li className="journey-detail-project" key={key}>
              <div className="journey-detail-heading">
                <span className="journey-detail-tag">{detail.label}</span>
                <strong>{detail.title}</strong>
              </div>

              <p>{detail.description}</p>

              <span className="journey-detail-tech">
                {detail.technologies}
              </span>
            </li>
          );
        }

        if (detail.type === "experience") {
          return (
            <li className="journey-detail-experience" key={key}>
              <span className="journey-detail-tech">{detail.label}</span>
              <strong>{detail.title}</strong>
            </li>
          );
        }

        if (detail.type === "skills") {
          return (
            <li className="journey-detail-skills" key={key}>
              <div className="journey-skills-list">
                {detail.items.map((skill, index) => (
                  <span
                    className="journey-skill-item"
                    key={`${skill}-${index}`}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </li>
          );
        }

        if (detail.type === "achievement") {
          return (
            <li className="journey-detail-achievement" key={key}>
              <span className="journey-achievement-label">
                {detail.label}
              </span>

              <div>
                <strong>{detail.title}</strong>
                <p>{detail.description}</p>
              </div>
            </li>
          );
        }

        return null;
      })}
    </ul>
  );
}

/* ========================================
   JOURNEY SECTION
======================================== */

export default function Journey() {
  const sectionRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  const [activeGroup, setActiveGroup] = useState("work");

  /* ========================================
     RESPONSIVE MOTION DETECTION
  ======================================== */

  const [isMobile, setIsMobile] = useState(() => {
    return (
      typeof window !== "undefined" &&
      window.matchMedia("(max-width: 600px)").matches
    );
  });

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 600px)");

    const handleChange = (event) => {
      setIsMobile(event.matches);
    };

    mediaQuery.addEventListener("change", handleChange);

    return () => {
      mediaQuery.removeEventListener("change", handleChange);
    };
  }, []);

  const selectedGroup =
    journeyGroups.find((group) => group.id === activeGroup) ??
    journeyGroups[1];

  const filteredJourney = journey.filter((item) =>
    selectedGroup.types.includes(item.type)
  );

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  /* ========================================
     BACKGROUND PARALLAX — PRESERVED
  ======================================== */

  const backgroundRaw = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion || isMobile ? [0, 0] : [100, -100]
  );

  /* ========================================
     HEADING PARALLAX — PRESERVED
  ======================================== */

  const headingRaw = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion || isMobile ? [0, 0] : [40, -35]
  );

  /* ========================================
     CONTENT PARALLAX — PRESERVED
  ======================================== */

  const contentRaw = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion || isMobile ? [0, 0] : [55, -45]
  );

  const backgroundY = useSpring(backgroundRaw, {
    stiffness: 45,
    damping: 22,
    mass: 0.5,
  });

  const headingY = useSpring(headingRaw, {
    stiffness: 60,
    damping: 22,
  });

  const contentY = useSpring(contentRaw, {
    stiffness: 50,
    damping: 22,
  });

  /* ========================================
     FILTER GLOW POSITION
  ======================================== */

  const filterGlowAnimation = isMobile
    ? {
        x: 0,
        y: 35,
        opacity: 0.68,
      }
    : {
        x:
          activeGroup === "education"
            ? -230
            : activeGroup === "career"
              ? 230
              : 0,
        y:
          activeGroup === "education"
            ? -35
            : activeGroup === "career"
              ? 105
              : 35,
        opacity: activeGroup === "work" ? 0.78 : 0.68,
      };

  return (
    <section
      className="journey-section"
      id="journey"
      ref={sectionRef}
    >
      {/* ORIGINAL AMBIENT PARALLAX BACKGROUND */}

      <motion.div
        className="journey-parallax-layer"
        style={{ y: backgroundY }}
        aria-hidden="true"
      />

      {/* DYNAMIC FILTER GLOW */}

      <motion.div
        className="journey-filter-glow"
        aria-hidden="true"
        animate={filterGlowAnimation}
        transition={{
          type: "spring",
          stiffness: shouldReduceMotion ? 500 : 48,
          damping: shouldReduceMotion ? 45 : 20,
          mass: 0.8,
        }}
      />

      <div className="journey-container">
        {/* SECTION HEADING */}

        <motion.div
          className="journey-heading"
          style={{ y: headingY }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            duration: shouldReduceMotion ? 0 : 0.7,
            ease: "easeOut",
          }}
        >
          <span className="section-eyebrow">MY BACKGROUND</span>

          <h2>
            Career <span>Journey.</span>
          </h2>

          <p>
            My academic background and professional experiences that shaped my
            technical journey.
          </p>
        </motion.div>

        {/* CATEGORY FILTER */}

        <motion.div
          className="journey-filters"
          role="group"
          aria-label="Filter career journey by category"
        >
          {journeyGroups.map((group) => {
            const isActive = activeGroup === group.id;

            return (
              <motion.button
                key={group.id}
                type="button"
                className={`journey-filter ${isActive ? "active" : ""}`}
                onClick={() => setActiveGroup(group.id)}
                aria-pressed={isActive}
                whileHover={
                  shouldReduceMotion || isMobile
                    ? undefined
                    : { y: -3, scale: 1.025 }
                }
                whileTap={
                  shouldReduceMotion || isMobile
                    ? undefined
                    : { scale: 0.97 }
                }
                transition={{
                  type: "spring",
                  stiffness: 400,
                  damping: 24,
                }}
              >
                {isActive && (
                  <motion.span
                    className="journey-filter-indicator"
                    layoutId="journey-filter-indicator"
                    transition={{
                      type: "spring",
                      stiffness: 380,
                      damping: 32,
                    }}
                  />
                )}

                <span className="journey-filter-label">
                  {group.label}
                </span>

                <span className="journey-filter-count">
                  {group.count}
                </span>
              </motion.button>
            );
          })}
        </motion.div>

        {/* FILTERED JOURNEY CARDS */}

        <motion.div
          className="journey-list"
          style={{ y: contentY }}
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              className="journey-list-inner"
              key={activeGroup}
              initial={{
                opacity: 0,
                y: isMobile || shouldReduceMotion ? 0 : 12,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              exit={{
                opacity: 0,
                y: isMobile || shouldReduceMotion ? 0 : -8,
              }}
              transition={{
                duration:
                  isMobile || shouldReduceMotion ? 0.22 : 0.28,
                ease: "easeOut",
              }}
            >
              {filteredJourney.map((item, index) => (
                <motion.article
                  className="journey-card"
                  key={item.title}
                  layout={!isMobile}
                  initial={{
                    opacity: 0,
                    y: isMobile || shouldReduceMotion ? 0 : 14,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  transition={{
                    duration:
                      isMobile || shouldReduceMotion ? 0.22 : 0.35,
                    delay:
                      isMobile || shouldReduceMotion
                        ? 0
                        : index * 0.08,
                    ease: "easeOut",
                  }}
                >
                  <div className="journey-card-main">
                    <div className="journey-card-top">
                      <span className="journey-card-type">
                        {selectedGroup.label}
                      </span>

                      <span className="journey-period">
                        {item.period}
                      </span>
                    </div>

                    <div className="journey-card-heading">
                      <div className="journey-card-title">
                        <div className="journey-title-row">
                          <h3>{item.title}</h3>

                          {(item.type === "work" ||
                            item.type === "education") && (
                            <BadgeCheck
                              size={18}
                              className="journey-verified-icon"
                              aria-label="Verified background"
                            />
                          )}
                        </div>

                        <div className="journey-organization">
                          <h4>{item.organization}</h4>
                        </div>

                        {item.location && (
                          <span className="journey-location">
                            <MapPin
                              size={13}
                              aria-hidden="true"
                            />
                            {item.location}
                          </span>
                        )}
                      </div>
                    </div>

                    <p className="journey-description">
                      {item.description}
                    </p>

                    <JourneyDetails details={item.details} />
                  </div>
                </motion.article>
              ))}
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
