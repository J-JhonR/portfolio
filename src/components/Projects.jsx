// src/components/Projects.jsx
import { motion } from 'framer-motion';
import { FiGithub, FiExternalLink, FiDatabase, FiShoppingCart, FiUsers, FiLock } from 'react-icons/fi';

const Projects = () => {
  const projects = [
    {
      title: "UNIQ-Pharmacie",
      subtitle: "Application de gestion de pharmacie",
      description: "Application complète avec EJB, JPA et MySQL. Gestion des médicaments, clients, ventes et employés. Interface structurée avec JSP et Tailwind CSS.",
      technologies: ["Java EE", "EJB", "JPA", "MySQL", "JSP", "Tailwind CSS"],
      icon: <FiDatabase className="text-3xl" />,
      gradient: "from-emerald-500 to-teal-500",
    },
    {
      title: "Gestion des ventes de téléphones",
      subtitle: "Application Java Enterprise",
      description: "Développement en Java Enterprise (Servlet + JSP). Gestion des clients, employés et ventes avec jointures SQL pour afficher les données liées.",
      technologies: ["Java", "Servlets", "JSP", "SQL", "JDBC"],
      icon: <FiShoppingCart className="text-3xl" />,
      gradient: "from-blue-500 to-cyan-500",
    },
    {
      title: "PRCS",
      subtitle: "Plateforme de recrutement",
      description: "Plateforme web fullstack : React (frontend) + Django (backend). Système d'inscription, authentification et interaction recruteur/candidat. Interface inspirée des plateformes professionnelles modernes.",
      technologies: ["React", "Django", "REST API", "JWT", "MySQL"],
      icon: <FiUsers className="text-3xl" />,
      gradient: "from-purple-500 to-pink-500",
    },
    {
      title: "E-PEMTShop",
      subtitle: "E-commerce multi-roles",
      description: "Fullstack React/Vite + Node.js/Express. Authentification sécurisée (JWT, OTP), catalogue produits, panier, checkout, tableau de bord vendeur. Upload d'images et API MySQL sécurisée.",
      technologies: ["React", "Node.js", "Express", "MySQL", "JWT", "Tailwind CSS"],
      icon: <FiLock className="text-3xl" />,
      gradient: "from-orange-500 to-red-500",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <section id="projects" className="py-20 bg-gray-50 dark:bg-gray-900/50">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Projets <span className="bg-gradient-to-r from-indigo-600 to-purple-600 dark:from-indigo-400 dark:to-purple-400 bg-clip-text text-transparent">Récents</span>
          </h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Découvrez mes réalisations les plus significatives, combinant innovation technique et expérience utilisateur.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {projects.map((project, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              whileHover={{ y: -8 }}
              className="group relative bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden border border-gray-200 dark:border-gray-700 transition-all duration-300 hover:shadow-2xl"
            >
              <div className={`absolute top-0 left-0 w-1 h-full bg-gradient-to-b ${project.gradient}`}></div>
              <div className="p-6 md:p-8">
                <div className="flex items-center gap-4 mb-4">
                  <div className={`p-3 rounded-xl bg-gradient-to-br ${project.gradient} bg-opacity-10 text-white`}>
                    {project.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-800 dark:text-white">{project.title}</h3>
                    <p className="text-indigo-600 dark:text-indigo-400 text-sm font-medium">{project.subtitle}</p>
                  </div>
                </div>
                <p className="text-gray-600 dark:text-gray-400 mb-4 leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.technologies.map((tech, i) => (
                    <span
                      key={i}
                      className="px-2.5 py-1 text-xs font-medium rounded-lg bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex gap-4">
                  <a
                    href="#"
                    className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors text-sm font-medium"
                  >
                    <FiGithub size={16} /> Code
                  </a>
                  <a
                    href="#"
                    className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors text-sm font-medium"
                  >
                    <FiExternalLink size={16} /> Demo
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;