
import { motion } from "framer-motion";
import {
  Gamepad2,
  Music2,
  BookOpen,
  Clapperboard,
  Compass,
  Coffee,
  ArrowUpRight,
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
      "Enjoying Korean dramas, anime, manhwa, and webtoons — especially romance, fantasy, and everyday-life stories.",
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
  return (
    <section className="beyond-section" id="beyond">
      <div className="beyond-container">
        <motion.div
          className="beyond-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">BEYOND THE WORK</span>
          <h2>
            A Little More <span>About Me.</span>
          </h2>
          <p>
            Life is more than just work and technology. These are some of the
            things I enjoy and the interests that shape who I am outside my
            professional journey.
          </p>
        </motion.div>

        <div className="beyond-grid">
          {interests.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.article
                className="beyond-card"
                key={item.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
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
        </div>
      </div>
    </section>
  );
}
