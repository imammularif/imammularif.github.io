import "./About.css";


import { useEffect, useRef, useState } from "react";
import {
  motion,
  useInView,
  useScroll,
  useTransform,
  useSpring,
  useReducedMotion,
} from "framer-motion";

const achievements = [
  {
    value: 1.5,
    suffix: "+",
    label: "Years of Experience",
    decimals: 1,
  },
  {
    value: 550,
    suffix: "+",
    label: "Incidents Handled",
    decimals: 0,
  },
  {
    value: 95,
    suffix: "%+",
    label: "Resolution Rate",
    decimals: 0,
  },
  {
    value: 10,
    suffix: "+",
    label: "Projects Completed",
    decimals: 0,
  },
];


function AnimatedCounter({
  value,
  suffix,
  decimals = 0,
  start,
  reduceMotion,
}) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start || reduceMotion) return;

    let animationFrame;
    const duration = 1800;
    const startTime = performance.now();

    const animate = (currentTime) => {
      const progress = Math.min(
        (currentTime - startTime) / duration,
        1
      );

      const easedProgress = 1 - Math.pow(1 - progress, 4);

      setCount(value * easedProgress);

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      } else {
        setCount(value);
      }
    };

    animationFrame = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animationFrame);
    };
  }, [start, value, reduceMotion]);

  const displayedCount = reduceMotion
    ? start
      ? value
      : 0
    : start
      ? count
      : 0;

  return (
    <>
      {displayedCount.toFixed(decimals)}
      {suffix}
    </>
  );
}


export default function About() {
  const sectionRef = useRef(null);
  const statsRef = useRef(null);

  const isInView = useInView(statsRef, {
    once: false,
    amount: 0.3,
  });

  const shouldReduceMotion = useReducedMotion();

  // SECTION SCROLL PROGRESS
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // BACKGROUND ORBS
  const orbOneRaw = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? [0, 0] : [110, -110]
  );

  const orbTwoRaw = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? [0, 0] : [-80, 100]
  );

  // CONTENT PARALLAX
  const headingRaw = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? [0, 0] : [35, -35]
  );

  const descriptionRaw = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? [0, 0] : [55, -45]
  );

  const statsRaw = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? [0, 0] : [-35, 45]
  );

  // SMOOTH SPRING MOVEMENT
  const orbOneY = useSpring(orbOneRaw, {
    stiffness: 55,
    damping: 20,
    mass: 0.4,
  });

  const orbTwoY = useSpring(orbTwoRaw, {
    stiffness: 45,
    damping: 20,
    mass: 0.5,
  });

  const headingY = useSpring(headingRaw, {
    stiffness: 65,
    damping: 22,
  });

  const descriptionY = useSpring(descriptionRaw, {
    stiffness: 55,
    damping: 22,
  });

  const statsY = useSpring(statsRaw, {
    stiffness: 60,
    damping: 22,
  });

  const fadeOnly = {
    initial: { opacity: 0 },
    whileInView: { opacity: 1 },
    viewport: { once: false, amount: 0.3 },
  };

  return (
    <section
      className="about-section"
      id="about"
      ref={sectionRef}
    >
      {/* PARALLAX BACKGROUND */}
      <motion.div
        className="about-parallax-orb about-parallax-orb-one"
        style={{ y: orbOneY }}
        aria-hidden="true"
      />

      <motion.div
        className="about-parallax-orb about-parallax-orb-two"
        style={{ y: orbTwoY }}
        aria-hidden="true"
      />

      <div className="about-container">
        {/* SECTION HEADING */}
        <motion.div
          className="about-heading"
          style={{ y: headingY }}
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-eyebrow">
            GET TO KNOW ME
          </span>

          <h2>
            About <span>Me.</span>
          </h2>

          <p>
            Turning technical challenges into data-driven solutions.
          </p>
        </motion.div>

        <div className="about-content">
          {/* ABOUT DESCRIPTION CARD */}
          <motion.div
            className="about-description"
            style={{ y: descriptionY }}
            {...fadeOnly}
            transition={{
              duration: 0.8,
              ease: "easeOut",
            }}
          >
            <h3>
              Product Operations & Data Operations Professional
            </h3>

            <p>
              I am a Product Operations and Data Operations professional
              with approximately 1.5 years of experience across digital
              banking, payment operations, and technical support.
            </p>

            <p>
              Throughout my experience at Bank Raya and PLN Icon Plus,
              I have handled 550+ operational and technical incidents
              with an overall resolution rate above 95%. I have
              maintained over 99% reporting data accuracy and reduced
              manual processing time by 20% through SQL query
              preparation and process improvement.
            </p>

            <p>
              My expertise includes digital banking operations, payment
              transaction monitoring, SQL-based data validation,
              transaction reconciliation, incident and problem
              management, and cross-functional collaboration.
            </p>

            <p>
              I leverage data and technology to investigate operational
              issues, identify root causes, maintain data accuracy, and
              support reliable digital services.
            </p>
          </motion.div>

          {/* ANIMATED ACHIEVEMENTS */}
          <motion.div
            className="about-stats"
            ref={statsRef}
            style={{ y: statsY }}
          >
            {achievements.map((item, index) => (
              <motion.div
                className="about-stat-card"
                key={item.label}
                {...fadeOnly}
                transition={{
                  duration: 0.8,
                  delay: index * 0.25,
                  ease: "easeOut",
                }}
              >
                <strong>
                  <AnimatedCounter
                    value={item.value}
                    suffix={item.suffix}
                    decimals={item.decimals}
                    start={isInView}
                    reduceMotion={shouldReduceMotion}
                  />
                </strong>

                <span>{item.label}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
