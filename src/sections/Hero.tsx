import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";

const roles = [
  "Diseñador Gráfico",
  "Diseñador Digital",
  "Diseñador Paid Media",
  "Diseñador UX/UI",
  "Diseñador Web",
];

const introduction =
  "Desarrollo piezas publicitarias, campañas digitales y recursos visuales. Combino creatividad, comunicación visual y conocimientos digitales para crear soluciones alineadas con cada marca.";

function useTypingEffect(words: string[]) {
  const [wordIndex, setWordIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const currentWord = words[wordIndex];

    let delay = deleting ? 40 : 85;

    if (!deleting && displayedText === currentWord) {
      delay = 1500;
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

      if (deleting) {
        setDisplayedText(currentWord.slice(0, displayedText.length - 1));
      } else {
        setDisplayedText(currentWord.slice(0, displayedText.length + 1));
      }
    }, delay);

    return () => window.clearTimeout(timeout);
  }, [displayedText, deleting, wordIndex, words]);

  return displayedText;
}

const reveal = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.75,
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

      <div className="hero-centered">
        <motion.div
          className="hero-centered__eyebrow"
          variants={reveal}
          initial="hidden"
          animate="visible"
        >
          <span className="hero-centered__status">
            <span />
            PORTAFOLIO PERSONAL
          </span>

          <span className="hero-centered__location">LIMA, PERÚ</span>
        </motion.div>

        <motion.div
          className="hero-centered__greeting"
          variants={reveal}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.15 }}
        >
          HOLA, SOY
        </motion.div>

        <motion.h1
          className="hero-centered__name"
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.16,
                delayChildren: 0.25,
              },
            },
          }}
        >
          <motion.span variants={reveal}>Dennis David</motion.span>

          <motion.span className="hero-centered__surname" variants={reveal}>
            Panduro Pizarro<span>.</span>
          </motion.span>
        </motion.h1>

        <motion.div
          className="hero-centered__profession"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.75, duration: 0.6 }}
        >
          <span className="hero-centered__profession-label">
            MI PERFIL PROFESIONAL
          </span>

          <div
            className="hero-centered__typing"
            aria-label="Especialidades profesionales"
          >
            <span>{currentRole}</span>
            <span className="hero-centered__cursor">|</span>
          </div>
        </motion.div>

        <motion.p
          className="hero-centered__description"
          variants={reveal}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.9 }}
        >
          {introduction}
        </motion.p>

        <motion.div
          className="hero-centered__actions"
          variants={reveal}
          initial="hidden"
          animate="visible"
          transition={{ delay: 1.05 }}
        >
          <a href="#experiencia" className="hero-centered__primary">
            CONOCE MI EXPERIENCIA
            <ArrowUpRight size={18} />
          </a>

          <a href="#sobre-mi" className="hero-centered__secondary">
            CONOCE MI PERFIL
            <ArrowUpRight size={17} />
          </a>
        </motion.div>

        <motion.div
          className="hero-centered__specialties"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.25, duration: 0.6 }}
        >
          <span>DISEÑO GRÁFICO</span>
          <i />
          <span>PAID MEDIA</span>
          <i />
          <span>DISEÑO WEB</span>
          <i />
          <span>UX/UI</span>
        </motion.div>

        <motion.a
          href="#experiencia"
          className="hero-centered__scroll"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
        >
          <span>EXPLORAR PORTAFOLIO</span>
          <motion.span
            animate={{ y: [0, 5, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <ArrowDown size={16} />
          </motion.span>
        </motion.a>
      </div>
    </section>
  );
}
