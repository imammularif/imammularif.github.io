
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

function AnimatedCounter({ value, suffix, decimals = 0, start }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) {
      setCount(0);
      return;
    }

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

    return () => cancelAnimationFrame(animationFrame);
  }, [start, value]);

  return (
    <>
      {count.toFixed(decimals)}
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

  // PARALLAX SCROLL
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const shouldReduceMotion = useReducedMotion();

  // Orb pertama bergerak ke atas saat section di-scroll
  const orbOneRaw = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? [0, 0] : [110, -110]
  );

  // Orb kedua bergerak berlawanan arah
  const orbTwoRaw = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? [0, 0] : [-80, 100]
  );

  // Smooth parallax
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
      {/* PARALLAX BACKGROUND ORBS */}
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
            Combining operational excellence, technical
            problem-solving, and data-driven insights.
          </p>
        </motion.div>

        <div className="about-content">

          {/* ABOUT DESCRIPTION CARD */}
          <motion.div
            className="about-description"
            {...fadeOnly}
            transition={{
              duration: 0.8,
              ease: "easeOut",
            }}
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

          {/* ANIMATED ACHIEVEMENTS */}
          <div className="about-stats" ref={statsRef}>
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
                  />
                </strong>

                <span>{item.label}</span>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
