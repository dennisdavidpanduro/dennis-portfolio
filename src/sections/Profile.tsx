import {
  motion,
  MotionConfig,
  useMotionValue,
  useSpring,
  type Variants,
} from "framer-motion";
import type { CSSProperties, PointerEvent } from "react";

type LogoName =
  | "photoshop"
  | "illustrator"
  | "figma"
  | "after-effects"
  | "premiere"
  | "vscode";

type Program = {
  name: string;
  logo: LogoName;
};

const programs: Program[] = [
  { name: "Photoshop", logo: "photoshop" },
  { name: "Illustrator", logo: "illustrator" },
  { name: "Figma", logo: "figma" },
  { name: "After Effects", logo: "after-effects" },
  { name: "Premiere Pro", logo: "premiere" },
  { name: "Visual Studio Code", logo: "vscode" },
];

/* =========================================
   ANIMACIONES
========================================= */

const fadeUp: Variants = {
  hidden: {
    opacity: 0,
    y: 34,
    filter: "blur(6px)",
  },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const staggerContainer: Variants = {
  hidden: {
    opacity: 1,
  },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.13,
      delayChildren: 0.08,
    },
  },
};

/* =========================================
   LOGOTIPOS ORIGINALES
========================================= */

function ProgramLogo({ name }: { name: LogoName }) {
  const common = {
    viewBox: "0 0 128 128",
    xmlns: "http://www.w3.org/2000/svg",
    className: "profile-v2__program-svg",
    "aria-hidden": true as const,
  };

  switch (name) {
    case "photoshop":
      return (
        <svg {...common}>
          <path
            fill="#001e36"
            d="M22.666 1.6C10.133 1.6 0 11.734 0 24.268v79.464C0 116.266 10.133 126.4 22.666 126.4h82.668C117.867 126.4 128 116.266 128 103.732V24.268C128 11.734 117.867 1.6 105.334 1.6H22.666zm23.201 31.734c4.373 0 8 .532 10.986 1.652A19.05 19.05 0 0 1 64 39.361a16.976 16.976 0 0 1 3.894 6.079c.8 2.24 1.225 4.533 1.225 6.933 0 4.587-1.066 8.373-3.2 11.36-2.132 2.986-5.118 5.227-8.585 6.507-3.627 1.334-7.627 1.813-12 1.813-1.28 0-2.135 0-2.668-.053-.533-.053-1.28-.053-2.293-.053v17.12c.053.373-.213.694-.586.747H29.44c-.426 0-.638-.215-.638-.695V34.24c0-.373.16-.588.533-.588.907 0 1.76 0 2.986-.052 1.28-.054 2.613-.052 4.053-.106 1.44-.053 2.987-.054 4.64-.107 1.654-.054 3.254-.053 4.854-.053zm1.19 10.504a18.68 18.68 0 0 0-.817.002c-1.386 0-2.613.001-3.627.055-1.066-.054-1.812-.001-2.185.052v17.92c.746.054 1.438.106 2.078.106h2.828c2.08 0 4.16-.32 6.133-.96 1.707-.48 3.2-1.494 4.373-2.827 1.12-1.334 1.654-3.146 1.654-5.493a8.776 8.776 0 0 0-1.226-4.746c-.907-1.386-2.188-2.454-3.735-3.04-1.727-.7-3.576-1.033-5.476-1.07zm44.73 2.723c2.187 0 4.427.158 6.613.478 1.6.213 3.146.642 4.586 1.229.214.053.427.265.533.478.054.213.108.427.108.64v8.694a.655.655 0 0 1-.266.533c-.48.107-.747.107-.96 0-1.6-.853-3.308-1.439-5.122-1.812-1.973-.427-3.946-.695-5.972-.695-1.067-.054-2.188.108-3.201.374-.694.16-1.28.534-1.653 1.067-.266.427-.426.96-.426 1.44s.214.96.534 1.386c.48.587 1.119 1.068 1.812 1.442a48.8 48.8 0 0 0 3.787 1.757c2.88.96 5.653 2.295 8.213 3.895 1.76 1.12 3.2 2.614 4.213 4.427a11.509 11.509 0 0 1 1.228 5.493 12.412 12.412 0 0 1-2.082 7.093 13.362 13.362 0 0 1-5.972 4.746c-2.614 1.12-5.814 1.707-9.654 1.707-2.454 0-4.852-.213-7.252-.693a21.51 21.51 0 0 1-5.44-1.707c-.373-.213-.641-.587-.588-1.014V78.24c0-.16.053-.374.213-.48.16-.107.32-.052.48.054a22.83 22.83 0 0 0 6.614 2.614c2.027.533 4.161.799 6.295.799 2.026 0 3.466-.267 4.426-.747.853-.373 1.439-1.28 1.439-2.24 0-.746-.426-1.441-1.28-2.135-.853-.693-2.613-1.492-5.226-2.505a32.638 32.638 0 0 1-7.574-3.84 13.81 13.81 0 0 1-4.053-4.533 11.44 11.44 0 0 1-1.226-5.44c0-2.293.639-4.48 1.812-6.453 1.333-2.133 3.308-3.84 5.602-4.906 2.506-1.28 5.652-1.867 9.44-1.867z"
          />
        </svg>
      );

    case "illustrator":
      return (
        <svg {...common}>
          <path
            fill="#330000"
            d="M105.33 1.6H22.67A22.64 22.64 0 0 0 0 24.27v79.46a22.64 22.64 0 0 0 22.67 22.67h82.66A22.64 22.64 0 0 0 128 103.73V24.27A22.64 22.64 0 0 0 105.33 1.6Zm-27.09 88H67.09a.82.82 0 0 1-.85-.59l-4.37-12.74H42L38 88.8a.93.93 0 0 1-1 .75H27c-.58 0-.74-.32-.58-1l17.1-49.4c.16-.54.32-1.12.53-1.76a18.14 18.14 0 0 0 .32-3.47.54.54 0 0 1 .43-.59h13.81c.43 0 .64.16.7.43l19.46 54.93c.16.59 0 .86-.53.86Zm18.4-.6c0 .59-.21.85-.69.85H85.49a.75.75 0 0 1-.8-.85V47.89c0-.53.22-.74.7-.74H96c.48 0 .69.26.69.74Zm-1.12-48.2a6.3 6.3 0 0 1-4.85 1.87 6.61 6.61 0 0 1-4.75-1.87 6.87 6.87 0 0 1-1.81-4.91A6.23 6.23 0 0 1 86 31.15a6.8 6.8 0 0 1 4.74-1.87 6.4 6.4 0 0 1 4.86 1.87 6.75 6.75 0 0 1 1.76 4.74 6.76 6.76 0 0 1-1.84 4.91ZM58.67 65.44H45.12c.8-2.24 1.6-4.75 2.35-7.47s1.65-5.33 2.45-7.89a64.65 64.65 0 0 0 1.81-6.88h.11c.37 1.28.75 2.67 1.17 4.16s.91 3.09 1.44 4.75 1 3.25 1.55 4.9 1 3.15 1.44 4.59.91 2.72 1.23 3.84Z"
          />
        </svg>
      );

    case "figma":
      return (
        <svg {...common}>
          <path
            fill="#0acf83"
            d="M45.5 129c11.9 0 21.5-9.6 21.5-21.5V86H45.5C33.6 86 24 95.6 24 107.5S33.6 129 45.5 129z"
          />
          <path
            fill="#a259ff"
            d="M24 64.5C24 52.6 33.6 43 45.5 43H67v43H45.5C33.6 86 24 76.4 24 64.5z"
          />
          <path
            fill="#f24e1e"
            d="M24 21.5C24 9.6 33.6 0 45.5 0H67v43H45.5C33.6 43 24 33.4 24 21.5z"
          />
          <path
            fill="#ff7262"
            d="M67 0h21.5C100.4 0 110 9.6 110 21.5S100.4 43 88.5 43H67z"
          />
          <path
            fill="#1abcfe"
            d="M110 64.5c0 11.9-9.6 21.5-21.5 21.5S67 76.4 67 64.5 76.6 43 88.5 43 110 52.6 110 64.5z"
          />
        </svg>
      );

    case "after-effects":
      return (
        <svg {...common}>
          <path
            fill="#1F0740"
            d="M87 52.4c-7.5.9-7.5 9.2-7.5 9.2h14.9c.1 0 .8-9.2-7.4-9.2zM38.2 63.1H51l-6.4-24.4z"
          />
          <path
            fill="#1F0740"
            d="M0 0v128h128V0H0zm57.5 88.6L53 72.5H36.2l-4.4 16.1h-9.4l16-54.9v-3.8h12.2l17.3 58.7H57.5zm46-19.6h-24c1.9 19.2 21.2 10 21.2 10v8s-1.3 2.6-14.8 2.6-16.3-18.3-16.3-18.3v-4.7s1.3-22 17.3-22 16.5 14.6 16.5 14.6V69z"
          />
        </svg>
      );

    case "premiere":
      return (
        <svg {...common}>
          <path
            fill="#2A0634"
            d="M50.3 38.5h-7.4v20.7h7.4c5 0 9.1-4.1 9.1-9.1v-2.4c0-5.1-4.1-9.2-9.1-9.2z"
          />
          <path
            fill="#2A0634"
            d="M0 0v128h128V0H0zm51.2 67.5h-8.3v21.3h-9.6V30.3h18.5c9.4-.1 17.1 7.4 17.2 16.8v2.3c0 9.9-8 18-17.8 18.1zm46.1-14.2s-7 0-10.1 1.3v34.2H77.1V48.9s10.2-5.1 20.2-3.8v8.2z"
          />
        </svg>
      );

    case "vscode":
      return (
        <svg {...common}>
          <mask
            id="profile-v2-vscode-mask"
            width="128"
            height="128"
            x="0"
            y="0"
            maskUnits="userSpaceOnUse"
          >
            <path
              fill="#fff"
              fillRule="evenodd"
              d="M90.767 127.126a7.968 7.968 0 0 0 6.35-.244l26.353-12.681a8 8 0 0 0 4.53-7.209V21.009a8 8 0 0 0-4.53-7.21L97.117 1.12a7.97 7.97 0 0 0-9.093 1.548l-50.45 46.026L15.6 32.013a5.328 5.328 0 0 0-6.807.302l-7.048 6.411a5.335 5.335 0 0 0-.006 7.888L20.796 64 1.74 81.387a5.336 5.336 0 0 0 .006 7.887l7.048 6.411a5.327 5.327 0 0 0 6.807.303l21.974-16.68 50.45 46.025a7.96 7.96 0 0 0 2.743 1.793Zm5.252-92.183L57.74 64l38.28 29.058V34.943Z"
              clipRule="evenodd"
            />
          </mask>

          <g mask="url(#profile-v2-vscode-mask)">
            <path
              fill="#0065A9"
              d="M123.471 13.82 97.097 1.12A7.973 7.973 0 0 0 88 2.668L1.662 81.387a5.333 5.333 0 0 0 .006 7.887l7.052 6.411a5.333 5.333 0 0 0 6.811.303l103.971-78.875c3.488-2.646 8.498-.158 8.498 4.22v-.306a8.001 8.001 0 0 0-4.529-7.208Z"
            />
            <path
              fill="#007ACC"
              d="m123.471 114.181-26.374 12.698A7.973 7.973 0 0 1 88 125.333L1.662 46.613a5.333 5.333 0 0 1 .006-7.887l7.052-6.411a5.333 5.333 0 0 1 6.811-.303l103.971 78.874c3.488 2.647 8.498.159 8.498-4.219v.306a8.001 8.001 0 0 0-4.529 7.208Z"
            />
            <path
              fill="#1F9CF0"
              d="M97.098 126.882A7.977 7.977 0 0 1 88 125.333c2.952 2.952 8 .861 8-3.314V5.98c0-4.175-5.048-6.266-8-3.313a7.977 7.977 0 0 1 9.098-1.549L123.467 13.8A8 8 0 0 1 128 21.01v85.982a8 8 0 0 1-4.533 7.21l-26.369 12.681Z"
            />
          </g>
        </svg>
      );
  }
}

