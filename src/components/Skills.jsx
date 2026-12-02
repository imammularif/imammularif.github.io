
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
    title: "Data & Database",
    icon: Database,
    skills: [
      "SQL",
      "PostgreSQL",
      "Microsoft SQL Server",
      "MySQL",
      "Database Management",
      "Data Validation",
    ],
  },
  {
    title: "Product & Operations",
    icon: Workflow,
    skills: [
      "Product Operations",
      "Incident Management",
      "Payment Operations",
      "Troubleshooting",
      "Problem Management",
    ],
  },
  {
    title: "Analytics & Programming",
    icon: ChartNoAxesCombined,
    skills: [
      "Python",
      "Data Analysis",
      "SQL Query Analysis",
      "Data Reporting",
    ],
  },
  {
    title: "Tools & Platforms",
    icon: Wrench,
    skills: [
      "DBeaver",
      "Grafana",
      "Jira",
      "Confluence",
      "Figma",
    ],
  },
  {
    title: "Technical Foundation",
    icon: Code2,
    skills: [
      "UI/UX Design",
      "Database Analysis",
      "Technical Support",
      "System Troubleshooting",
    ],
  },
];

export default function Skills() {
  return (
    <section className="skills-section" id="skills">
      <div className="skills-container">
        <motion.div
          className="skills-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-eyebrow">
            MY EXPERTISE
          </span>

          <h2>
            Skills & <span>Technologies.</span>
          </h2>

          <p>
            Technical capabilities and tools I use to
            solve operational and data-related challenges.
          </p>
        </motion.div>

        <div className="skills-grid">
          {skillGroups.map((group, index) => {
            const Icon = group.icon;

            return (
              <motion.div
                className="skill-card"
                key={group.title}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{
                duration: 0.8,
                delay: index * 0.12,
                ease: "easeOut",
                }}
              >
                <div className="skill-card-heading">
                  <div className="skill-icon">
                    <Icon size={22} />
                  </div>

                  <div>
                    <span className="skill-number">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h3>{group.title}</h3>
                  </div>
                </div>

                <div className="skill-tags">
                  {group.skills.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
