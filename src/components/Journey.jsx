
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

const journey = [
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
      "Major: Mathematics and Natural Sciences (MIPA)",
      "Academic Focus: Mathematics",
      "Education Level: Senior High School",
    ],
  },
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
      "Bachelor of Informatics (S.Kom.)",
      "GPA: 3.14 / 4.00",
      "Focus: Intelligent Systems",
    ],
  },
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
      "Handled 400+ operational data incidents and technical issues.",
      "Achieved an incident resolution rate above 95%.",
      "Generated bulk SQL INSERT queries using Microsoft Excel, reducing manual processing time by 20%.",
      "Maintained reporting data accuracy above 99% through SQL validation and verification.",
      "Supported the migration of 100+ users to FRAOnline and the implementation of Role-Based Access Control (RBAC).",
    ],
  },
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
      "Strengthened SQL and database fundamentals",
      "Practiced data analytics and technical problem-solving",
      "Completed independent learning and development projects",
      "Prepared for continued professional growth",
    ],
  },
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
      "Handled 150+ digital banking operational incidents.",
      "Achieved a 96% incident resolution rate.",
      "Supported payment operations across QRIS, BI-FAST, interbank transfers, e-wallets, and merchant settlements.",
      "Performed transaction reconciliation and SQL-based data validation.",
      "Collaborated with engineering teams and 9+ external banking and payment partners using Grafana, Jira, Confluence, and database tools.",
    ],
  },
];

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
                <div className="journey-marker">
                  <Icon size={20} />
                </div>

                <div className="journey-card">
                  <span className="journey-period">
                    {item.period}
                  </span>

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

                  <p>{item.description}</p>

                  <ul>
                    {item.details.map((detail) => (
                      <li key={detail}>{detail}</li>
                    ))}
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
