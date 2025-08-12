import React from 'react';
import { Code } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';

const skillsData = [
  {
    id: 'react',
    icon: (
      <img
        src="/React-icon.svg" // Se ha actualizado para usar el ícono SVG local
        alt="React"
        className="!w-8 !h-8 mx-auto mb-3"
        onError={(e) => {
          e.target.onerror = null;
          e.target.src = "https://placehold.co/32x32/61DAFB/000000?text=R";
        }}
      />
    ),
    titleKey: 'skillReact',
    descKey: 'skillReactDesc',
  },
  {
    id: 'javascript',
    icon: (
      <img
        src="https://upload.wikimedia.org/wikipedia/commons/6/6a/JavaScript-logo.png"
        alt="JavaScript"
        className="!w-8 !h-8 mx-auto mb-3"
        onError={(e) => {
          e.target.onerror = null;
          e.target.src = "https://placehold.co/32x32/ADADAD/FFFFFF?text=JS";
        }}
      />
    ),
    titleKey: 'skillJS',
    descKey: 'skillJSDesc',
  },
  {
    id: 'tailwind',
    icon: (
      <img
        src="https://upload.wikimedia.org/wikipedia/commons/thumb/d/d5/Tailwind_CSS_Logo.svg/512px-Tailwind_CSS_Logo.svg.png"
        alt="Tailwind CSS"
        className="!w-8 !h-8 mx-auto mb-3"
        onError={(e) => {
          e.target.onerror = null;
          e.target.src = "https://placehold.co/32x32/ADADAD/FFFFFF?text=TW";
        }}
      />
    ),
    titleKey: 'skillTailwind',
    descKey: 'skillTailwindDesc',
  },
  {
    id: 'html',
    icon: (
      <img
        src="https://upload.wikimedia.org/wikipedia/commons/thumb/3/38/HTML5_Badge.svg/512px-HTML5_Badge.svg.png"
        alt="HTML5"
        className="!w-8 !h-8 mx-auto mb-3"
        onError={(e) => {
          e.target.onerror = null;
          e.target.src = "https://placehold.co/32x32/ADADAD/FFFFFF?text=HTML";
        }}
      />
    ),
    titleKey: 'skillHTML',
    descKey: 'skillHTMLDesc',
  },
  {
    id: 'css',
    icon: (
      <img
        src="https://upload.wikimedia.org/wikipedia/commons/thumb/6/62/CSS3_logo.svg/512px-CSS3_logo.svg.png"
        alt="CSS3"
        className="!w-8 !h-8 mx-auto mb-3"
        onError={(e) => {
          e.target.onerror = null;
          e.target.src = "https://placehold.co/32x32/ADADAD/FFFFFF?text=CSS";
        }}
      />
    ),
    titleKey: 'skillCSS',
    descKey: 'skillCSSDesc',
  },
  {
    id: 'node',
    icon: (
      <img
        src="https://upload.wikimedia.org/wikipedia/commons/d/d9/Node.js_logo.svg"
        alt="Node.js"
        className="!w-10 !h-10 mx-auto mb-3"
        onError={(e) => {
          e.target.onerror = null;
          e.target.src = "https://placehold.co/32x32/ADADAD/FFFFFF?text=Node";
        }}
      />
    ),
    titleKey: 'skillNode',
    descKey: 'skillNodeDesc',
  },
  {
    id: 'firebase',
    icon: (
      <img
        src="https://firebase.google.com/downloads/brand-guidelines/SVG/logo-vertical.svg"
        alt="Firebase"
        className="!w-8 !h-8 mx-auto mb-3"
        onError={(e) => {
          e.target.onerror = null;
          e.target.src = "https://placehold.co/32x32/ADADAD/FFFFFF?text=FB";
        }}
      />
    ),
    titleKey: 'skillFirebase',
    descKey: 'skillFirebaseDesc',
  },
  {
    id: 'python',
    icon: (
      <img
        src="https://upload.wikimedia.org/wikipedia/commons/c/c3/Python-logo-notext.svg"
        alt="Python"
        className="!w-8 !h-8 mx-auto mb-3"
        onError={(e) => {
          e.target.onerror = null;
          e.target.src = "https://placehold.co/32x32/ADADAD/FFFFFF?text=Py";
        }}
      />
    ),
    titleKey: 'skillPython',
    descKey: 'skillPythonDesc',
  },
  {
    id: 'django',
    icon: (
      <img
        src="/django.png"
        alt="Django"
        className="!w-8 !h-8 mx-auto mb-3"
        onError={(e) => {
          e.target.onerror = null;
          e.target.src = "https://placehold.co/32x32/ADADAD/FFFFFF?text=Dj";
        }}
      />
    ),
    titleKey: 'skillDjango',
    descKey: 'skillDjangoDesc',
  },
  {
    id: 'git',
    icon: (
      <img
        src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg"
        alt="Git"
        className="!w-8 !h-8 mx-auto mb-3"
        onError={(e) => {
          e.target.onerror = null;
          e.target.src = "https://placehold.co/32x32/ADADAD/FFFFFF?text=Git";
        }}
      />
    ),
    titleKey: 'skillGit',
    descKey: 'skillGitDesc',
  },
  {
    id: 'postman',
    icon: (
      <img
        src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postman/postman-original.svg"
        alt="Postman"
        className="!w-8 !h-8 mx-auto mb-3"
        onError={(e) => {
          e.target.onerror = null;
          e.target.src = "https://placehold.co/32x32/ADADAD/FFFFFF?text=PM";
        }}
      />
    ),
    titleKey: 'skillPostman',
    descKey: 'skillPostmanDesc',
  },
  {
    id: 'mongodb',
    icon: (
      <img
        src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg"
        alt="MongoDB"
        className="!w-10 !h-10 mx-auto mb-3"
        onError={(e) => {
          e.target.onerror = null;
          e.target.src = "https://placehold.co/32x32/10AA50/FFFFFF?text=DB";
        }}
      />
    ),
    titleKey: 'skillMongoDB',
    descKey: 'skillMongoDBDesc',
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.5, ease: 'easeOut' },
  }),
};

