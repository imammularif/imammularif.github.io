
import "./Certificates.css";

import { useRef, useState, useEffect } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useReducedMotion,
} from "framer-motion";
import {
  ChartNoAxesCombined,
  Brain,
  Code2,
  Blocks,
  Folder,
  ArrowUpRight,
} from "lucide-react";

const certificateGroups = [
  {
    number: "01",
    title: "Data & Analytics",
    icon: ChartNoAxesCombined,
    items: [
      ["Introduction to Data Analytics", "RevoU · Aug 2026", "https://github.com/imammularif/My-Certificates/blob/main/2026/RevoU/DAMC_imammularif%40gmail.com_DAMC-100826-01-1-00324.pdf"],
      ["SQL Basic - Advanced", "HackerRank · Sep 2025", "https://github.com/imammularif/Portfolio-Certificates/tree/main/2025/HackerRank"],
      ["Introduction to Data Science", "DQLab · Aug 2025", "https://github.com/imammularif/Portfolio-Certificates/blob/main/2025/DQlab/intro_data%20science.pdf"],
      ["Fundamental Data Processing", "Dicoding · Mar 2026", "https://github.com/imammularif/Portfolio-Certificates/blob/main/2026/Dicoding/Microsoft%20Elevate/Belajar%20Fundamental%20Pemrosesan%20Data.pdf"],
      ["Data Science with Microsoft Fabric", "Dicoding · Mar 2026", "https://github.com/imammularif/Portfolio-Certificates/blob/main/2026/Dicoding/Microsoft%20Elevate/Belajar%20Penerapan%20Data%20Science%20dengan%20Microsoft%20Fabric.pdf"],
      ["Google Cloud - BigQuery, Data Warehouse & Security", "Google Cloud · 2025", "https://github.com/imammularif/Portfolio-Certificates/tree/main/2025/Google%20Cloud"],
    ],
  },
  {
    number: "02",
    title: "AI & Machine Learning",
    icon: Brain,
    items: [
      ["Belajar Machine Learning untuk Pemula", "Dicoding · Feb 2026", "https://github.com/imammularif/Portfolio-Certificates/blob/main/2026/Dicoding/AI-ENGINEERING/Belajar%20Machine%20Learning%20untuk%20Pemula.pdf"],
      ["Belajar Dasar AI", "Dicoding · Feb 2026", "https://github.com/imammularif/Portfolio-Certificates/blob/main/2026/Dicoding/AI-ENGINEERING/Belajar%20Dasar%20AI.pdf"],
      ["Fundamental Deep Learning", "Dicoding · May 2026", "https://github.com/imammularif/My-Certificates/blob/main/2026/IBM/Belajar%20Fundamental%20Deep%20Learning.pdf"],
      ["AI Ethics", "IBM · May 2026", "https://github.com/imammularif/My-Certificates/blob/main/2026/IBM/AI%20Ethics/Certificate/AI_Ethics.png"],
      ["Fundamental Generative AI", "Dicoding · Apr 2026", "https://github.com/imammularif/Portfolio-Certificates/blob/main/2026/Dicoding/Microsoft%20Elevate/Belajar%20Fundamental%20Generative%20AI.pdf"],
      ["Generative AI with Microsoft Azure", "Dicoding · Mar 2026", "https://github.com/imammularif/Portfolio-Certificates/blob/main/2026/Dicoding/Microsoft%20Elevate/Membangun%20Aplikasi%20Gen%20AI%20dengan%20Microsoft%20Azure.pdf"],
      ["Introduction to Artificial Intelligence", "IBM · Apr 2026", "https://github.com/imammularif/Portfolio-Certificates/blob/main/2026/IBM/Introduction%20to%20Artificial%20Intelligence/Certificate/AI_INTRO.png"],
      ["Introduction to Generative AI", "IBM · Apr 2026", "https://github.com/imammularif/Portfolio-Certificates/blob/main/2026/IBM/Introduction%20to%20Generative%20AI/Certificate/Intro_GEN_AI.png"],
    ],
  },
  {
    number: "03",
    title: "Programming",
    icon: Code2,
    items: [
      ["Python", "Dicoding · Feb 2026", "https://github.com/imammularif/Portfolio-Certificates/blob/main/2026/Dicoding/AI-ENGINEERING/Memulai%20Pemrograman%20dengan%20Python.pdf"],
      ["Python Dasar", "Skilvul · Aug 2025", "https://github.com/imammularif/Portfolio-Certificates/blob/main/2025/Skillvul/Completion%20Certificate%20for%20Python%20Dasar.pdf"],
      ["Python Lanjutan", "Skilvul · Jul 2025", "https://github.com/imammularif/Portfolio-Certificates/blob/main/2025/Skillvul/Completion%20Certificate%20for%20Python%20Lanjutan.pdf"],
      ["Data Structures with Python", "Skilvul · Aug 2025", "https://github.com/imammularif/Portfolio-Certificates/blob/main/2025/Skillvul/Completion%20Certificate%20for%20Algorithm%20%26%20Data%20Structures%20with%20Python.pdf"],
    ],
  },
  {
    number: "04",
    title: "Software Engineering",
    icon: Blocks,
    items: [
      ["Software Engineering Mini Course", "RevoU · Aug 2025", "https://github.com/imammularif/Portfolio-Certificates/blob/main/2025/RevoU/SECC_imammularif%40gmail.com_CCSE040825-01-1-00025.pdf"],
      ["React Dasar", "Skilvul · Jul 2025", "https://github.com/imammularif/Portfolio-Certificates/blob/main/2025/Skillvul/Completion%20Certificate%20for%20React%20Dasar.pdf"],
      ["JavaScript Dasar", "Dicoding · Jul 2023", "https://github.com/imammularif/Portfolio-Certificates/blob/main/2023/Dicoding/DICODING%20INDONESIA%28JAVA%20SCRIPT%20DASAR%29.pdf"],
    ],
  },
  {
    number: "05",
    title: "Other",
    icon: Folder,
    items: [
      ["Microsoft Office Specialist - Word 2019", "Microsoft · Feb 2023", "https://github.com/imammularif/Portfolio-Certificates/blob/main/2023/MOS/Word%202019%20Associate.pdf"],
      ["Financial Literacy", "Dicoding · Dec 2025", "https://github.com/imammularif/Portfolio-Certificates/blob/main/2025/Dicoding/sertifikat_course_905_3053205_061225205017.pdf"],
    ],
  },
];