/* =========================================
   PERFIL
========================================= */

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

// Cada línea del nombre sube desde detrás de una máscara
const nameLines: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.14 } },
};

const lineUp: Variants = {
  hidden: { y: "115%" },
  visible: { y: "0%", transition: { duration: 0.9, ease } },
};

// Líneas que se dibujan de izquierda a derecha
const drawLine: Variants = {
  hidden: { scaleX: 0 },
  visible: { scaleX: 1, transition: { duration: 0.9, delay: 0.3, ease } },
};

// El punto de "Programas." cae con rebote
const dropDot: Variants = {
  hidden: { y: -28, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { type: "spring", stiffness: 380, damping: 10, delay: 0.45 },
  },
};

function Profile() {
  // Luz lima que sigue suavemente al cursor
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const glowX = useSpring(pointerX, { stiffness: 60, damping: 20 });
  const glowY = useSpring(pointerY, { stiffness: 60, damping: 20 });

  const moveGlow = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType !== "mouse") return;
    const box = event.currentTarget.getBoundingClientRect();
    pointerX.set(event.clientX - box.left);
    pointerY.set(event.clientY - box.top);
  };

  return (
    <MotionConfig reducedMotion="user">
      <section className="profile-v2" id="sobre-mi" onPointerMove={moveGlow}>
        <motion.div
          className="profile-v2__glow"
          style={{ x: glowX, y: glowY }}
          aria-hidden="true"
        />

        <div className="profile-v2__container">
          {/* ENCABEZADO */}
          <motion.div
            className="profile-v2__eyebrow"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.8 }}
          >
            <motion.span
              className="profile-v2__eyebrow-line"
              variants={drawLine}
            />
            <span>Sobre mí</span>
          </motion.div>

          <div className="profile-v2__layout">
            {/* PRESENTACIÓN */}
            <motion.div
              className="profile-v2__intro"
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
            >
              <motion.span className="profile-v2__greeting" variants={fadeUp}>
                ¡Hola! Soy
              </motion.span>

              <motion.h2 variants={nameLines}>
                <i className="profile-v2__line">
                  <motion.i variants={lineUp}>Dennis David</motion.i>
                </i>
                <i className="profile-v2__line">
                  <motion.i variants={lineUp}>
                    <span>Panduro Pizarro.</span>
                  </motion.i>
                </i>
              </motion.h2>

              <motion.div className="profile-v2__profession" variants={fadeUp}>
                <span className="profile-v2__profession-dot" />
                DISEÑADOR GRÁFICO & DIGITAL
              </motion.div>

              <motion.div className="profile-v2__description" variants={fadeUp}>
                <p>
                  Soy diseñador gráfico y digital con experiencia en piezas
                  publicitarias y comerciales, diseño web y{" "}
                  <strong className="profile-v2__highlight">
                    <span>comunicación visual</span>
                    <motion.span
                      className="profile-v2__highlight-marker"
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true, amount: 0.9 }}
                      transition={{ duration: 1, delay: 0.8, ease }}
                    />
                  </strong>{" "}
                  para campañas digitales.
                </p>
                <p>
                  Me interesa transformar ideas en soluciones visuales claras,
                  atractivas y coherentes con la identidad de cada marca,
                  combinando creatividad y herramientas digitales.
                </p>
              </motion.div>

              <motion.div className="profile-v2__signature" variants={fadeUp}>
                Creatividad con intención.
                <motion.span
                  className="profile-v2__signature-line"
                  variants={drawLine}
                  aria-hidden="true"
                />
              </motion.div>
            </motion.div>

            {/* PROGRAMAS */}
            <motion.aside
              className="profile-v2__programs"
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
            >
              <motion.div
                className="profile-v2__programs-heading"
                variants={fadeUp}
              >
                <span>Mi entorno creativo</span>
                <h3>
                  Programas<motion.span variants={dropDot}>.</motion.span>
                </h3>
                <p>
                  Herramientas que forman parte de mi proceso creativo y
                  digital.
                </p>
              </motion.div>

              <motion.div
                className="profile-v2__programs-grid"
                variants={staggerContainer}
              >
                {programs.map((program, index) => (
                  <motion.article
                    className="profile-v2__program"
                    key={program.name}
                    variants={fadeUp}
                    style={{ "--i": index } as CSSProperties}
                  >
                    <div className="profile-v2__float">
                      <motion.div
                        className="profile-v2__program-icon"
                        whileHover={{ y: -6, scale: 1.12, rotate: -4 }}
                        whileTap={{ scale: 0.94 }}
                        transition={{
                          type: "spring",
                          stiffness: 300,
                          damping: 14,
                        }}
                      >
                        <ProgramLogo name={program.logo} />
                      </motion.div>
                    </div>
                    <h4 className="profile-v2__program-name">{program.name}</h4>
                  </motion.article>
                ))}
              </motion.div>
            </motion.aside>
          </div>

          {/* PIE */}
          <motion.div
            className="profile-v2__footer"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.8 }}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            <motion.i
              className="profile-v2__footer-line"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease }}
              aria-hidden="true"
            />
            <span>DISEÑO · CREATIVIDAD · TECNOLOGÍA</span>
            <strong>DP.</strong>
          </motion.div>
        </div>
      </section>
    </MotionConfig>
  );
}

export default Profile;
