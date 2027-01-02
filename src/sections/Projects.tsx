import { Fragment, useCallback, useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  MotionConfig,
  useInView,
  useMotionValue,
  useSpring,
  useReducedMotion,
  type Variants,
} from "framer-motion";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import type { PointerEvent, TouchEvent } from "react";
import { createPortal } from "react-dom";
import "./Projects.css";

type ImageOrientation = "square" | "wide" | "portrait";

type ProjectImage = {
  src: string;
  alt: string;
  orientation?: ImageOrientation;
};

type ProjectTool = {
  name: "Photoshop" | "Illustrator";
  shortName: "Ps" | "Ai";
  className: "photoshop" | "illustrator";
};

type Project = {
  id: string;
  title: string;
  summary: string;
  disciplines: string[];
  tools: ProjectTool[];
  images: ProjectImage[];
};

type Agency = {
  id: string;
  name: string;
  description: string;
  projects: Project[];
};

type CarouselSlide = {
  id: string;
  index: number;
  agencyId: string;
  agencyName: string;
  agencyDescription: string;
  projectId: string;
  projectTitle: string;
  projectSummary: string;
  disciplines: string[];
  tools: ProjectTool[];
  image: ProjectImage;
  imageIndex: number;
  projectImageCount: number;
};

type SelectedImage = {
  projectId: string;
  index: number;
} | null;

type CarouselPosition =
  | "farPrevious"
  | "previous"
  | "active"
  | "next"
  | "farNext";

/* =========================================
   DATOS DE AGENCIAS Y PROYECTOS
========================================= */

const agencyGroups: Agency[] = [
  {
    id: "tres-i",
    name: "TRES-I",
    description:
      "Proyectos desarrollados dentro de una misma agencia, con identidades y objetivos visuales diferentes.",
    projects: [
      {
        id: "siloe-inmobiliaria",
        title: "Siloé Inmobiliaria",
        summary:
          "Desarrollo de piezas publicitarias para comunicar propuestas inmobiliarias, oportunidades de inversión y estilo de vida. Cada pieza busca destacar el mensaje principal y mantener la identidad de la marca.",
        disciplines: ["Diseño gráfico", "Publicidad digital"],
        tools: [
          {
            name: "Photoshop",
            shortName: "Ps",
            className: "photoshop",
          },
          {
            name: "Illustrator",
            shortName: "Ai",
            className: "illustrator",
          },
        ],
        images: [
          {
            src: "/images/projects/Siloe/Siloe%20(1).png",
            alt: "Pieza publicitaria de Siloé Inmobiliaria sobre terrenos cerca de la playa.",
            orientation: "square",
          },
          {
            src: "/images/projects/Siloe/Siloe%20(2).png",
            alt: "Pieza de campaña de Siloé Inmobiliaria sobre inversión.",
            orientation: "square",
          },
          {
            src: "/images/projects/Siloe/Siloe%20(4).png",
            alt: "Pieza promocional de Siloé Inmobiliaria sobre el avance del proyecto.",
            orientation: "wide",
          },
        ],
      },
      {
        id: "algarrobo-cayalti",
        title: "El Algarrobo de Cayaltí",
        summary:
          "Comunicación visual para presentar el proyecto, sus atractivos, su entorno y referencias de ubicación, como la ruta desde Chiclayo y los lugares cercanos de Zaña.",
        disciplines: ["Diseño gráfico", "Campañas digitales"],
        tools: [
          {
            name: "Photoshop",
            shortName: "Ps",
            className: "photoshop",
          },
          {
            name: "Illustrator",
            shortName: "Ai",
            className: "illustrator",
          },
        ],
        images: [
          {
            src: "/images/projects/Cayalti/Cayalti%20(1).png",
            alt: "Pieza principal del proyecto El Algarrobo de Cayaltí.",
            orientation: "square",
          },
          {
            src: "/images/projects/Cayalti/Cayalti%20(2).png",
            alt: "Banner promocional de lotes del proyecto El Algarrobo de Cayaltí.",
            orientation: "wide",
          },
          {
            src: "/images/projects/Cayalti/Cayalti%20(3).png",
            alt: "Pieza gráfica con una ruta desde Chiclayo hacia Cayaltí.",
            orientation: "square",
          },
          {
            src: "/images/projects/Cayalti/Cayalti%20(4).png",
            alt: "Pieza gráfica sobre el Cruce de Zaña.",
            orientation: "square",
          },
          {
            src: "/images/projects/Cayalti/Cayalti%20(5).png",
            alt: "Pieza gráfica sobre las Ruinas de Zaña.",
            orientation: "square",
          },
          {
            src: "/images/projects/Cayalti/Cayalti%20(6).png",
            alt: "Pieza gráfica sobre la caballeriza de Cayaltí.",
            orientation: "portrait",
          },
          {
            src: "/images/projects/Siloe/Siloe%20(3).png",
            alt: "Pieza de Cayaltí, tierra dulce y generosa, con identidad de Siloé Inmobiliaria.",
            orientation: "square",
          },
        ],
      },
    ],
  },
];

