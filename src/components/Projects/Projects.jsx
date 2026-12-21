
import "./Projects.css";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
  useScroll,
  useTransform,
  useSpring,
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
} from "lucide-react";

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

const projects = [
  {
    number: "01",
    title: "Most Popular 1000 YouTube Videos",
    subtitle: "YouTube Data Analytics & Visualization",
    category: "Data Analytics",
    group: "Data Analytics & Processing",
    year: "2025",
    description:
      "An analytical project exploring 1,000 of the most popular YouTube videos worldwide. Data was processed using MySQL and transformed into interactive visualizations with Google Looker Studio to identify content trends and performance patterns.",
    technologies: [
      "SQL", "MySQL", "DBeaver", "Google Looker Studio",
      "Data Analytics", "Content Analytics",
    ],
    status: "Completed",
    repo: "https://github.com/imammularif/Most-popular-1000-youtube-videos",
  },
  {
    number: "02",
    title: "Data Preprocessing Pipeline",
    subtitle: "Data Cleaning & Preparation",
    category: "Data Processing & ETL",
    group: "Data Analytics & Processing",
    year: "2026",
    description:
      "A Python-based ETL pipeline for extracting, cleaning, transforming, and preparing datasets. The project uses Pandas, NumPy, SQLite, CSV, and Excel to organize raw data into structured and analysis-ready datasets.",
    technologies: [
      "Python", "Pandas", "NumPy", "Data Cleaning",
      "Data Transformation", "Feature Engineering",
    ],
    status: "Completed",
    repo: "https://github.com/imammularif/Data-Preprocessing-Pipeline",
  },
  {
    number: "03",
    title: "PostgreSQL on Ubuntu",
    subtitle: "Database & Linux Administration",
    category: "Database Management",
    group: "Database & SQL",
    year: "2025",
    description:
      "Technical documentation covering PostgreSQL installation, configuration, management, and administration on Ubuntu Linux. Includes database users, privileges, CRUD operations, backup, and recovery.",
    technologies: [
      "PostgreSQL", "Linux Ubuntu", "Database Administration",
      "Configuration", "Access Control",
    ],
    status: "Documentation",
    repo: "https://github.com/imammularif/DOCUMENTASI-UBUNTU-POSTGRESQL",
  },
  {
    number: "04",
    title: "Smart Attendance with Face Recognition",
    subtitle: "Computer Vision & Attendance System",
    category: "Academic Project",
    group: "AI & Machine Learning",
    year: "2023",
    description:
      "A face recognition-based attendance system developed using Python and OpenCV with the LBPH algorithm. The system captures faces through a webcam and records attendance into CSV and Excel files.",
    technologies: [
      "Python", "OpenCV", "LBPH", "Face Recognition",
      "Computer Vision",
    ],
    status: "Academic Project",
    repo: "https://github.com/imammularif/SMART-ABSENSI-WITH-FACE-RECOGNITION-LBPH-USING-PYTHON",
  },
  {
    number: "05",
    title: "TOPUPKU",
    subtitle: "Digital Top-Up Platform",
    category: "Full-Stack Development",
    group: "Full-Stack Development",
    year: "2026",
    description:
      "A full-stack digital top-up platform built with Next.js and Supabase. The application includes authentication, PostgreSQL database integration, storage, email services, and Midtrans sandbox payment integration. Real payment processing and product fulfillment are not yet available.",
    technologies: [
      "Next.js", "React", "TypeScript", "Tailwind CSS",
      "Supabase", "PostgreSQL", "Resend", "Midtrans Sandbox",
    ],
    status: "Development Paused",
    repo: "https://github.com/imammularif/topupku",
  },
  {
    number: "06",
    title: "Basic SQL",
    subtitle: "SQL Queries & Database Fundamentals",
    category: "Database",
    group: "Database & SQL",
    year: "2025",
    description:
      "A collection of SQL learning exercises covering database fundamentals, query writing, data retrieval, filtering, and table relationships using common SQL operations.",
    technologies: [
      "SQL", "PostgreSQL", "MySQL", "Database Fundamentals",
      "JOIN", "Query Practice",
    ],
    status: "Learning Project",
    repo: "https://github.com/imammularif/Basic-SQL",
  },
  {
    number: "07",
    title: "Lunar Exploration: Generative AI",
    subtitle: "AI Image Generation & Manipulation",
    category: "Generative AI",
    group: "AI & Machine Learning",
    year: "2026",
    description:
      "An exploration of generative AI techniques using Stable Diffusion and Segment Anything Model. The project covers text-to-image generation, image refinement, masking, inpainting, and outpainting.",
    technologies: [
      "Python", "PyTorch", "Stable Diffusion",
      "Hugging Face Diffusers", "Segment Anything Model (SAM)",
      "Matplotlib", "PIL",
    ],
    status: "Completed",
    repo: "https://github.com/imammularif/Lunar-Exploration-Generative-AI",
  },
  {
    number: "08",
    title: "CNN Image Classification System",
    subtitle: "Deep Learning & Image Recognition",
    category: "Machine Learning",
    group: "AI & Machine Learning",
    year: "2026",
    description:
      "An image classification system using Convolutional Neural Networks (CNN) to recognize and classify natural image categories through deep learning techniques.",
    technologies: [
      "Python", "CNN", "TensorFlow", "Keras",
      "Deep Learning", "Computer Vision",
    ],
    status: "Academic Project",
    repo: "https://github.com/imammularif/natural-image-classification",
  },
  {
    number: "09",
    title: "Student Assessment Website",
    subtitle: "Web-Based Student Assessment & Management System",
    category: "Web Development",
    group: "Web Development",
    year: "2022",
    description:
      "A web-based student assessment and management system developed during an internship. The application includes role-based access for administrators, teachers, and students, student assessment records, and PDF report generation.",
    technologies: [
      "PHP", "MySQL", "HTML", "CSS",
      "Role-Based Access Control", "CRUD Operations", "PDF Reporting",
    ],
    status: "Internship Project",
    repo: "https://github.com/imammularif/WEBSITE-PENILAIAN-SISWA-SMK-N-1-GODEAN",
  },
  {
    number: "10",
    title: "To-Do List Web Application",
    subtitle: "Task & Activity Management",
    category: "Web Development",
    group: "Web Development",
    year: "2025",
    description:
      "A lightweight web-based task management application designed to organize daily activities and manage tasks through a simple and responsive interface.",
    technologies: [
      "HTML5", "Tailwind CSS", "JavaScript",
      "Frontend Development", "Git",
    ],
    status: "Completed",
    repo: "https://github.com/imammularif/task-management-app",
  },
];

