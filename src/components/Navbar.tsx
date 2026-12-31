import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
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
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="navbar__inner">
        <a
          href="#inicio"
          className="navbar__logo"
          onClick={() => navigate("#inicio")}
          aria-label="Ir al inicio"
        >
          <span className="navbar__logo-symbol">
            D<span>.</span>P
          </span>
          <span className="navbar__logo-caption">DESIGN PORTFOLIO</span>
        </a>

        <nav className="navbar__links" aria-label="Navegación principal">
          {navigation.map((item, index) => (
            <a
              href={item.href}
              key={item.href}
              className={`navbar__link ${
                active === item.href ? "is-active" : ""
              }`}
              onClick={() => navigate(item.href)}
            >
              <span className="navbar__link-number">0{index + 1}</span>

              <span>{item.name}</span>

              {active === item.href && (
                <motion.span
                  className="navbar__link-indicator"
                  layoutId="navbar-indicator"
                  transition={{
                    type: "spring",
                    stiffness: 380,
                    damping: 30,
                  }}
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
          <span>HABLEMOS</span>
          <span className="navbar__contact-icon">
            <ArrowUpRight size={16} />
          </span>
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
            aria-label="Navegación móvil"
          >
            {navigation.map((item, index) => (
              <motion.a
                href={item.href}
                key={item.href}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.06 }}
                onClick={() => navigate(item.href)}
              >
                <span className="navbar__mobile-number">0{index + 1}</span>
                {item.name}
                <ArrowUpRight size={17} />
              </motion.a>
            ))}

            <a href="#contacto" onClick={() => navigate("#contacto")}>
              <span className="navbar__mobile-number">05</span>
              Contacto
              <ArrowUpRight size={17} />
            </a>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