const Skills = React.memo(() => {
  const { t } = useTranslation();

  return (
    // La sección principal ya no necesita padding horizontal,
    // ya que el 'main-container' se encarga de ello.
    <section id="skills" className="py-20 bg-gray-950 text-gray-200">
      {/*
        El 'main-container' ahora envuelve todo el contenido,
        asegurando que el padding y el ancho máximo sean consistentes.
      */}
      <div className="main-container mx-auto text-center">
        <h2 className="text-4xl font-bold text-purple-400 mb-8">{t('skillsTitle')}</h2>
        <p className="text-lg leading-relaxed mb-12">{t('skillsSubtitle')}</p>

        {/* El diseño de la rejilla es perfecto y no necesita cambios. */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
          {skillsData.map((skill, i) => (
            <motion.div
              key={skill.id}
              className="relative bg-gray-800 bg-opacity-30 backdrop-blur-md border border-gray-700 p-6 rounded-lg shadow-md hover:shadow-xl transform hover:scale-105 transition-all duration-500 overflow-hidden group cursor-pointer"
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={cardVariants}
            >
              {/* Fondo degradado animado en hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-purple-600 via-pink-500 to-blue-500 opacity-0 group-hover:opacity-20 transition-opacity duration-500 pointer-events-none rounded-lg"></div>

              <div className="relative z-10">
                <div
                  className="mx-auto mb-3 inline-block transform transition-transform duration-500 group-hover:rotate-12"
                  aria-hidden="true"
                >
                  {skill.icon}
                </div>
                <h3 className="text-xl font-semibold mb-2">{t(skill.titleKey)}</h3>
                <p className="text-sm text-gray-400">{t(skill.descKey)}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
});

export default Skills;
