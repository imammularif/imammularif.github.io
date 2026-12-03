
import { motion } from "framer-motion";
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
      "Maintaining application stability through incident handling, troubleshooting, and system monitoring.",
    skills: [
      "Incident Management",
      "Troubleshooting",
      "Ticket Handling",
      "System Monitoring",
      "Root Cause Analysis",
    ],
  },
  {
    title: "Digital Banking Operations",
    icon: Workflow,
    description:
      "Supporting digital banking services and payment transaction operations.",
    skills: [
      "QRIS & BI-FAST",
      "Payment Operations",
      "Transaction Monitoring",
      "Reconciliation",
      "Partner Coordination",
    ],
  },
  {
    title: "Database & Data Operations",
    icon: Database,
    description:
      "Managing and validating operational data using database technologies and SQL.",
    skills: [
      "SQL Querying",
      "PostgreSQL",
      "Microsoft SQL Server",
      "MySQL",
      "Data Validation",
    ],
  },
  {
    title: "Data Processing & Automation",
    icon: ChartNoAxesCombined,
    description:
      "Processing and analyzing data to support reporting and operational efficiency.",
    skills: [
      "Python",
      "Data Analysis",
      "Data Cleaning",
      "Data Processing",
      "Excel",
    ],
  },
  {
    title: "Professional Development",
    icon: Code2,
    description:
      "Expanding technical knowledge through continuous learning and exploration.",
    skills: [
      "Business Analysis",
      "Data Engineering",
      "Cloud Computing",
      "Machine Learning",
      "Generative AI",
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
  "Excel",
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
  return (
    <section className="skills-section" id="skills">
      <div className="skills-container">

        {/* SECTION HEADING */}
        <motion.div
          className="skills-heading"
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
            Core professional competencies, technical capabilities,
            and tools developed through experience and continuous learning.
          </p>
        </motion.div>

        {/* CORE COMPETENCIES */}
        <motion.div
          className="skills-grid"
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
              Software, platforms, and technologies I use
              in my professional and development work.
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
