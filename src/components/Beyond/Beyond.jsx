import "./Beyond.css";

import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useReducedMotion,
} from "framer-motion";
import {
  Gamepad2,
  Music2,
  BookOpen,
  Clapperboard,
  Compass,
  Coffee,
} from "lucide-react";

const interests = [
  {
    icon: Gamepad2,
    title: "Gaming",
    description:
      "Enjoying mobile games like Mobile Legends and exploring RPG, open-world, and action games on PlayStation.",
    tags: ["Mobile Legends", "PlayStation", "RPG"],
  },
  {
    icon: Music2,
    title: "Music",
    description:
      "Listening to Japanese pop, K-pop, rock, and anime soundtracks depending on the mood.",
    tags: ["J-Pop", "K-Pop", "Rock"],
  },
  {
    icon: BookOpen,
    title: "Learning",
    description:
      "Always curious about new technologies, data, programming, and ideas that can expand my perspective.",
    tags: ["Technology", "Data", "Programming"],
  },
  {
    icon: Clapperboard,
    title: "Stories",
    description:
      "Enjoying Korean dramas, anime, manhwa, and webtoons - especially romance, fantasy, and everyday-life stories.",
    tags: ["K-Drama", "Anime", "Webtoon"],
  },
  {
    icon: Compass,
    title: "Exploring",
    description:
      "Finding inspiration through new experiences, places, perspectives, and things worth discovering.",
    tags: ["Experiences", "Ideas", "Discovery"],
  },
  {
    icon: Coffee,
    title: "Little Things",
    description:
      "Appreciating simple moments and good food. I usually prefer savory and sweet flavors over bitter ones.",
    tags: ["Simple Moments", "Good Food", "Enjoy Life"],
  },
];

export default function Beyond() {
  const sectionRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // BACKGROUND PARALLAX
  const backgroundRaw = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? [0, 0] : [90, -90]
  );

  // HEADING PARALLAX
  const headingRaw = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? [0, 0] : [35, -30]
  );

  // INTEREST GRID PARALLAX
  const gridRaw = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? [0, 0] : [50, -45]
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
      className="beyond-section"
      id="beyond"
      ref={sectionRef}
    >
      {/* AMBIENT PARALLAX BACKGROUND */}
      <motion.div
        className="beyond-parallax-layer"
        style={{ y: backgroundY }}
        aria-hidden="true"
      />

      <div className="beyond-container">
        {/* SECTION HEADING */}
        <motion.div
          className="beyond-heading"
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
          <span className="section-label">
            BEYOND THE WORK
          </span>

          <h2>
            A Little More <span>About Me.</span>
          </h2>

          <p>
            Beyond my professional journey, I enjoy exploring different interests, discovering new perspectives, and appreciating the little things that make life meaningful.
          </p>
        </motion.div>

        {/* INTEREST GRID */}
        <motion.div
          className="beyond-grid"
          style={{ y: gridY }}
        >
          {interests.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.article
                className="beyond-card"
                key={item.title}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{
                  once: true,
                  amount: 0.2,
                }}
                transition={{
                  opacity: {
                    duration: 0.55,
                    delay: index * 0.07,
                    ease: "easeOut",
                  },
                }}
              >
                <div className="beyond-card-top">
                  <div className="beyond-icon">
                    <Icon size={23} />
                  </div>

                  <span className="beyond-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <h3>{item.title}</h3>

                <p>{item.description}</p>

                <div className="beyond-tags">
                  {item.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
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
