
import { motion } from "framer-motion";
import { ArrowUpRight, GitBranch } from "lucide-react";

const projects = [
  {
    number: "01",
    title: "Most Popular 1000 YouTube Videos",
    subtitle: "Data Analytics & Content Insights",
    category: "Data Analytics",
    image: "/IMG/PROJECT/project-01-youtube-analytics.png",
    description:
      "An analytics project exploring the most popular YouTube videos through data processing, SQL analysis, and interactive visualization.",
    technologies: ["SQL", "Looker Studio", "Data Pipeline", "Data Analytics", "Content Analytics"],
    status: "Completed",
    github: "https://github.com/imammularif/Most-popular-1000-youtube-videos",
  },
  {
    number: "02",
    title: "Data Preprocessing Pipeline",
    subtitle: "Automated Data Preparation",
    category: "Data Engineering",
    image: "/IMG/PROJECT/project-02-data-preprocessing.png",
    description:
      "A data preprocessing workflow for cleaning, transforming, and preparing raw datasets for further analysis and modeling.",
    technologies: ["Python", "Pandas", "NumPy", "Data Cleaning", "Feature Engineering", "ETL"],
    status: "Completed",
    github: "https://github.com/imammularif/Data-Preprocessing-Pipeline",
  },
  {
    number: "03",
    title: "Database & Linux Ubuntu PostgreSQL",
    subtitle: "Database Documentation",
    category: "Database Management",
    image: "/IMG/PROJECT/project-03-postgresql-ubuntu.png",
    description:
      "Technical documentation covering PostgreSQL database management, Linux Ubuntu configuration, and database access control.",
    technologies: ["PostgreSQL", "Linux Ubuntu", "Database Management", "Access Control"],
    status: "Documentation",
    github: "https://github.com/imammularif/DOCUMENTASI-UBUNTU-POSTGRESQL",
  },
  {
    number: "04",
    title: "Smart Attendance with Face Recognition",
    subtitle: "Automated Attendance System",
    category: "Academic Project",
    image: "/IMG/PROJECT/project-04-face-recognition.png",
    description:
      "A face recognition-based attendance system developed using Python and OpenCV with the Local Binary Patterns Histograms method.",
    technologies: ["Python", "OpenCV", "LBPH", "Face Recognition"],
    status: "Academic Project",
    github: "https://github.com/imammularif/SMART-ABSENSI-WITH-FACE-RECOGNITION-LBPH-USING-PYTHON",
  },
  {
    number: "05",
    title: "TOPUPKU",
    subtitle: "Digital Top-Up Platform",
    category: "Full-Stack Development",
    image: "/IMG/PROJECT/project-05-topupku.png",
    description:
      "A digital top-up platform project featuring authentication, database management, storage, email integration, and sandbox payment integration.",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Supabase", "PostgreSQL", "Midtrans"],
    status: "Development Paused",
    github: "https://github.com/imammularif/topupku",
  },
  {
    number: "06",
    title: "SQL & Database Basic SQL",
    subtitle: "SQL Learning & Query Practice",
    category: "Database",
    image: "/IMG/PROJECT/project-06-basic-sql.png",
    description:
      "A collection of SQL exercises and database query practices covering fundamental database operations and query optimization.",
    technologies: ["SQL", "PostgreSQL", "MySQL", "Database Management", "Query Optimization"],
    status: "Learning Project",
    github: "https://github.com/imammularif/Basic-SQL",
  },
  {
    number: "07",
    title: "Data Science with Python",
    subtitle: "Data Analysis & Visualization",
    category: "Data Science",
    image: "/IMG/PROJECT/project-07-data-science.png",
    description:
      "A collection of data science exercises and analysis using Python, including data exploration and visualization.",
    technologies: ["Python", "Data Analysis", "Google Colab", "Data Visualization"],
    status: "Learning Project",
    github: "https://github.com/imammularif/DATA-SCIENCE-WITH-PYTHON",
  },
  {
    number: "08",
    title: "CNN Image Classification System",
    subtitle: "Natural Image Classification",
    category: "Machine Learning",
    image: "/IMG/PROJECT/project-08-cnn-classification.png",
    description:
      "An image classification project applying convolutional neural networks to recognize and classify natural image categories.",
    technologies: ["Python", "Deep Learning", "TensorFlow", "Keras", "Computer Vision"],
    status: "Academic Project",
    github: "https://github.com/imammularif/natural-image-classification",
  },
  {
    number: "09",
    title: "Student Assessment Website",
    subtitle: "Web-Based Assessment System",
    category: "Web Development",
    image: "/IMG/PROJECT/project-09-student-assessment.png",
    description:
      "A web-based student assessment information system developed as part of a university internship project.",
    technologies: ["HTML", "CSS", "Database", "Web Development"],
    status: "Internship Project",
    github: "https://github.com/imammularif/WEBSITE-PENILAIAN-SISWA-SMK-N-1-GODEAN",
  },
  {
    number: "10",
    title: "To-Do List Web Application",
    subtitle: "Task Management Application",
    category: "Web Development",
    image: "/IMG/PROJECT/project-10-todo-list.png",
    description:
      "A lightweight task management web application built to organize daily activities and practice frontend development.",
    technologies: ["HTML5", "Tailwind CSS", "JavaScript", "Git"],
    status: "Completed",
    github: "https://github.com/imammularif/task-management-app",
  },
];

export default function Projects() {
  return (
    <section className="projects-section" id="projects">
      <div className="projects-container">
        <motion.div
          className="projects-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-eyebrow">SELECTED WORK</span>

          <h2>
            Featured <span>Projects.</span>
          </h2>

          <p>
            A collection of data analytics, database,
            machine learning, and web development projects.
          </p>
        </motion.div>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <motion.article
              className="project-card"
              key={project.number}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.8,
                delay: index * 0.12,
                ease: "easeOut",
              }}
            >
              {/* PROJECT IMAGE */}
              <div className="project-image">
                <img
                  src={project.image}
                  alt={`${project.title} preview`}
                  loading="lazy"
                />
              </div>

              <div className="project-card-top">
                <span className="project-number">
                  {project.number}
                </span>

                <span className="project-category">
                  {project.category}
                </span>
              </div>

              <div className="project-card-content">
                <h3>{project.title}</h3>

                <span className="project-subtitle">
                  {project.subtitle}
                </span>

                <p>{project.description}</p>

                <div className="project-technologies">
                  {project.technologies.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>
              </div>

              <div className="project-card-bottom">
                <span className="project-status">
                  {project.status}
                </span>

                <div className="project-links">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`GitHub ${project.title}`}
                    title="View GitHub"
                  >
                    <GitBranch size={19} />
                  </a>

                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Live demo ${project.title}`}
                      title="View Live Demo"
                    >
                      <ArrowUpRight size={19} />
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
