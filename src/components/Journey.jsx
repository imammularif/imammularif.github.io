
import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useReducedMotion,
} from "framer-motion";

import {
  GraduationCap,
  BriefcaseBusiness,
  BookOpen,
  MapPin,
  BadgeCheck,
} from "lucide-react";

// ==========================================
// JOURNEY DATA
// ==========================================

const journey = [
  // ----------------------------------------
  // SMA
  // ----------------------------------------
  {
    type: "education",
    logo: `${import.meta.env.BASE_URL}IMG/EDUCATION/sma-negeri-1-dompu.png`,
    period: "2017 - 2019",
    title: "Senior High School",
    organization: "SMA Negeri 1 Dompu",
    location: "Dompu, West Nusa Tenggara, Indonesia",
    description:
      "Completed senior high school education in the Mathematics and Natural Sciences (MIPA) program, with an academic focus on mathematics.",
    details: [
      {
        type: "section",
        title: "Academic Information",
      },
      {
        type: "meta",
        label: "Major",
        value: "Mathematics and Natural Sciences (MIPA)",
      },
      {
        type: "meta",
        label: "Academic Focus",
        value: "Mathematics",
      },
      {
        type: "meta",
        label: "Education Level",
        value: "Senior High School",
      },
    ],
  },

  // ----------------------------------------
  // UNIVERSITAS TEKNOLOGI YOGYAKARTA
  // ----------------------------------------
  {
    type: "education",
    logo: `${import.meta.env.BASE_URL}IMG/EDUCATION/uty.png`,
    period: "September 2019 - July 2023",
    title: "Bachelor of Informatics",
    organization: "Universitas Teknologi Yogyakarta",
    location: "Sleman, Special Region of Yogyakarta, Indonesia",
    description:
      "Completed a Bachelor's degree in Informatics with a concentration in Intelligent Systems (Sistem Cerdas).",
    details: [
      {
        type: "section",
        title: "Academic Information",
      },
      {
        type: "meta",
        label: "Degree",
        value: "Bachelor of Informatics (S.Kom.)",
      },
      {
        type: "meta",
        label: "GPA",
        value: "3.14 / 4.00",
      },
      {
        type: "meta",
        label: "Concentration",
        value: "Intelligent Systems",
      },
      {
        type: "section",
        title: "Academic Projects",
      },
      {
        type: "project",
        label: "KP",
        title: "Student Assessment Website",
        description:
          "Contributed to the development of a student assessment website.",
        technologies: "PHP · MySQL · HTML · CSS",
      },
      {
        type: "project",
        label: "TA",
        title: "Smart Attendance System",
        description:
          "Face recognition-based attendance system using computer vision.",
        technologies: "Python · OpenCV · LBPH",
      },
      {
        type: "section",
        title: "Community Engagement",
      },
      {
        type: "experience",
        label: "Committee Member · January 2023",
        title:
          "Introduction to Digital Marketing to Foster Entrepreneurial Mindset in Grogol Tourism Village Community",
      },
    ],
  },

  // ----------------------------------------
  // PLN ICON PLUS
  // ----------------------------------------
  {
    type: "work",
    logo: `${import.meta.env.BASE_URL}IMG/COMPANY/pln-icon-plus.png`,
    period: "November 2023 - December 2024",
    title: "Junior Technical Support (L1)",
    organization: "PT Indonesia Comnets Plus (PLN Icon Plus)",
    location: "South Jakarta, DKI Jakarta, Indonesia",
    description:
      "Provided technical support and operational data management by resolving data-related incidents, validating operational records, and supporting enterprise users across regional offices and units.",
    details: [
      {
        type: "section",
        title: "Key Contributions",
      },
      {
        type: "achievement",
        label: "400+ Incidents",
        title: "Operational Data & Technical Support",
        description:
          "Handled more than 400 operational data incidents and technical issues.",
      },
      {
        type: "achievement",
        label: "95%+ Resolution",
        title: "Incident Resolution",
        description:
          "Achieved an incident resolution rate above 95%.",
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

  // ----------------------------------------
  // CAREER BREAK
  // ----------------------------------------
  {
    type: "career",
    logo: `${import.meta.env.BASE_URL}IMG/EDUCATION/career-break.png`,
    period: "January 2025 - May 2026",
    title: "Career Break & Professional Development",
    organization: "Independent Learning",
    location: null,
    description:
      "A period focused on independent learning, technical skill development, and professional preparation for the next career opportunity.",
    details: [
      {
        type: "section",
        title: "Professional Development",
      },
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
        description:
          "Practiced data analytics and technical problem-solving.",
      },
      {
        type: "achievement",
        label: "Independent Projects",
        title: "Practical Learning",
        description:
          "Completed independent learning and development projects.",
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

  // ----------------------------------------
  // BANK RAYA
  // ----------------------------------------
  {
    type: "work",
    logo: `${import.meta.env.BASE_URL}IMG/COMPANY/bank-raya.png`,
    period: "June 2026 - September 2026",
    title: "Product Operations - Digital Problem Management (Middle/L2)",
    organization: "PT Bank Raya Indonesia Tbk",
    location: "South Jakarta, DKI Jakarta, Indonesia",
    description:
      "Supported digital banking operations through incident management, transaction monitoring, payment troubleshooting, SQL-based data validation, and coordination with engineering teams and external partners.",
    details: [
      {
        type: "section",
        title: "Key Contributions",
      },
      {
        type: "achievement",
        label: "150+ Incidents",
        title: "Digital Banking Incident Management",
        description:
          "Handled more than 150 digital banking operational incidents.",
      },
      {
        type: "achievement",
        label: "96% Resolution",
        title: "Incident Resolution",
        description:
          "Achieved a 96% incident resolution rate.",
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
        description:
          "Performed transaction reconciliation and SQL-based data validation.",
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

// ==========================================
// JOURNEY COMPONENT
// ==========================================

export default function Journey() {
  const sectionRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // BACKGROUND PARALLAX
  const backgroundRaw = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? [0, 0] : [100, -100]
  );

  // HEADING PARALLAX
  const headingRaw = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? [0, 0] : [40, -35]
  );

  // TIMELINE PARALLAX
  const timelineRaw = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? [0, 0] : [55, -45]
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

  const timelineY = useSpring(timelineRaw, {
    stiffness: 50,
    damping: 22,
  });

  return (
    <section
      className="journey-section"
      id="journey"
      ref={sectionRef}
    >
      {/* AMBIENT PARALLAX BACKGROUND */}
      <motion.div
        className="journey-parallax-layer"
        style={{ y: backgroundY }}
        aria-hidden="true"
      />

      <div className="journey-container">
        {/* SECTION HEADING */}
        <motion.div
          className="journey-heading"
          style={{ y: headingY }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="section-eyebrow">
            MY BACKGROUND
          </span>

          <h2>
            Career <span>Journey.</span>
          </h2>

          <p>
            My academic background and professional
            experiences that shaped my technical journey.
          </p>
        </motion.div>

        {/* TIMELINE */}
        <motion.div
          className="journey-timeline"
          style={{ y: timelineY }}
        >
          {journey.map((item, index) => {
            const Icon =
              item.type === "education"
                ? GraduationCap
                : item.type === "career"
                  ? BookOpen
                  : BriefcaseBusiness;

            return (
              <motion.article
                className="journey-item"
                key={item.title}
                initial={{
                  opacity: 0,
                  x: shouldReduceMotion ? 0 : -25,
                }}
                whileInView={{
                  opacity: 1,
                  x: 0,
                }}
                viewport={{
                  once: true,
                  amount: 0.2,
                }}
                transition={{
                  duration: 0.65,
                  delay: index * 0.1,
                  ease: "easeOut",
                }}
              >
                {/* TIMELINE MARKER */}
                <div className="journey-marker">
                  <Icon size={20} />
                </div>

                {/* JOURNEY CARD */}
                <div className="journey-card">
                  <span className="journey-period">
                    {item.period}
                  </span>

                  {/* CARD HEADING */}
                  <div className="journey-card-heading">
                    {item.logo ? (
                      <img
                        src={item.logo}
                        alt={`${item.organization} logo`}
                        className="journey-logo"
                        loading="lazy"
                      />
                    ) : (
                      <div className="journey-logo journey-logo-fallback">
                        <BookOpen size={28} />
                      </div>
                    )}

                    <div>
                      <h3>{item.title}</h3>

                      <div className="journey-organization">
                        <h4>{item.organization}</h4>

                        {(item.type === "work" ||
                          item.type === "education") && (
                          <BadgeCheck
                            size={17}
                            className="journey-verified-icon"
                            aria-label="Completed background"
                          />
                        )}
                      </div>

                      {item.location && (
                        <span className="journey-location">
                          <MapPin size={13} />
                          {item.location}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* DESCRIPTION */}
                  <p>{item.description}</p>

                  {/* DETAILS */}
                  <ul className="journey-details">
                    {item.details.map((detail, detailIndex) => {
                      const key = `${item.title}-${detailIndex}`;

                      // SECTION HEADING
                      if (detail.type === "section") {
                        return (
                          <li
                            className="journey-detail-section"
                            key={key}
                          >
                            {detail.title}
                          </li>
                        );
                      }

                      // ACADEMIC INFORMATION
                      if (detail.type === "meta") {
                        return (
                          <li
                            className="journey-detail-meta"
                            key={key}
                          >
                            <span>{detail.label}</span>
                            <strong>{detail.value}</strong>
                          </li>
                        );
                      }

                      // ACADEMIC PROJECTS
                      if (detail.type === "project") {
                        return (
                          <li
                            className="journey-detail-project"
                            key={key}
                          >
                            <div className="journey-detail-heading">
                              <span className="journey-detail-tag">
                                {detail.label}
                              </span>

                              <strong>{detail.title}</strong>
                            </div>

                            <p>{detail.description}</p>

                            <span className="journey-detail-tech">
                              {detail.technologies}
                            </span>
                          </li>
                        );
                      }

                      // COMMUNITY ENGAGEMENT
                      if (detail.type === "experience") {
                        return (
                          <li
                            className="journey-detail-project"
                            key={key}
                          >
                            <span className="journey-detail-tech">
                              {detail.label}
                            </span>

                            <strong>{detail.title}</strong>
                          </li>
                        );
                      }

                      // WORK ACHIEVEMENTS & DEVELOPMENT
                      if (detail.type === "achievement") {
                        return (
                          <li
                            className="journey-detail-project"
                            key={key}
                          >
                            <span className="journey-detail-tech">
                              {detail.label}
                            </span>

                            <strong>{detail.title}</strong>

                            <p>{detail.description}</p>
                          </li>
                        );
                      }

                      return null;
                    })}
                  </ul>
                </div>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
