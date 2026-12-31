import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";

const navigation = [
  { name: "Inicio", href: "#inicio" },
  { name: "Perfil", href: "#sobre-mi" },
  { name: "Proyectos", href: "#proyectos" },
  { name: "Experiencia", href: "#experiencia" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("#inicio");

  const navigate = (href: string) => {
    setActive(href);
    setMenuOpen(false);
  };

  return (
    <motion.header
      className="navbar"
      initial={{ opacity: 0, y: -35 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="navbar__inner container">
        <a
          href="#inicio"
          className="navbar__logo"
          onClick={() => navigate("#inicio")}
        >
          <span className="navbar__logo-name">
            D<span>.</span>P
          </span>
          <small>DESIGN PORTFOLIO</small>
        </a>

        <nav className="navbar__links" aria-label="Navegación principal">
          {navigation.map((item, index) => (
            <a
              href={item.href}
              key={item.href}
              className={active === item.href ? "is-active" : ""}
              onClick={() => navigate(item.href)}
            >
              <span className="navbar__number">0{index + 1}</span>
              {item.name}
              {active === item.href && (
                <motion.span
                  className="navbar__active-indicator"
                  layoutId="navbar-active"
                  transition={{ type: "spring", stiffness: 350, damping: 30 }}
                />
              )}
            </a>
          ))}
        </nav>

        <a
          href="#contacto"
          className="navbar__contact"
          onClick={() => navigate("#contacto")}
        >
          <span>CONTACTO</span>
          <ArrowUpRight size={17} />
        </a>

        <button
          className="navbar__menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            className="navbar__mobile"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
          >
            {navigation.map((item, index) => (
              <motion.a
                href={item.href}
                key={item.href}
                initial={{ opacity: 0, x: -15 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.07 }}
                onClick={() => navigate(item.href)}
              >
                <span>0{index + 1}</span>
                {item.name}
                <ArrowUpRight size={17} />
              </motion.a>
            ))}
            <a href="#contacto" onClick={() => navigate("#contacto")}>
              Contacto <ArrowUpRight size={17} />
            </a>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