const categoryIcons = {
  "Data Analytics": ChartNoAxesCombined,
  "Data Processing & ETL": Workflow,
  "Database Management": Database,
  "Academic Project": GraduationCap,
  "Full-Stack Development": CodeXml,
  Database: Database,
  "Machine Learning": Network,
  "Web Development": Globe,
  "Generative AI": Sparkles,
};

const categories = [
  "All Projects",
  "Data Analytics & Processing",
  "Database & SQL",
  "AI & Machine Learning",
  "Web Development",
  "Full-Stack Development",
];

const glowPositions = [
  { x: "0%", y: "0%" },
  { x: "18%", y: "8%" },
  { x: "-16%", y: "18%" },
  { x: "20%", y: "28%" },
  { x: "-20%", y: "38%" },
  { x: "10%", y: "20%" },
];

export default function Projects() {
  const sectionRef = useRef(null);

  const [activeCategory, setActiveCategory] = useState("All Projects");
  const [isMobile, setIsMobile] = useState(false);

  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 600px)");

    const updateViewport = () => setIsMobile(mediaQuery.matches);

    updateViewport();
    mediaQuery.addEventListener("change", updateViewport);

    return () => {
      mediaQuery.removeEventListener("change", updateViewport);
    };
  }, []);

  const disableMotion = shouldReduceMotion || isMobile;

  // ORIGINAL PARALLAX
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const backgroundRaw = useTransform(
    scrollYProgress,
    [0, 1],
    disableMotion ? [0, 0] : [100, -100]
  );

  const headingRaw = useTransform(
    scrollYProgress,
    [0, 1],
    disableMotion ? [0, 0] : [40, -35]
  );

  const gridRaw = useTransform(
    scrollYProgress,
    [0, 1],
    disableMotion ? [0, 0] : [55, -55]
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

  const filteredProjects = useMemo(() => {
    if (activeCategory === "All Projects") return projects;

    return projects.filter(
      (project) => project.group === activeCategory
    );
  }, [activeCategory]);

  const activeCategoryIndex = categories.indexOf(activeCategory);
  const activeGlowPosition =
    glowPositions[activeCategoryIndex] || glowPositions[0];

  return (
    <section
      className="projects-section"
      id="projects"
      ref={sectionRef}
    >
      {/* CONTINUOUS REAR AMBIENT GLOW */}
      <motion.div
        className="projects-rear-glow"
        animate={
          shouldReduceMotion
            ? { x: "0%", y: "0%", scale: 1 }
            : {
                x: ["0%", "2%", "-1.5%", "0%"],
                y: ["0%", "-2%", "1.5%", "0%"],
                scale: [1, 1.06, 0.98, 1],
              }
        }
        transition={{
          duration: 26,
          repeat: shouldReduceMotion ? 0 : Infinity,
          ease: "easeInOut",
        }}
        aria-hidden="true"
      />

      {/* SECOND CONTINUOUS GLOW */}
      <motion.div
        className="projects-secondary-glow"
        animate={
          shouldReduceMotion
            ? { x: "0%", y: "0%" }
            : {
                x: ["0%", "-3%", "2%", "0%"],
                y: ["0%", "2%", "-2%", "0%"],
              }
        }
        transition={{
          duration: 32,
          repeat: shouldReduceMotion ? 0 : Infinity,
          ease: "easeInOut",
        }}
        aria-hidden="true"
      />

      {/* ORIGINAL SCROLL PARALLAX */}
      <motion.div
        className="projects-parallax-layer"
        style={{ y: backgroundY }}
        aria-hidden="true"
      />

      {/* CATEGORY-RESPONSIVE GLOW */}
      <motion.div
        className="projects-filter-glow"
        animate={{
          x: activeGlowPosition.x,
          y: activeGlowPosition.y,
          scale: activeCategory === "All Projects" ? 1 : 1.08,
        }}
        transition={{
          type: "spring",
          stiffness: 28,
          damping: 22,
          mass: 1.5,
        }}
        aria-hidden="true"
      />

      <div className="projects-container">
        {/* HEADING */}
        <motion.div
          className="projects-heading"
          style={{ y: headingY }}
          initial={
            shouldReduceMotion
              ? false
              : isMobile
                ? { opacity: 0 }
                : { opacity: 0, y: 30 }
          }
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <span className="projects-eyebrow">MY WORK</span>

          <h2 className="projects-title">
            Featured <span>Projects</span>
          </h2>

          <p className="projects-description">
            A collection of projects exploring data analytics,
            database management, software development,
            and emerging technologies.
          </p>
        </motion.div>

        {/* CATEGORY FILTERS */}
        <motion.div
          className="projects-filters"
          initial={
            shouldReduceMotion
              ? false
              : isMobile
                ? { opacity: 0 }
                : { opacity: 0, y: 20 }
          }
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          role="group"
          aria-label="Filter projects by category"
        >
          {categories.map((category) => {
            const isActive = activeCategory === category;

            const count =
              category === "All Projects"
                ? projects.length
                : projects.filter(
                    (project) => project.group === category
                  ).length;

            return (
              <motion.button
                key={category}
                type="button"
                className={`project-filter ${isActive ? "active" : ""}`}
                onClick={() => setActiveCategory(category)}
                aria-pressed={isActive}
                whileHover={
                  disableMotion ? undefined : { y: -3, scale: 1.025 }
                }
                whileTap={
                  disableMotion ? undefined : { scale: 0.97 }
                }
                transition={{
                  type: "spring",
                  stiffness: 400,
                  damping: 25,
                }}
              >
                {isActive && (
                  <motion.span
                    className="project-filter-indicator"
                    layoutId="project-filter-indicator"
                    transition={{
                      type: "spring",
                      stiffness: 300,
                      damping: 35,
                    }}
                    aria-hidden="true"
                  />
                )}

                <span className="project-filter-label">
                  {category}
                </span>

                <span className="project-filter-count">
                  {count}
                </span>
              </motion.button>
            );
          })}
        </motion.div>

        {/* PROJECT LIST */}
        <motion.div
          className="projects-list"
          style={{ y: gridY }}
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              className="projects-list-inner"
              key={activeCategory}
              initial={
                shouldReduceMotion
                  ? false
                  : isMobile
                    ? { opacity: 0 }
                    : { opacity: 0, y: 12 }
              }
              animate={{ opacity: 1, y: 0 }}
              exit={
                shouldReduceMotion
                  ? undefined
                  : isMobile
                    ? { opacity: 0 }
                    : { opacity: 0, y: -8 }
              }
              transition={{
                opacity: {
                  duration: isMobile ? 0.22 : 0.28,
                  ease: "easeOut",
                },
                y: { duration: 0.28, ease: "easeOut" },
              }}
            >
              {filteredProjects.map((project, index) => {
                const CategoryIcon =
                  categoryIcons[project.category] || CodeXml;

                return (
                  <motion.article
                    className="project-card"
                    key={project.number}
                    initial={
                      shouldReduceMotion
                        ? false
                        : isMobile
                          ? { opacity: 0 }
                          : { opacity: 0, y: 18 }
                    }
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      opacity: {
                        duration: isMobile ? 0.25 : 0.4,
                        ease: "easeOut",
                      },
                      y: { duration: 0.4, ease: "easeOut" },
                      delay:
                        shouldReduceMotion || isMobile
                          ? 0
                          : index * 0.055,
                    }}
                  >
                    <div className="project-card-top">
                      <div className="project-card-category">
                        <span className="project-category-icon">
                          <CategoryIcon size={16} />
                        </span>
                        <span>{project.category}</span>
                      </div>

                      <span className="project-year">
                        {project.year}
                      </span>
                    </div>

                    <div className="project-card-content">
                      <div className="project-card-heading">
                        <h3 className="project-card-title">
                          {project.title}
                        </h3>

                        <p className="project-card-subtitle">
                          {project.subtitle}
                        </p>
                      </div>

                      <p className="project-card-description">
                        {project.description}
                      </p>

                      <div className="project-tech-list">
                        {project.technologies.map((tech) => (
                          <span
                            className="project-tech-tag"
                            key={tech}
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="project-card-footer">
                      <div className="project-status">
                        <span className="project-status-dot" />
                        <span>{project.status}</span>
                      </div>

                      <a
                        className="project-repo-link"
                        href={project.repo}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View ${project.title} repository on GitHub`}
                      >
                        <GithubIcon />
                        <span>View Repository</span>
                        <ArrowUpRight size={16} />
                      </a>
                    </div>
                  </motion.article>
                );
              })}
            </motion.div>
          </AnimatePresence>
        </motion.div>

        {/* PROJECT COUNT */}
        <motion.div
          className="projects-bottom"
          initial={shouldReduceMotion ? false : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span>
            Showing {filteredProjects.length} of {projects.length} projects
          </span>
        </motion.div>
      </div>
    </section>
  );
}
