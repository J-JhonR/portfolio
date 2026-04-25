import { motion } from 'framer-motion';
import {
  SiPython,
  SiJavascript,
  SiDjango,
  SiNodedotjs,
  SiReact,
  SiTailwindcss,
  SiMysql,
  SiGithub,
  SiEclipseide,
} from 'react-icons/si';
import { FaJava, FaLanguage, FaBrain, FaRocket } from 'react-icons/fa';
import { VscVscode } from 'react-icons/vsc';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Langages',
      icon: <FaJava className="text-2xl" />,
      skills: [
        { name: 'Java', icon: <FaJava />, level: 90 },
        { name: 'Python', icon: <SiPython />, level: 85 },
        { name: 'JavaScript', icon: <SiJavascript />, level: 88 },
      ],
    },
    {
      title: 'Frameworks & Bibliothèques',
      icon: <SiReact className="text-2xl" />,
      skills: [
        { name: 'Django', icon: <SiDjango />, level: 85 },
        { name: 'Node.js/Express', icon: <SiNodedotjs />, level: 87 },
        { name: 'React', icon: <SiReact />, level: 90 },
        { name: 'Java EE (EJB/JSP)', icon: <FaJava />, level: 85 },
        { name: 'Tailwind CSS', icon: <SiTailwindcss />, level: 92 },
      ],
    },
    {
      title: 'Bases de données & Outils',
      icon: <SiMysql className="text-2xl" />,
      skills: [
        { name: 'MySQL', icon: <SiMysql />, level: 88 },
        { name: 'Git/GitHub', icon: <SiGithub />, level: 87 },
        { name: 'VS Code', icon: <VscVscode />, level: 90 },
        { name: 'Eclipse', icon: <SiEclipseide />, level: 85 },
      ],
    },
  ];

  const otherSkills = [
    { name: 'Français (Bon niveau)', icon: <FaLanguage /> },
    { name: 'Créole (Courant)', icon: <FaLanguage /> },
    { name: 'Anglais (Intermédiaire)', icon: <FaLanguage /> },
    { name: 'Résolution de problèmes', icon: <FaBrain /> },
    { name: 'Esprit analytique', icon: <FaBrain /> },
    { name: 'Apprentissage rapide', icon: <FaRocket /> },
    { name: 'Autonomie & Discipline', icon: <FaRocket /> },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <section id="skills" className="py-20 bg-gray-50 dark:bg-gray-900/50">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Compétences{' '}
            <span className="bg-gradient-to-r from-indigo-600 to-purple-600 dark:from-indigo-400 dark:to-purple-400 bg-clip-text text-transparent">
              Techniques
            </span>
          </h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Un éventail de technologies maîtrisées pour développer des solutions complètes et innovantes.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12"
        >
          {skillCategories.map((category) => (
            <motion.div
              key={category.title}
              variants={itemVariants}
              className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-200 dark:border-gray-700"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 rounded-lg bg-gradient-to-r from-indigo-500 to-purple-500 text-white">
                  {category.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-800 dark:text-white">{category.title}</h3>
              </div>
              <div className="space-y-4">
                {category.skills.map((skill) => (
                  <div key={skill.name}>
                    <div className="flex justify-between items-center mb-1">
                      <div className="flex items-center gap-2 text-gray-700 dark:text-gray-300">
                        {skill.icon}
                        <span className="text-sm font-medium">{skill.name}</span>
                      </div>
                      <span className="text-sm text-gray-500 dark:text-gray-400">{skill.level}%</span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        viewport={{ once: true }}
                        className="bg-gradient-to-r from-indigo-500 to-purple-500 h-2 rounded-full"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg border border-gray-200 dark:border-gray-700"
        >
          <h3 className="text-2xl font-bold text-center mb-6">Atouts & Langues</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {otherSkills.map((skill) => (
              <motion.div
                key={skill.name}
                whileHover={{ scale: 1.02 }}
                className="flex items-center gap-3 p-3 rounded-lg bg-gray-50 dark:bg-gray-700/50"
              >
                <div className="text-indigo-600 dark:text-indigo-400">{skill.icon}</div>
                <span className="text-gray-700 dark:text-gray-300 font-medium">{skill.name}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <div className="mt-8 text-center text-gray-500 dark:text-gray-500 text-sm">
          Université Quisqueya (UNIQ) · Port-au-Prince, Haïti — Formation en développement full stack
        </div>
      </div>
    </section>
  );
};

export default Skills;