/* =========================================
   SECUENCIA GENERAL DE IMÁGENES
========================================= */

const slides: CarouselSlide[] = agencyGroups
  .flatMap((agency) =>
    agency.projects.flatMap((project) =>
      project.images.map((image, imageIndex) => ({
        id: `${agency.id}-${project.id}-${imageIndex}`,
        index: 0,
        agencyId: agency.id,
        agencyName: agency.name,
        agencyDescription: agency.description,
        projectId: project.id,
        projectTitle: project.title,
        projectSummary: project.summary,
        disciplines: project.disciplines,
        tools: project.tools,
        image,
        imageIndex,
        projectImageCount: project.images.length,
      })),
    ),
  )
  .map((slide, index) => ({ ...slide, index }));

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

const fadeUp: Variants = {
  hidden: {
    opacity: 0,
    y: 24,
    filter: "blur(7px)",
  },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.78,
      ease,
    },
  },
};

const copyVariants: Variants = {
  initial: {
    opacity: 0,
    x: -25,
    y: 8,
    filter: "blur(10px)",
  },
  enter: {
    opacity: 1,
    x: 0,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.62,
      ease,
    },
  },
  exit: {
    opacity: 0,
    x: 18,
    y: -5,
    filter: "blur(8px)",
    transition: {
      duration: 0.22,
      ease: "easeIn",
    },
  },
};

/* =========================================
   POSICIONES DE LAS CINCO IMÁGENES
========================================= */

const cardTargets = {
  farPrevious: {
    x: "-104%",
    y: "-50%",
    rotateY: 34,
    scale: 0.44,
    opacity: 0.5,
    filter: "blur(7px) brightness(0.6)",
    zIndex: 0,
  },
  previous: {
    x: "-95%",
    y: "-50%",
    rotateY: 24,
    scale: 0.62,
    opacity: 0.9,
    filter: "blur(4px) brightness(0.75)",
    zIndex: 1,
  },
  active: {
    x: "-50%",
    y: "-50%",
    rotateY: 0,
    scale: 1,
    opacity: 1,
    filter: "blur(0px) brightness(1)",
    zIndex: 5,
  },
  next: {
    x: "-5%",
    y: "-50%",
    rotateY: -24,
    scale: 0.62,
    opacity: 0.9,
    filter: "blur(4px) brightness(0.75)",
    zIndex: 1,
  },
  farNext: {
    x: "4%",
    y: "-50%",
    rotateY: -34,
    scale: 0.44,
    opacity: 0.5,
    filter: "blur(7px) brightness(0.6)",
    zIndex: 0,
  },
};

// El visor desliza la imagen según la dirección elegida
const viewerVariants: Variants = {
  enter: (direction: number) => ({ opacity: 0, x: direction * 90, scale: 0.9 }),
  center: { opacity: 1, x: 0, scale: 1 },
  exit: (direction: number) => ({
    opacity: 0,
    x: direction * -90,
    scale: 0.94,
  }),
};

/* =========================================
   FUNCIONES AUXILIARES
========================================= */

function getProject(projectId: string): Project | undefined {
  for (const agency of agencyGroups) {
    const project = agency.projects.find((item) => item.id === projectId);

    if (project) return project;
  }

  return undefined;
}

function getAgency(projectId: string): Agency | undefined {
  return agencyGroups.find((agency) =>
    agency.projects.some((project) => project.id === projectId),
  );
}

/* =========================================
   TEXTO ANIMADO PALABRA POR PALABRA
========================================= */

