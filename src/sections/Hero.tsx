import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const roles = [
  "Diseñador Gráfico",
  "Diseñador Digital",
  "Diseñador Paid Media",
  "Diseñador UX/UI",
  "Diseñador Web",
];

function useTypingEffect(words: string[]) {
  const [wordIndex, setWordIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const currentWord = words[wordIndex];

    let delay = deleting ? 40 : 85;

    if (!deleting && displayedText === currentWord) {
      delay = 1600;
    }

    if (deleting && displayedText === "") {
      delay = 350;
    }

    const timeout = window.setTimeout(() => {
      if (!deleting && displayedText === currentWord) {
        setDeleting(true);
        return;
      }

      if (deleting && displayedText === "") {
        setDeleting(false);
        setWordIndex((previous) => (previous + 1) % words.length);
        return;
      }

      setDisplayedText(
        deleting
          ? currentWord.slice(0, displayedText.length - 1)
          : currentWord.slice(0, displayedText.length + 1),
      );
    }, delay);

    return () => window.clearTimeout(timeout);
  }, [displayedText, deleting, wordIndex, words]);

  return displayedText;
}

const titleVariants = {
  hidden: {
    opacity: 0,
    y: 65,
    scale: 0.94,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 1,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

export default function Hero() {
  const currentRole = useTypingEffect(roles);

  return (
    <section className="hero-editorial" id="inicio">
      <div className="hero-editorial__ambient" />
      <div className="hero-editorial__grid" />

      <div className="hero-decoration hero-decoration--dots" />
      <div className="hero-decoration hero-decoration--waves">
        <svg viewBox="0 0 220 180" fill="none">
          <path d="M-20 10 C30 10 25 125 85 125 C145 125 125 -5 190 -5" />
          <path d="M-20 35 C25 35 35 145 90 145 C145 145 140 20 200 20" />
          <path d="M-20 60 C25 60 45 165 100 165 C155 165 150 45 210 45" />
        </svg>
      </div>

      <div className="hero-decoration hero-decoration--star">✳</div>

      <div className="hero-decoration hero-decoration--small-star">✳</div>

      <div className="hero-decoration hero-decoration--orbit" />

      <div className="hero-particles">
        {Array.from({ length: 12 }, (_, index) => (
          <motion.span
            key={index}
            style={{
              left: `${8 + ((index * 19) % 85)}%`,
              top: `${12 + ((index * 23) % 75)}%`,
            }}
            animate={{
              opacity: [0.2, 0.8, 0.2],
              scale: [0.7, 1.2, 0.7],
              y: [0, -8, 0],
            }}
            transition={{
              duration: 3 + (index % 3),
              repeat: Infinity,
              delay: index * 0.2,
            }}
          />
        ))}
      </div>

      <div className="hero-main">
        <motion.div
          className="hero-main__title-wrap"
          initial="hidden"
          animate="visible"
          variants={titleVariants}
        >
          <h1 className="hero-main__title">
            PORTAFOLIO<span>.</span>
          </h1>
        </motion.div>

        <motion.div
          className="hero-main__subtitle"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.65, duration: 0.7 }}
        >
          <span className="hero-main__subtitle-name">
            Dennis David Panduro Pizarro,
          </span>

          <span className="hero-main__typing">
            {currentRole}
            <span className="hero-main__cursor">|</span>
          </span>
        </motion.div>
      </div>

      <motion.div
        className="hero-main__year"
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1, duration: 0.8 }}
      >
        <strong>2026</strong>
        <span>Diseño gráfico & digital</span>
      </motion.div>

      <motion.a
        href="#sobre-mi"
        className="hero-main__scroll"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.3 }}
      >
        <span>DESCUBRE MI TRABAJO</span>
        <span className="hero-main__scroll-line" />
      </motion.a>
    </section>
  );
}
