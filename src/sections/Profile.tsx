import { motion } from "framer-motion";
import {
  Palette,
  Megaphone,
  PanelsTopLeft,
  Code2,
  Shapes,
  Image,
  Film,
  Monitor,
  PenTool,
  Layers3,
  Sparkles,
  ArrowUpRight,
} from "lucide-react";

const skills = [
  {
    number: "01",
    title: "Diseño gráfico",
    description: "Comunicación visual e identidad de marca.",
    icon: Palette,
  },
  {
    number: "02",
    title: "Diseño publicitario",
    description: "Campañas, piezas digitales y contenido visual.",
    icon: Megaphone,
  },
  {
    number: "03",
    title: "Diseño digital",
    description: "Banners, contenido para plataformas y formatos digitales.",
    icon: PanelsTopLeft,
  },
  {
    number: "04",
    title: "Diseño UX/UI",
    description: "Interfaces y experiencias para productos digitales.",
    icon: Layers3,
  },
  {
    number: "05",
    title: "Diseño web",
    description: "Diseño visual y desarrollo frontend.",
    icon: Code2,
  },
];

const tools = [
  { name: "Photoshop", category: "Diseño", icon: Image },
  { name: "Illustrator", category: "Diseño", icon: PenTool },
  { name: "Figma", category: "Interfaces", icon: Shapes },
  { name: "After Effects", category: "Motion", icon: Film },
  { name: "Premiere Pro", category: "Video", icon: Monitor },
  { name: "HTML / CSS", category: "Desarrollo", icon: Code2 },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 28,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: "easeOut" as const,
    },
  },
};

function Profile() {
  return (
    <section className="profile-section" id="sobre-mi">
      <div className="profile-section__transition" />

      <div className="profile-container">
        <motion.div
          className="profile-heading"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <motion.div
            className="profile-heading__eyebrow"
            variants={itemVariants}
          >
            <span className="profile-heading__line" />
            <span>01 — CONOCE MI PERFIL</span>
          </motion.div>

          <motion.div
            className="profile-heading__intro"
            variants={itemVariants}
          >
            <div className="profile-heading__main">
              <span className="profile-heading__greeting">¡Hola! Soy</span>

              <h2>
                Dennis
                <br />
                <span>Panduro.</span>
              </h2>
            </div>

            <div className="profile-heading__description">
              <span className="profile-heading__description-label">
                DISEÑADOR GRÁFICO & DIGITAL
              </span>

              <p>
                Me interesa transformar ideas en soluciones visuales que
                comuniquen, conecten y generen impacto. Combino diseño gráfico,
                creatividad y herramientas digitales para desarrollar piezas y
                experiencias visuales.
              </p>

              <p>
                Disfruto explorar nuevas formas de comunicar, trabajar en
                proyectos digitales y seguir ampliando mis conocimientos en
                diseño, tecnología y desarrollo web.
              </p>

              <div className="profile-heading__signature">
                <Sparkles size={17} />
                <span>Creatividad con intención.</span>
              </div>
            </div>
          </motion.div>
        </motion.div>

        <div className="profile-content">
          <motion.div
            className="profile-skills"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
          >
            <div className="profile-section-title">
              <span>02 /</span>
              <h3>Lo que hago</h3>
            </div>

            <div className="profile-skills__list">
              {skills.map((skill) => {
                const Icon = skill.icon;

                return (
                  <motion.article
                    className="profile-skill"
                    key={skill.number}
                    variants={itemVariants}
                    whileHover={{ x: 7 }}
                  >
                    <span className="profile-skill__number">
                      {skill.number}
                    </span>

                    <div className="profile-skill__content">
                      <h4>{skill.title}</h4>
                      <p>{skill.description}</p>
                    </div>

                    <Icon
                      className="profile-skill__icon"
                      size={21}
                      strokeWidth={1.7}
                    />

                    <ArrowUpRight className="profile-skill__arrow" size={17} />
                  </motion.article>
                );
              })}
            </div>
          </motion.div>

          <motion.div
            className="profile-tools"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
          >
            <div className="profile-section-title">
              <span>03 /</span>
              <h3>Herramientas</h3>
            </div>

            <p className="profile-tools__description">
              Tecnologías y programas que forman parte de mi proceso creativo.
            </p>

            <div className="profile-tools__grid">
              {tools.map((tool, index) => {
                const Icon = tool.icon;

                return (
                  <motion.article
                    className="profile-tool"
                    key={tool.name}
                    variants={itemVariants}
                    whileHover={{
                      y: -6,
                      rotate: index % 2 === 0 ? -1 : 1,
                    }}
                  >
                    <div className="profile-tool__icon">
                      <Icon size={25} strokeWidth={1.7} />
                    </div>

                    <div className="profile-tool__info">
                      <span>{tool.category}</span>
                      <h4>{tool.name}</h4>
                    </div>

                    <ArrowUpRight className="profile-tool__arrow" size={16} />
                  </motion.article>
                );
              })}
            </div>

            <div className="profile-tools__note">
              <span className="profile-tools__note-dot" />
              <p>
                Siempre aprendiendo, explorando y sumando nuevas herramientas.
              </p>
            </div>
          </motion.div>
        </div>

        <motion.div
          className="profile-bottom"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span>DISEÑO · CREATIVIDAD · TECNOLOGÍA</span>
          <span className="profile-bottom__symbol">DP.</span>
        </motion.div>
      </div>
    </section>
  );
}

export default Profile;
