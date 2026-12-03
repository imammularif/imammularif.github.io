
import { motion } from "framer-motion";
import { ArrowUpRight, GitBranch } from "lucide-react";

const projects = [
  {
    number: "01",
    title: "Most Popular 1000 YouTube Videos",
    subtitle: "YouTube Data Analytics & Visualization",
    category: "Data Analytics",
    image: "/IMG/PROJECT/project-01-youtube-analytics.png",
    description:
      "A data analytics project exploring 1,000 popular YouTube videos worldwide using MySQL and Google Looker Studio. It examines video performance, audience engagement, category distribution, and publication trends through SQL queries and interactive dashboard visualization.",
    technologies: [
      "SQL",
      "MySQL",
      "DBeaver",
      "Google Looker Studio",
      "Data Analytics",
      "Content Analytics",
    ],
    status: "Completed",
    github:
      "https://github.com/imammularif/Most-popular-1000-youtube-videos",
  },
  {
    number: "02",
    title: "Data Preprocessing Pipeline",
    subtitle: "Data Cleaning & Preparation",
    category: "Data Engineering",
    image: "/IMG/PROJECT/project-02-data-preprocessing.png",
    description:
      "A Python-based ETL project focused on extracting, cleaning, transforming, and preparing raw datasets for analysis. It demonstrates modular data processing workflows using Pandas and NumPy, with support for structured storage through SQLite and CSV/Excel formats.",
    technologies: [
      "Python",
      "Pandas",
      "NumPy",
      "Data Cleaning",
      "Data Transformation",
      "Feature Engineering",
    ],
    status: "Completed",
    github:
      "https://github.com/imammularif/Data-Preprocessing-Pipeline",
  },
  {
    number: "03",
    title: "PostgreSQL on Ubuntu",
    subtitle: "Database & Linux Administration",
    category: "Database Management",
    image: "/IMG/PROJECT/project-03-postgresql-ubuntu.png",
    description:
      "Technical documentation covering PostgreSQL installation, configuration, database management, and basic administration in an Ubuntu environment, including user privileges, CRUD operations, and database backup and recovery.",
    technologies: [
      "PostgreSQL",
      "Linux Ubuntu",
      "Database Administration",
      "Configuration",
      "Access Control",
    ],
    status: "Documentation",
    github:
      "https://github.com/imammularif/DOCUMENTASI-UBUNTU-POSTGRESQL",
  },
  {
    number: "04",
    title: "Smart Attendance with Face Recognition",
    subtitle: "Computer Vision & Attendance System",
    category: "Academic Project",
    image: "/IMG/PROJECT/project-04-face-recognition.png",
    description:
      "A Python-based smart attendance system using OpenCV and the LBPH face recognition algorithm. The application captures facial datasets, trains a recognition model, identifies registered users through a webcam, and generates attendance records in CSV and Excel formats.",
    technologies: [
      "Python",
      "OpenCV",
      "LBPH",
      "Face Recognition",
      "Computer Vision",
    ],
    status: "Academic Project",
    github:
      "https://github.com/imammularif/SMART-ABSENSI-WITH-FACE-RECOGNITION-LBPH-USING-PYTHON",
  },
  {
    number: "05",
    title: "TOPUPKU",
    subtitle: "Digital Top-Up Platform",
    category: "Full-Stack Development",
    image: "/IMG/PROJECT/project-05-topupku.png",
    description:
      "A full-stack digital top-up platform built with Next.js and Supabase. The project includes authentication, PostgreSQL database management, file storage, email integration, and Midtrans sandbox payment integration. Real payment processing and product fulfillment are not yet available.",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Supabase",
      "PostgreSQL",
      "Resend",
      "Midtrans Sandbox",
    ],
    status: "Development Hiatus",
    github: "https://github.com/imammularif/topupku",
  },
  {
    number: "06",
    title: "Basic SQL",
    subtitle: "SQL Queries & Database Fundamentals",
    category: "Database",
    image: "/IMG/PROJECT/project-06-basic-sql.png",
    description:
      "A collection of SQL learning exercises and practical queries covering fundamental database operations, data retrieval, filtering, table relationships, and query-based data analysis.",
    technologies: [
      "SQL",
      "PostgreSQL",
      "MySQL",
      "Database Fundamentals",
      "JOIN",
      "Query Practice",
    ],
    status: "Learning Project",
    github: "https://github.com/imammularif/Basic-SQL",
  },
  {
    number: "07",
    title: "Data Science with Python",
    subtitle: "Data Exploration & Visualization",
    category: "Data Science",
    image: "/IMG/PROJECT/project-07-data-science.png",
    description:
      "A collection of Python-based data science exercises covering data exploration, basic analysis, and visualization. The project demonstrates practical use of Python tools for working with and understanding datasets.",
    technologies: [
      "Python",
      "Google Colab",
      "Data Exploration",
      "Data Analysis",
      "Data Visualization",
    ],
    status: "Learning Project",
    github:
      "https://github.com/imammularif/DATA-SCIENCE-WITH-PYTHON",
  },
  {
    number: "08",
    title: "CNN Image Classification System",
    subtitle: "Deep Learning & Image Recognition",
    category: "Machine Learning",
    image: "/IMG/PROJECT/project-08-cnn-classification.png",
    description:
      "An academic image classification project that explores Convolutional Neural Networks (CNN) for recognizing and classifying natural image categories using deep learning techniques.",
    technologies: [
      "Python",
      "CNN",
      "TensorFlow",
      "Keras",
      "Deep Learning",
      "Computer Vision",
    ],
    status: "Academic Project",
    github:
      "https://github.com/imammularif/natural-image-classification",
  },
  {
    number: "09",
    title: "Student Assessment Website",
    subtitle: "Web-Based Student Assessment System",
    category: "Web Development",
    image: "/IMG/PROJECT/project-09-student-assessment.png",
    description:
      "A web-based student assessment information system developed as part of a university internship project. It focuses on presenting student assessment information through a website-based application.",
    technologies: [
      "HTML",
      "CSS",
      "Database",
      "Web Development",
      "Information System",
    ],
    status: "Internship Project",
    github:
      "https://github.com/imammularif/WEBSITE-PENILAIAN-SISWA-SMK-N-1-GODEAN",
  },
  {
    number: "10",
    title: "To-Do List Web Application",
    subtitle: "Task & Activity Management",
    category: "Web Development",
    image: "/IMG/PROJECT/project-10-todo-list.png",
    description:
      "A lightweight web-based task management application designed to organize daily activities. This project demonstrates fundamental frontend development and interactive task management functionality.",
    technologies: [
      "HTML5",
      "Tailwind CSS",
      "JavaScript",
      "Frontend Development",
      "Git",
    ],
    status: "Completed",
    github:
      "https://github.com/imammularif/task-management-app",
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
            A selection of projects showcasing my experience in data
            analytics, database management, software development,
            and machine learning.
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
                    rel="noopener noreferrer"
                    aria-label={`View ${project.title} on GitHub`}
                    title="View GitHub Repository"
                  >
                    <GitBranch size={19} />
                  </a>

                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${project.title} live demo`}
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
