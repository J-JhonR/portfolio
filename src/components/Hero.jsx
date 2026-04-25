// src/components/Hero.jsx
import { motion } from 'framer-motion';
import { FiGithub, FiMail, FiPhone, FiMapPin } from 'react-icons/fi';
import { FaReact, FaNodeJs, FaJava, FaPython } from 'react-icons/fa';

const Hero = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } },
  };

  const techIcons = [
    { icon: FaJava,   label: 'Java'   },
    { icon: FaPython, label: 'Python' },
    { icon: FaNodeJs, label: 'Node'   },
    { icon: FaReact,  label: 'React'  },
  ];

  return (
    <section
      id="home"
      className="min-h-screen flex items-center pt-20 pb-16 overflow-x-hidden"
    >
      <div className="w-full max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col lg:grid lg:grid-cols-2 gap-10 lg:gap-12 items-center"
        >
          {/* ── Photo – affichée EN PREMIER sur mobile ── */}
          <motion.div
            variants={itemVariants}
            className="order-first lg:order-last flex justify-center w-full"
          >
            <div className="relative w-56 h-56 sm:w-72 sm:h-72 lg:w-96 lg:h-96 flex-shrink-0">
              {/* Halo décoratif */}
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-400 to-purple-500 rounded-2xl opacity-20 blur-3xl animate-pulse" />

              {/* Cadre photo */}
              <div className="relative w-full h-full rounded-2xl overflow-hidden shadow-2xl border-4 border-white dark:border-gray-800">
                <img
                  src="/images/profile.png"
                  alt="Gamanuel Joissaint"
                  className="w-full h-full object-cover object-top"
                  loading="eager"
                />
              </div>

              {/* Pastilles tech */}
              <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 flex gap-2 bg-white/85 dark:bg-gray-900/85 backdrop-blur-sm px-3 py-2 rounded-full shadow-lg">
                {techIcons.map(({ icon: Icon, label }) => (
                  <div
                    key={label}
                    title={label}
                    className="p-1.5 sm:p-2 rounded-full bg-indigo-100 dark:bg-indigo-900/50"
                  >
                    <Icon className="text-indigo-600 dark:text-indigo-400 w-4 h-4 sm:w-5 sm:h-5" />
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* ── Texte ── */}
          <div className="space-y-5 text-center lg:text-left w-full">
            <motion.div variants={itemVariants}>
              <span className="inline-block px-4 py-1.5 rounded-full bg-indigo-100 dark:bg-indigo-950/50 text-indigo-700 dark:text-indigo-400 text-sm font-semibold">
                👋 Bonjour, je suis
              </span>
            </motion.div>

            <motion.h1
              variants={itemVariants}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight"
            >
              Gamanuel{' '}
              <span className="bg-gradient-to-r from-indigo-600 to-purple-600 dark:from-indigo-400 dark:to-purple-400 bg-clip-text text-transparent">
                JOISSAINT
              </span>
            </motion.h1>

            <motion.h2
              variants={itemVariants}
              className="text-xl sm:text-2xl md:text-3xl text-gray-600 dark:text-gray-400"
            >
              Développeur{' '}
              <span className="font-semibold text-indigo-600 dark:text-indigo-400">
                Full Stack
              </span>
            </motion.h2>

            <motion.p
              variants={itemVariants}
              className="text-gray-600 dark:text-gray-400 text-base sm:text-lg leading-relaxed max-w-lg mx-auto lg:mx-0"
            >
              Passionné par la création d'applications web modernes, robustes et
              performantes. Expert en écosystèmes Java, Django, Node.js et React.
            </motion.p>

            {/* Boutons CTA */}
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap justify-center lg:justify-start gap-3 pt-2"
            >
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-lg transition-all shadow-lg hover:shadow-indigo-500/25 text-sm sm:text-base"
              >
                Me contacter
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="https://github.com/J-JhonR"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 border border-gray-300 dark:border-gray-700 hover:border-indigo-600 dark:hover:border-indigo-600 rounded-lg transition-all flex items-center gap-2 text-sm sm:text-base"
              >
                <FiGithub size={18} /> GitHub
              </motion.a>
            </motion.div>

            {/* Infos de contact */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col items-center lg:items-start gap-2.5 pt-4 text-gray-600 dark:text-gray-400 text-sm sm:text-base"
            >
              <a
                href="mailto:Gamanuel.joissaint@uniq.edu"
                className="flex items-center gap-3 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
              >
                <FiMail className="text-indigo-600 dark:text-indigo-400 flex-shrink-0" />
                <span>Gamanuel.joissaint@uniq.edu</span>
              </a>
              <a
                href="tel:+50940251126"
                className="flex items-center gap-3 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
              >
                <FiPhone className="text-indigo-600 dark:text-indigo-400 flex-shrink-0" />
                <span>+509 4025 1126</span>
              </a>
              <div className="flex items-center gap-3">
                <FiMapPin className="text-indigo-600 dark:text-indigo-400 flex-shrink-0" />
                <span>Port-au-Prince, Haïti</span>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;