export default function Certificates() {
  const sectionRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  // Detect mobile viewport
  const [isMobile, setIsMobile] = useState(() => {
    if (typeof window === "undefined") return false;
    return window.matchMedia("(max-width: 768px)").matches;
  });

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 768px)");

    const handleViewportChange = (event) => {
      setIsMobile(event.matches);
    };

    setIsMobile(mediaQuery.matches);

    mediaQuery.addEventListener("change", handleViewportChange);

    return () => {
      mediaQuery.removeEventListener("change", handleViewportChange);
    };
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // BACKGROUND PARALLAX — DESKTOP ONLY
  const backgroundRaw = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? [0, 0] : [95, -95]
  );

  // HEADING PARALLAX — DESKTOP ONLY
  const headingRaw = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? [0, 0] : [40, -35]
  );

  // CERTIFICATE GRID PARALLAX — DESKTOP ONLY
  const gridRaw = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? [0, 0] : [50, -50]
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

  // Mobile uses opacity only. Desktop retains original movement.
  const mobileFade = {
    hidden: {
      opacity: 0,
    },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.55,
        ease: "easeOut",
      },
    },
  };

  const desktopFade = {
    hidden: {
      opacity: 0,
      y: shouldReduceMotion ? 0 : 30,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  const revealVariant = isMobile ? mobileFade : desktopFade;

  const parallaxStyle = (desktopValue) => ({
    y: isMobile || shouldReduceMotion ? 0 : desktopValue,
  });

  return (
    <section
      className={`certificates-section ${
        isMobile ? "certificates-mobile-mode" : ""
      }`}
      id="certificates"
      ref={sectionRef}
    >
      {/* PARALLAX BACKGROUND */}
      <motion.div
        className="certificates-parallax-layer"
        style={parallaxStyle(backgroundY)}
        aria-hidden="true"
      />

      <div className="certificates-container">
        {/* SECTION HEADING */}
        <motion.div
          className="certificates-heading"
          style={parallaxStyle(headingY)}
          variants={mobileFade}
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.15,
          }}
        >
          <p className="section-label">CREDENTIALS</p>

          <h2>
            Certificates &amp;
            <span> Learning Journey.</span>
          </h2>

          <p className="certificates-description">
            A collection of certificates and learning experiences
            that helped me grow my skills across development,
            data, and technology.
          </p>
        </motion.div>

        {/* CERTIFICATE GRID */}
        <motion.div
          className="certificates-grid"
          style={parallaxStyle(gridY)}
        >
          {certificateGroups.map((group, index) => {
            const Icon = group.icon;

            return (
              <motion.article
                className="certificate-group"
                key={group.number}
                variants={revealVariant}
                initial="hidden"
                whileInView="visible"
                viewport={{
                  once: true,
                  amount: isMobile ? 0.06 : 0.12,
                }}
                transition={
                  isMobile
                    ? {
                        duration: 0.55,
                        ease: "easeOut",
                      }
                    : {
                        duration: 0.6,
                        delay: index * 0.08,
                        ease: "easeOut",
                      }
                }
              >
                <div className="certificate-group-header">
                  <span className="certificate-index">
                    {group.number}
                  </span>

                  <span className="certificate-icon">
                    <Icon size={21} />
                  </span>

                  <h3>{group.title}</h3>
                </div>

                <div className="certificate-items">
                  {group.items.map(([name, issuer, url]) => (
                    <a
                      className="certificate-item"
                      href={url}
                      key={name}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <div className="certificate-item-info">
                        <h4>{name}</h4>
                        <p>{issuer}</p>
                      </div>

                      <span className="certificate-arrow">
                        <ArrowUpRight size={18} />
                      </span>
                    </a>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
