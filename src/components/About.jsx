
import { motion } from "framer-motion";

const achievements = [
  {
    value: "1.5+",
    label: "Years of Experience",
  },
  {
    value: "550+",
    label: "Incidents Handled",
  },
  {
    value: "95%+",
    label: "Resolution Rate",
  },
];

export default function About() {
  return (
    <section className="about-section" id="about">
      <div className="about-container">
        <motion.div
          className="about-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-eyebrow">GET TO KNOW ME</span>
          <h2>
            About <span>Me.</span>
          </h2>
          <p>
            Combining operational excellence, technical
            problem-solving, and data-driven insights.
          </p>
        </motion.div>

        <div className="about-content">
          <motion.div
            className="about-description"
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h3>
              Product Operations & Data Operations
              Professional
            </h3>

            <p>
              I am a Product Operations and Data Operations
              professional with 1.5+ years of experience
              across digital banking, payment operations,
              and telecommunications.
            </p>

            <p>
              Throughout my professional journey at Bank Raya
              and PLN Icon Plus, I have handled more than
              550 operational and technical incidents,
              achieving a resolution rate above 95%.
            </p>

            <p>
              My experience includes transaction
              troubleshooting, SQL-based data validation,
              incident management, payment operations,
              and collaboration with cross-functional teams
              to maintain reliable digital services.
            </p>
          </motion.div>

          <motion.div
            className="about-stats"
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            {achievements.map((item) => (
              <div className="about-stat-card" key={item.label}>
                <strong>{item.value}</strong>
                <span>{item.label}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
