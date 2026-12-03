
import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useReducedMotion,
} from "framer-motion";
import {
  Database,
  ChartNoAxesCombined,
  Workflow,
  Code2,
  Wrench,
} from "lucide-react";

const skillGroups = [
  {
    title: "Application Support & Incident Management",
    icon: Wrench,
    description:
      "Handling application incidents, troubleshooting technical issues, monitoring system performance, and supporting service stability.",
    skills: [
      "Incident Management",
      "Technical Troubleshooting",
      "Ticket Management",
      "System Monitoring",
      "Root Cause Analysis",
      "Incident Resolution",
    ],
  },
  {
    title: "Digital Banking & Payment Operations",
    icon: Workflow,
    description:
      "Supporting digital banking operations, payment transaction monitoring, issue coordination, and operational reconciliation.",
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
      "Working with relational databases to retrieve, validate, analyze, and manage operational data using SQL.",
    skills: [
      "SQL Querying",
      "SQL JOIN & Aggregation",
      "Data Validation",
      "PostgreSQL",
      "MySQL",
      "Microsoft SQL Server",
    ],
  },
  {
    title: "Data Analytics & Processing",
    icon: ChartNoAxesCombined,
    description:
      "Preparing, processing, and analyzing structured data to identify patterns and support operational insights.",
    skills: [
      "Data Analysis",
      "Python",
      "Data Cleaning",
      "Data Processing",
      "Data Visualization",
      "Excel",
    ],
  },
  {
    title: "Product & Technical Collaboration",
    icon: Code2,
    description:
      "Supporting cross-functional workflows through technical documentation, issue tracking, analysis, and continuous development.",
    skills: [
      "Business Analysis Fundamentals",
      "Product Operations",
      "Technical Documentation",
      "Jira & Confluence",
      "Git & GitHub",
      "UI/UX Fundamentals",
    ],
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

export default function Skills() {
  const sectionRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  // SECTION SCROLL PROGRESS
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
    shouldReduceMotion ? [0, 0] : [45, -40]
  );

  // SKILL CARDS PARALLAX
  const cardsRaw = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? [0, 0] : [35, -35]
  );

  // TOOLS SECTION PARALLAX
  const toolsRaw = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? [0, 0] : [65, -55]
  );

  // SMOOTH SPRINGS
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
            Professional competencies and technical capabilities
            developed through experience in digital banking,
            telecommunications, data operations, and continuous learning.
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
