import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Sparkles } from "lucide-react";

const reveal = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: "easeOut" as const },
  },
};

export default function Hero() {
  return (
    <section className="hero-editorial" id="inicio">
      <div className="hero-editorial__container">
        {/* Encabezado */}
        <motion.div
          className="hero-editorial__top"
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.12 } },
          }}
        >
          <motion.div variants={reveal}>
            <span className="hero-editorial__label">
              <span className="hero-editorial__dot" />
              PORTFOLIO PERSONAL · LIMA, PERÚ
            </span>
          </motion.div>

          <motion.span className="hero-editorial__year" variants={reveal}>
            DISEÑO CON PROPÓSITO — 2026
          </motion.span>
        </motion.div>

        {/* Nombre */}
        <motion.div
          className="hero-editorial__headline"
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: {
              transition: { staggerChildren: 0.15, delayChildren: 0.2 },
            },
          }}
        >
          <motion.h1 variants={reveal}>Dennis David</motion.h1>

          <motion.div className="hero-editorial__surname" variants={reveal}>
            <h1>Panduro</h1>

            <motion.div
              className="hero-editorial__accent"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1, delay: 0.9 }}
            />

            <h1 className="hero-editorial__lime">
              Pizarro<span>.</span>
            </h1>
          </motion.div>
        </motion.div>

        {/* Información inferior */}
        <div className="hero-editorial__bottom">
          <motion.div
            className="hero-editorial__intro"
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: {
                transition: { staggerChildren: 0.15, delayChildren: 0.7 },
              },
            }}
          >
            <motion.span className="hero-editorial__subtitle" variants={reveal}>
              DISEÑADOR GRÁFICO / UX/UI / WEB
            </motion.span>

            <motion.p variants={reveal}>
              Transformo ideas en experiencias visuales y digitales. Combino
              diseño, estrategia y tecnología para crear soluciones que conectan
              marcas con personas.
            </motion.p>

            <motion.div className="hero-editorial__buttons" variants={reveal}>
              <a href="#proyectos" className="hero-editorial__primary">
                Explorar proyectos
                <ArrowUpRight size={18} />
              </a>

              <a href="#contacto" className="hero-editorial__secondary">
                Hablemos
              </a>
            </motion.div>
          </motion.div>

          <motion.div
            className="hero-editorial__specialties"
            initial={{ opacity: 0, x: 25 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
          >
            <span className="hero-editorial__specialties-label">
              MI ENFOQUE
            </span>

            <div className="hero-editorial__specialty">
              <span>01</span>
              <strong>Visual Design</strong>
              <ArrowUpRight size={16} />
            </div>

            <div className="hero-editorial__specialty">
              <span>02</span>
              <strong>Digital Experience</strong>
              <ArrowUpRight size={16} />
            </div>

            <div className="hero-editorial__specialty">
              <span>03</span>
              <strong>Creative Advertising</strong>
              <ArrowUpRight size={16} />
            </div>

            <div className="hero-editorial__specialty-note">
              <Sparkles size={15} />
              Ideas into meaningful design.
            </div>
          </motion.div>
        </div>

        {/* Cierre */}
        <motion.div
          className="hero-editorial__footer"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.3 }}
        >
          <span>GRAPHIC DESIGN · UX/UI · DIGITAL</span>

          <a href="#sobre-mi">
            DESCUBRE MÁS
            <ArrowDown size={15} />
          </a>

          <span>DP — 001</span>
        </motion.div>
      </div>
    </section>
  );
}