function RevealWords({
  text,
  delay = 0,
  step = 0.08,
}: {
  text: string;
  delay?: number;
  step?: number;
}) {
  return text.split(" ").map((word, index) => (
    <Fragment key={`${word}-${index}`}>
      <span className="projects__word">
        <motion.span
          initial={{ y: "115%" }}
          animate={{ y: "0%" }}
          transition={{ duration: 0.7, ease, delay: delay + index * step }}
        >
          {word}
        </motion.span>
      </span>{" "}
    </Fragment>
  ));
}

/* =========================================
   COMPONENTE PRINCIPAL
========================================= */

function Projects() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovering, setIsHovering] = useState(false);
  const [selectedImage, setSelectedImage] = useState<SelectedImage>(null);

  const [direction, setDirection] = useState(0);

  // Inclinación 3D de la imagen central siguiendo el cursor
  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const rotateX = useSpring(tiltX, { stiffness: 140, damping: 18 });
  const rotateY = useSpring(tiltY, { stiffness: 140, damping: 18 });

  const touchStartX = useRef<number | null>(null);
  const carouselRef = useRef<HTMLDivElement>(null);

  const carouselInView = useInView(carouselRef, {
    amount: 0.2,
  });

  const prefersReducedMotion = useReducedMotion();

  const totalSlides = slides.length;

  const safeIndex = totalSlides > 0 ? activeIndex % totalSlides : 0;

  const activeSlide = slides[safeIndex];

  const activeProject = activeSlide
    ? getProject(activeSlide.projectId)
    : undefined;

  const activeAgency = activeSlide
    ? getAgency(activeSlide.projectId)
    : undefined;

  const selectedProject = selectedImage
    ? getProject(selectedImage.projectId)
    : undefined;

  const selectedAgency = selectedImage
    ? getAgency(selectedImage.projectId)
    : undefined;

  const selectedAsset =
    selectedProject && selectedImage
      ? selectedProject.images[selectedImage.index]
      : undefined;

  /* Ir a una imagen específica. */
  const goTo = useCallback(
    (index: number) => {
      if (totalSlides === 0) return;

      setActiveIndex((index + totalSlides) % totalSlides);
    },
    [totalSlides],
  );

  /* Avanzar una imagen. */
  const goNext = useCallback(() => {
    setActiveIndex((current) => (current + 1) % totalSlides);
  }, [totalSlides]);

  /* Retroceder una imagen. */
  const goPrevious = useCallback(() => {
    setActiveIndex((current) => (current - 1 + totalSlides) % totalSlides);
  }, [totalSlides]);

  /* =========================================
     REPRODUCCIÓN AUTOMÁTICA
  ========================================= */

  useEffect(() => {
    if (
      isHovering ||
      !carouselInView ||
      prefersReducedMotion ||
      totalSlides < 2 ||
      selectedImage
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % totalSlides);
    }, 4300);

    return () => window.clearInterval(timer);
  }, [
    isHovering,
    carouselInView,
    prefersReducedMotion,
    totalSlides,
    selectedImage,
  ]);

  /* =========================================
     NAVEGACIÓN TÁCTIL
  ========================================= */

  const handleTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    touchStartX.current = event.changedTouches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return;

    const endX = event.changedTouches[0]?.clientX ?? touchStartX.current;

    const difference = endX - touchStartX.current;

    touchStartX.current = null;

    if (Math.abs(difference) > 45) {
      if (difference < 0) {
        goNext();
      } else {
        goPrevious();
      }
    }
  };

  const handleTilt = (event: PointerEvent<HTMLSpanElement>) => {
    if (event.pointerType !== "mouse" || prefersReducedMotion) return;
    const box = event.currentTarget.getBoundingClientRect();
    tiltY.set(((event.clientX - box.left) / box.width - 0.5) * 12);
    tiltX.set(((event.clientY - box.top) / box.height - 0.5) * -10);
  };

  const resetTilt = () => {
    tiltX.set(0);
    tiltY.set(0);
  };

  /* =========================================
     VISOR AMPLIADO
  ========================================= */

  const moveLightbox = useCallback((step: number) => {
    setDirection(step);
    setSelectedImage((current) => {
      if (!current) return current;

      const project = getProject(current.projectId);

      if (!project) return current;

      const total = project.images.length;

      return {
        ...current,
        index: (current.index + step + total) % total,
      };
    });
  }, []);

  useEffect(() => {
    if (!selectedImage) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedImage(null);
      }

      if (event.key === "ArrowRight") {
        moveLightbox(1);
      }

      if (event.key === "ArrowLeft") {
        moveLightbox(-1);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;

      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedImage, moveLightbox]);

  if (!activeSlide || !activeProject || !activeAgency) {
    return null;
  }

  const activeProjectNumber =
    activeAgency.projects.findIndex(
      (project) => project.id === activeProject.id,
    ) + 1;

  const getIndex = (offset: number) =>
    (safeIndex + offset + totalSlides) % totalSlides;

  const visibleCards: {
    slide: CarouselSlide;
    position: CarouselPosition;
  }[] = [
    {
      slide: slides[getIndex(-2)],
      position: "farPrevious",
    },
    {
      slide: slides[getIndex(-1)],
      position: "previous",
    },
    {
      slide: activeSlide,
      position: "active",
    },
    {
      slide: slides[getIndex(1)],
      position: "next",
    },
    {
      slide: slides[getIndex(2)],
      position: "farNext",
    },
  ];

  const openActiveImage = () => {
    setDirection(0);
    resetTilt();
    setSelectedImage({
      projectId: activeSlide.projectId,
      index: activeSlide.imageIndex,
    });
  };

  /* =========================================
     RENDER
  ========================================= */

  return (
    <MotionConfig reducedMotion="user">
      <section className="projects" id="proyectos">
        <div className="projects__ambient" aria-hidden="true" />

        <div className="projects__container">
          {/* TÍTULO GENERAL */}

          <motion.header
            className="projects__header"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{
              once: true,
              amount: 0.2,
            }}
          >
            <div className="projects__eyebrow">
              <span className="projects__eyebrow-line" />

              <span>Selección de trabajos</span>

              <span className="projects__eyebrow-index">PORTFOLIO / 2027</span>
            </div>

            <h2>
              Mis <span>proyectos.</span>
            </h2>
          </motion.header>

          <div className="projects__experience">
            {/* INFORMACIÓN IZQUIERDA */}

            <div className="projects__information">
              <motion.div
                className="projects__agency-block"
                initial="hidden"
                whileInView="visible"
                viewport={{
                  once: true,
                  amount: 0.3,
                }}
                variants={fadeUp}
              >
                <span className="projects__eyebrow-small">
                  Experiencia en agencia
                </span>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeAgency.id}
                    className="projects__agency-copy"
                    variants={copyVariants}
                    initial="initial"
                    animate="enter"
                    exit="exit"
                  >
                    <motion.h3>
                      <RevealWords text={activeAgency.name} delay={0.1} />
                    </motion.h3>

                    <p>
                      <RevealWords
                        text={activeAgency.description}
                        delay={0.2}
                        step={0.018}
                      />
                    </p>
                  </motion.div>
                </AnimatePresence>
              </motion.div>

              <motion.div
                className="projects__information-rule"
                initial={{
                  scaleX: 0,
                  opacity: 0,
                }}
                whileInView={{
                  scaleX: 1,
                  opacity: 1,
                }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.8,
                  ease,
                  delay: 0.12,
                }}
              />

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeProject.id}
                  className="projects__project-copy"
                  variants={copyVariants}
                  initial="initial"
                  animate="enter"
                  exit="exit"
                >
                  <div className="projects__project-kicker">
                    <span>PROYECTO</span>

                    <span>{String(activeProjectNumber).padStart(2, "0")}</span>
                  </div>

                  <motion.h4>
                    <RevealWords text={activeProject.title} delay={0.12} />
                  </motion.h4>

                  <p className="projects__project-description">
                    <RevealWords
                      text={activeProject.summary}
                      delay={0.3}
                      step={0.016}
                    />
                  </p>

                  <div className="projects__disciplines">
                    {activeProject.disciplines.map((discipline, index) => (
                      <motion.span
                        key={discipline}
                        initial={{
                          opacity: 0,
                          y: 10,
                        }}
                        animate={{
                          opacity: 1,
                          y: 0,
                        }}
                        transition={{
                          duration: 0.4,
                          delay: 0.18 + index * 0.08,
                        }}
                      >
                        {discipline}
                      </motion.span>
                    ))}
                  </div>

                  <div className="projects__tools-block">
                    <span className="projects__tools-label">
                      Herramientas utilizadas
                    </span>

                    <div className="projects__tools-list">
                      {activeProject.tools.map((tool, index) => (
                        <motion.div
                          className="projects__tool"
                          key={tool.name}
                          title={tool.name}
                          initial={{
                            opacity: 0,
                            y: 12,
                            scale: 0.92,
                          }}
                          animate={{
                            opacity: 1,
                            y: 0,
                            scale: 1,
                          }}
                          transition={{
                            duration: 0.42,
                            delay: 0.25 + index * 0.1,
                          }}
                        >
                          <span
                            className={`projects__tool-icon projects__tool-icon--${tool.className}`}
                            aria-hidden="true"
                          >
                            {tool.shortName}
                          </span>

                          <span className="projects__tool-name">
                            {tool.name}
                          </span>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* PASARELA DERECHA */}

            <div
              ref={carouselRef}
              className="projects__carousel"
              onMouseEnter={() => setIsHovering(true)}
              onMouseLeave={() => setIsHovering(false)}
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
              aria-label="Carrusel de proyectos"
            >
              <div className="projects__carousel-stage">
                <AnimatePresence initial={false}>
                  {visibleCards.map(({ slide, position }) => (
                    <motion.button
                      key={slide.id}
                      type="button"
                      className={`projects__visual-card projects__visual-card--${position}`}
                      initial={{
                        opacity: 0,
                        y: "-43%",
                        scale: 0.42,
                        filter: "blur(18px)",
                      }}
                      animate={cardTargets[position]}
                      whileHover={{
                        scale:
                          position === "active"
                            ? 1.03
                            : position === "previous" || position === "next"
                              ? 0.66
                              : 0.47,
                        filter:
                          position === "active"
                            ? "blur(0px) brightness(1.08)"
                            : "blur(2px) brightness(1)",
                      }}
                      whileTap={{
                        scale: position === "active" ? 0.98 : 0.6,
                      }}
                      exit={{
                        opacity: 0,
                        scale: 0.36,
                        filter: "blur(18px)",
                        transition: {
                          duration: 0.38,
                          ease,
                        },
                      }}
                      transition={{
                        duration: 0.9,
                        ease,
                      }}
                      onClick={() => {
                        if (position === "active") {
                          openActiveImage();
                        } else {
                          goTo(slide.index);
                        }
                      }}
                      aria-label={
                        position === "active"
                          ? `Ampliar imagen de ${slide.projectTitle}`
                          : `Mostrar imagen de ${slide.projectTitle}`
                      }
                      tabIndex={position === "active" ? 0 : -1}
                    >
                      <motion.span
                        className="projects__visual-tilt"
                        style={
                          position === "active"
                            ? { rotateX, rotateY }
                            : { rotateX: 0, rotateY: 0 }
                        }
                        onPointerMove={
                          position === "active" ? handleTilt : undefined
                        }
                        onPointerLeave={resetTilt}
                      >
                        <img
                          src={slide.image.src}
                          alt={position === "active" ? slide.image.alt : ""}
                          draggable="false"
                          loading={position === "active" ? "eager" : "lazy"}
                        />
                      </motion.span>
                    </motion.button>
                  ))}
                </AnimatePresence>
              </div>

              {/* FLECHAS SUTILES DE NAVEGACIÓN */}

              <div className="projects__carousel-controls">
                <button
                  type="button"
                  className="projects__carousel-arrow"
                  onClick={goPrevious}
                  aria-label="Ver imagen anterior"
                >
                  <ArrowLeft size={18} strokeWidth={1.6} />
                </button>

                <div className="projects__counter">
                  <span>
                    {String(safeIndex + 1).padStart(2, "0")} /{" "}
                    {String(totalSlides).padStart(2, "0")}
                  </span>
                  <span className="projects__progress" aria-hidden="true">
                    <motion.span
                      initial={false}
                      animate={{ scaleX: (safeIndex + 1) / totalSlides }}
                      transition={{ duration: 0.6, ease }}
                    />
                  </span>
                </div>

                <button
                  type="button"
                  className="projects__carousel-arrow"
                  onClick={goNext}
                  aria-label="Ver imagen siguiente"
                >
                  <ArrowRight size={18} strokeWidth={1.6} />
                </button>
              </div>
            </div>
          </div>

          {/* PIE DE SECCIÓN */}

          <motion.footer
            className="projects__footer"
            initial={{
              opacity: 0,
              y: 18,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
              amount: 0.65,
            }}
            transition={{
              duration: 0.65,
              ease,
            }}
          >
            <span>DISEÑO · CREATIVIDAD · COMUNICACIÓN</span>

            <strong>Más proyectos en camino.</strong>
          </motion.footer>
        </div>

        {/* VISOR AMPLIADO */}

        {createPortal(
          <AnimatePresence>
            {selectedProject &&
              selectedAgency &&
              selectedAsset &&
              selectedImage && (
                <motion.div
                  className="projects__lightbox"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.22 }}
                  onClick={() => setSelectedImage(null)}
                  role="presentation"
                >
                  <motion.div
                    className="projects__lightbox-content"
                    role="dialog"
                    aria-modal="true"
                    aria-label={`Galería de ${selectedProject.title}`}
                    initial={{
                      opacity: 0,
                      y: 22,
                      scale: 0.82,
                    }}
                    animate={{
                      opacity: 1,
                      y: 0,
                      scale: 1,
                    }}
                    exit={{
                      opacity: 0,
                      y: 12,
                      scale: 0.98,
                    }}
                    transition={{
                      duration: 0.45,
                      ease,
                    }}
                    onClick={(event) => event.stopPropagation()}
                  >
                    <div className="projects__lightbox-header">
                      <div>
                        <span>{selectedAgency.name} · PROYECTO</span>

                        <h3>{selectedProject.title}</h3>
                      </div>

                      <button
                        autoFocus
                        type="button"
                        className="projects__lightbox-close"
                        onClick={() => setSelectedImage(null)}
                        aria-label="Cerrar galería"
                      >
                        <X size={20} />
                      </button>
                    </div>

                    <div className="projects__lightbox-stage">
                      <button
                        type="button"
                        className="projects__lightbox-arrow projects__lightbox-arrow--left"
                        onClick={() => moveLightbox(-1)}
                        aria-label="Ver imagen anterior"
                      >
                        <ArrowLeft size={20} />
                      </button>

                      <AnimatePresence
                        mode="popLayout"
                        initial={false}
                        custom={direction}
                      >
                        <motion.img
                          key={selectedAsset.src}
                          className="projects__lightbox-image"
                          src={selectedAsset.src}
                          alt={selectedAsset.alt}
                          custom={direction}
                          variants={viewerVariants}
                          initial="enter"
                          animate="center"
                          exit="exit"
                          transition={{ duration: 0.45, ease }}
                          drag="x"
                          dragConstraints={{ left: 0, right: 0 }}
                          onDragEnd={(_, info) => {
                            if (Math.abs(info.offset.x) > 60) {
                              moveLightbox(info.offset.x < 0 ? 1 : -1);
                            }
                          }}
                        />
                      </AnimatePresence>

                      <button
                        type="button"
                        className="projects__lightbox-arrow projects__lightbox-arrow--right"
                        onClick={() => moveLightbox(1)}
                        aria-label="Ver imagen siguiente"
                      >
                        <ArrowRight size={20} />
                      </button>
                    </div>

                    <div className="projects__lightbox-info">
                      <p>{selectedAsset.alt}</p>

                      <span>
                        {String(selectedImage.index + 1).padStart(2, "0")} /{" "}
                        {String(selectedProject.images.length).padStart(2, "0")}
                      </span>
                    </div>

                    <div className="projects__lightbox-thumbnails">
                      {selectedProject.images.map((image, index) => (
                        <button
                          type="button"
                          key={image.src}
                          className={
                            "projects__lightbox-thumb " +
                            (selectedImage.index === index
                              ? "projects__lightbox-thumb--active"
                              : "")
                          }
                          onClick={() => {
                            setDirection(index > selectedImage.index ? 1 : -1);
                            setSelectedImage({
                              projectId: selectedProject.id,
                              index,
                            });
                          }}
                          aria-label={`Ver imagen ${index + 1}`}
                          aria-pressed={selectedImage.index === index}
                        >
                          <img src={image.src} alt="" loading="lazy" />
                        </button>
                      ))}
                    </div>

                    <div className="projects__lightbox-help">
                      Flechas del teclado para navegar · ESC para cerrar
                    </div>
                  </motion.div>
                </motion.div>
              )}
          </AnimatePresence>,
          document.body,
        )}
      </section>
    </MotionConfig>
  );
}

export default Projects;
