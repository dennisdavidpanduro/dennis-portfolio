import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";

const navigation = [
  { name: "Inicio", href: "#inicio" },
  { name: "Sobre mí", href: "#sobre-mi" },
  { name: "Proyectos", href: "#proyectos" },
  { name: "Experiencia", href: "#experiencia" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <motion.header
      className="navbar"
      initial={{ opacity: 0, y: -15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
    >
      <div className="navbar__inner container">
        <a href="#inicio" className="navbar__logo">
          DENNIS<span>.</span>
          <small>PORTFOLIO 2026</small>
        </a>

        <nav className="navbar__links">
          {navigation.map((item, index) => (
            <a href={item.href} key={item.name}>
              <span className="navbar__number">0{index + 1}</span>
              {item.name}
            </a>
          ))}
        </nav>

        <a href="#contacto" className="navbar__contact">
          Hablemos
          <span>
            <ArrowUpRight size={17} />
          </span>
        </a>

        <button
          className="navbar__menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Alternar menú"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            className="navbar__mobile"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
          >
            {navigation.map((item, index) => (
              <a
                href={item.href}
                key={item.name}
                onClick={() => setMenuOpen(false)}
              >
                <span>0{index + 1}</span>
                {item.name}
                <ArrowUpRight size={16} />
              </a>
            ))}

            <a href="#contacto" onClick={() => setMenuOpen(false)}>
              Contacto <ArrowUpRight size={16} />
            </a>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
