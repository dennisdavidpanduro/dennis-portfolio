import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Asterisk } from "lucide-react";

const textReveal = {
  hidden: { opacity: 0, y: 55 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.85,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

const areas = ["Diseño gráfico", "Paid Media", "Diseño web", "UX/UI"];

export default function Hero() {
  return (
    <section className="hero-editorial" id="inicio">
      <div className="hero-editorial__grid" />

      <motion.div
        className="hero-editorial__decoration hero-editorial__decoration--circle"
        animate={{ rotate: 360 }}
        transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
      />

      <motion.div
        className="hero-editorial__decoration hero-editorial__decoration--asterisk"
        animate={{ rotate: 360 }}
        transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
      >
        <Asterisk size={48} />
      </motion.div>

      <div className="hero-editorial__container">
        <motion.div
          className="hero-editorial__top"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <div className="hero-editorial__label">
            <span className="hero-editorial__dot" />
            PORTFOLIO PERSONAL
            <span className="hero-editorial__slash">/</span>
            LIMA, PERÚ
          </div>

          <span className="hero-editorial__year">
            DISEÑO Y COMUNICACIÓN VISUAL — 2026
          </span>
        </motion.div>

        <div className="hero-editorial__headline">
          <motion.h1
            className="hero-editorial__name"
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: {
                transition: { staggerChildren: 0.15 },
              },
            }}
          >
            <motion.span variants={textReveal}>Dennis David</motion.span>
            <motion.span
              className="hero-editorial__surname"
              variants={textReveal}
            >
              Panduro <span className="hero-editorial__lime">Pizarro.</span>
            </motion.span>
          </motion.h1>

          <motion.div
            className="hero-editorial__underline"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1, delay: 0.9 }}
          />
        </div>

        <div className="hero-editorial__content">
          <motion.div
            className="hero-editorial__intro"
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: {
                transition: { staggerChildren: 0.15, delayChildren: 0.65 },
              },
            }}
          >
            <motion.span className="hero-editorial__role" variants={textReveal}>
              DISEÑADOR GRÁFICO <span>&</span> DIGITAL
            </motion.span>

            <motion.p variants={textReveal}>
              Diseñador digital con experiencia en piezas publicitarias,
              campañas de Paid Media, diseño web y comunicación visual. Combino
              creatividad y conocimientos digitales para desarrollar soluciones
              visuales alineadas con cada marca.
            </motion.p>

            <motion.div
              className="hero-editorial__buttons"
              variants={textReveal}
            >
              <a href="#experiencia" className="hero-editorial__primary">
                MI EXPERIENCIA
                <ArrowUpRight size={18} />
              </a>

              <a href="#sobre-mi" className="hero-editorial__secondary">
                CONOCE MI PERFIL
                <span>↗</span>
              </a>
            </motion.div>
          </motion.div>

          <motion.aside
            className="hero-editorial__side-note"
            initial={{ opacity: 0, x: 35 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
          >
            <span className="hero-editorial__side-index">01</span>
            <div>
              <span>MI PERFIL PROFESIONAL</span>
              <strong>Diseño con</strong>
              <strong>intención visual.</strong>
              <small>Creatividad · Estrategia · Digital</small>
            </div>
          </motion.aside>
        </div>

        <motion.div
          className="hero-editorial__expertise"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.2 }}
        >
          <span className="hero-editorial__expertise-label">
            ÁREAS DE CONOCIMIENTO
          </span>

          <div className="hero-editorial__expertise-items">
            {areas.map((area, index) => (
              <motion.span
                key={area}
                whileHover={{ y: -4, color: "#D7F36A" }}
                transition={{ duration: 0.2 }}
              >
                <small>0{index + 1}</small>
                {area}
              </motion.span>
            ))}
          </div>
        </motion.div>

        <div className="hero-editorial__footer">
          <span>DP — DISEÑADOR DIGITAL</span>

          <a href="#experiencia">
            DESCUBRE MI TRAYECTORIA
            <motion.span
              animate={{ y: [0, 5, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              <ArrowDown size={15} />
            </motion.span>
          </a>

          <span>BASED IN LIMA, PERÚ</span>
        </div>
      </div>
    </section>
  );
}
