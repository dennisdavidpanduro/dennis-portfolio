
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";

const navigation = [
  { name: "Perfil", href: "#sobre-mi" },
  { name: "Proyectos", href: "#proyectos" },
  { name: "Experiencia", href: "#experiencia" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navigate = () => setMenuOpen(false);

  return (
    <motion.header
      className="navbar"
      initial={{ opacity: 0, y: -25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="navbar__inner">
        <a href="#inicio" className="navbar__logo" onClick={navigate}>
          <span className="navbar__logo-mark">✳</span>
          <span className="navbar__logo-name">Dennis Panduro</span>
        </a>

        <nav className="navbar__links" aria-label="Navegación principal">
          {navigation.map((item) => (
            <a
              href={item.href}
              key={item.href}
              className="navbar__link"
            >
              {item.name}
            </a>
          ))}
        </nav>

        <a href="#contacto" className="navbar__contact">
          Contacto
          <ArrowUpRight size={16} />
        </a>

        <button
          className="navbar__menu-button"
          onClick={() => setMenuOpen((previous) => !previous)}
          aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            className="navbar__mobile"
            initial={{ opacity: 0, y: -10, height: 0 }}
            animate={{ opacity: 1, y: 0, height: "auto" }}
            exit={{ opacity: 0, y: -10, height: 0 }}
            transition={{ duration: 0.25 }}
          >
            {navigation.map((item) => (
              <a
                href={item.href}
                key={item.href}
                onClick={navigate}
              >
                {item.name}
                <ArrowUpRight size={17} />
              </a>
            ))}

            <a href="#contacto" onClick={navigate}>
              Contacto
              <ArrowUpRight size={17} />
            </a>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
