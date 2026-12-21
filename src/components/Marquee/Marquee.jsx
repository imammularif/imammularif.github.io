
import "./Marquee.css";

const techStack = [
  "SQL",
  "PostgreSQL",
  "Microsoft SQL Server",
  "MySQL",
  "Python",
  "Microsoft Excel",
  "Grafana",
  "DBeaver",
  "Jira",
  "Confluence",
  "ITSM",
  "React",
  "JavaScript",
  "Vite",
  "Framer Motion",
  "GitHub",
];

export default function Marquee() {
  return (
    <section
      className="marquee-section"
      aria-label="Technology stack and professional skills"
    >
      <div className="marquee-container">
        <div className="marquee-track">
          {[0, 1].map((copy) => (
            <div
              className="marquee-group"
              key={copy}
              aria-hidden={copy === 1}
            >
              {techStack.map((tech, index) => (
                <div className="marquee-item" key={`${tech}-${index}`}>
                  <span>{tech}</span>
                  <span className="marquee-separator">✦</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
