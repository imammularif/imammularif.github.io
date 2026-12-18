
import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useReducedMotion,
} from "framer-motion";

import {
  ArrowUpRight,
  ChartNoAxesCombined,
  Workflow,
  Database,
  GraduationCap,
  CodeXml,
  Network,
  Globe,
  Sparkles,
  BadgeCheck,
} from "lucide-react";

// PROJECT DATA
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
    category: "Data Processing & ETL",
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
    status: "Development Paused",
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
    title: "Lunar Exploration: Generative AI",
    subtitle: "AI Image Generation & Manipulation",
    category: "Generative AI",
    image: "/IMG/PROJECT/project-07-lunar-exploration.png",
    description:
      "A Generative AI project demonstrating image generation and manipulation using Stable Diffusion and Segment Anything Model (SAM). It explores text-to-image generation, image-to-image refinement, automated object masking, inpainting, and outpainting to create and modify lunar exploration scenes.",
    technologies: [
      "Python",
      "PyTorch",
      "Stable Diffusion",
      "Hugging Face Diffusers",
      "Segment Anything Model (SAM)",
      "Matplotlib",
      "PIL",
    ],
    status: "Completed",
    github:
      "https://github.com/imammularif/Lunar-Exploration-Generative-AI",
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
    subtitle: "Web-Based Student Assessment & Management System",
    category: "Web Development",
    image: "/IMG/PROJECT/project-09-student-assessment.png",
    description:
      "A PHP and MySQL-based web application developed as part of a university internship project. The system provides role-based access management for administrators, teachers, and students. Administrators can create and manage user accounts and access permissions, while teachers can manage student assessment records, including adding, editing, deleting, and viewing grades. The application also supports generating and downloading assessment reports in PDF format.",
    technologies: [
      "PHP",
      "MySQL",
      "HTML",
      "CSS",
      "Role-Based Access Control",
      "CRUD Operations",
      "PDF Reporting",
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
    github: "https://github.com/imammularif/task-management-app",
  },
];

// CATEGORY ICON MAPPING
const categoryIcons = {
  "Data Analytics": ChartNoAxesCombined,
  "Data Processing & ETL": Workflow,
  "Database Management": Database,
  "Academic Project": GraduationCap,
  "Full-Stack Development": CodeXml,
  "Database": Database,
  "Machine Learning": Network,
  "Web Development": Globe,
  "Generative AI": Sparkles,
};

// GITHUB ICON
function GithubIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="19"
      height="19"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 .5a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.05c-3.34.73-4.04-1.42-4.04-1.42-.55-1.39-1.33-1.76-1.33-1.76-1.09-.75.08-.74.08-.74 1.2.09 1.83 1.23 1.83 1.23 1.07 1.83 2.8 1.3 3.49.99.11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.34-5.47-5.95 0-1.31.47-2.38 1.23-3.22-.12-.3-.53-1.52.12-3.17 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.29-1.23 3.29-1.23.66 1.65.25 2.87.13 3.17.77.84 1.23 1.91 1.23 3.22 0 4.62-2.8 5.64-5.48 5.94.43.37.81 1.1.81 2.22v3.29c0 .32.22.69.83.57A12 12 0 0 0 12 .5Z" />
    </svg>
  );
}

// PROJECTS COMPONENT
export default function Projects() {
  const sectionRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // PARALLAX BACKGROUND
  const backgroundRaw = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? [0, 0] : [100, -100]
  );

  // PARALLAX HEADING
  const headingRaw = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? [0, 0] : [40, -35]
  );

  // PARALLAX PROJECT GRID
  const gridRaw = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? [0, 0] : [55, -55]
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

  const gridY = useSpring(gridRaw, {
    stiffness: 50,
    damping: 22,
  });

  return (
    <section
      className="projects-section"
      id="projects"
      ref={sectionRef}
    >
      {/* PARALLAX BACKGROUND */}
      <motion.div
        className="projects-parallax-layer"
        style={{ y: backgroundY }}
        aria-hidden="true"
      />

      <div className="projects-container">
        {/* SECTION HEADING */}
        <motion.div
          className="projects-heading"
          style={{ y: headingY }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{
            once: true,
            amount: 0.2,
          }}
          transition={{
            opacity: {
              duration: 0.65,
              ease: "easeOut",
            },
          }}
        >
          <span className="section-eyebrow">
            SELECTED WORK
          </span>

          <h2>
            Featured <span>Projects.</span>
          </h2>

          <p>
            A collection of practical and academic projects
            demonstrating my capabilities in data analytics,
            data processing, SQL and database management,
            software development, machine learning, and
            Generative AI.
          </p>
        </motion.div>

        {/* PROJECT GRID */}
        <motion.div
          className="projects-grid"
          style={{ y: gridY }}
        >
          {projects.map((project, index) => {
            const CategoryIcon =
              categoryIcons[project.category];

            return (
              <motion.article
                className="project-card"
                key={project.number}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{
                  once: true,
                  amount: 0.15,
                }}
                transition={{
                  opacity: {
                    duration: 0.55,
                    delay: (index % 2) * 0.08,
                    ease: "easeOut",
                  },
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
                  <div className="project-identity">
                    <span className="project-number">
                      {project.number}
                    </span>

                    <span className="project-category">
                      {CategoryIcon && (
                        <CategoryIcon
                          className="project-category-icon"
                          size={14}
                          strokeWidth={1.8}
                          aria-hidden="true"
                        />
                      )}

                      {project.category}
                    </span>
                  </div>
                </div>

                <div className="project-card-content">
                  <div className="project-title-wrapper">
                    <h3>{project.title}</h3>

                    <BadgeCheck
                      className="project-verified-icon"
                      size={18}
                      strokeWidth={2.2}
                      aria-label="Project"
                    />
                  </div>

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
                    <span className="status-indicator" />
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
                      <GithubIcon />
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
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
