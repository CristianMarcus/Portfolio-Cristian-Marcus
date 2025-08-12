import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Code, Github, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';

// Los datos de los proyectos se han movido fuera del componente
// para una mejor organización y legibilidad.
const projects = [
  {
    titleKey: 'project1Title',
    descriptionKey: 'project1Description',
    demo: 'https://capricciodepizza.onrender.com/',
    github: 'https://github.com/CristianMarcus/CapriccioDePizza.git',
    images: [
      '/capriccio-django.webp',
      '/capriccio-render-adminLogin.png',
      '/capricciorender-agregar.png',
    ],
    technologies: ['Python', 'Django', 'Django Templates', 'Render Deployment'],
  },
  {
    titleKey: 'project2Title',
    descriptionKey: 'project2Description',
    demo: 'https://capiccio-de-pizza.web.app/',
    github: 'https://github.com/CristianMarcus/CapriccioDePizzaReact.git',
    images: [
      '/capricciodepizza-react.webp',
      '/capri-react-panelAdmin.png',
      '/capri-react-modoOscuro.png',
    ],
    technologies: ['React.js', 'Firebase (Firestore, Auth, Hosting)', 'Tailwind CSS', 'SPA', 'WhatsApp API', 'UX/UI Design'],
  },
  {
    titleKey: 'project3Title',
    descriptionKey: 'project3Description',
    demo: 'https://la-abu-matie-app.web.app/',
    github: 'https://github.com/CristianMarcus/LaAbuMatieReact.git',
    images: [
      '/LaAbuMatieMini.webp',
      '/modooscuro-abumatie.png',
      '/abumatie-metricasyreportes.png',
    ],
    technologies: ['React.js', 'Firebase (Firestore, Auth, Hosting)', 'Tailwind CSS', 'SPA', 'WhatsApp API', 'Panel de Administracion', 'Ordenes en tiempo Real', 'Reseñas de Usuarios', 'Modo Oscuro', 'Métricas'],
  },
];

// Envuelve el componente con React.memo para evitar renderizados innecesarios
const Projects = React.memo(() => {
  const { t } = useTranslation();

  // Estado para el modal de imágenes
  const [showImageModal, setShowImageModal] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null); // Almacena el objeto de proyecto completo
  const [imageIndex, setImageIndex] = useState(0); // Índice de la imagen actual en el modal

  // Funciones para manejar el modal
  const openImageModal = (project, index) => {
    setSelectedImage(project);
    setImageIndex(index);
    setShowImageModal(true);
  };

  const closeImageModal = () => {
    setSelectedImage(null);
    setImageIndex(0);
    setShowImageModal(false);
  };

  // Funciones para navegar en el carrusel del modal
  const handleNextImage = () => {
    if (selectedImage) {
      setImageIndex((prevIndex) => (prevIndex + 1) % selectedImage.images.length);
    }
  };

  const handlePrevImage = () => {
    if (selectedImage) {
      setImageIndex((prevIndex) => (prevIndex - 1 + selectedImage.images.length) % selectedImage.images.length);
    }
  };

  return (
    // La sección principal define la base de la sección.
    <section id="projects" className="py-20 bg-gray-950 text-gray-200">
      {/*
        El 'main-container' ahora envuelve todo el contenido,
        asegurando que el padding y el ancho máximo sean consistentes.
      */}
      <div className="main-container mx-auto text-center">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{ hidden: { opacity: 0 }, visible: { opacity: 1, transition: { duration: 1 } } }}
        >
          <h2 className="text-4xl font-bold text-purple-400 mb-4">{t('projectsTitle')}</h2>
          {/* Aquí se ha agregado la nueva descripción */}
          <p className="text-lg leading-relaxed mb-12">{t('projectsSubtitle')}</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {projects.map((project, idx) => (
              <motion.div
                key={idx}
                className="relative bg-gray-800 rounded-lg shadow-xl transform hover:scale-105 transition-all duration-300"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
              >
                {/* Resplandor naranja fijo */}
                <div className="absolute inset-[-4px] rounded-lg bg-gradient-to-r from-orange-500 to-amber-500 blur-xl opacity-70 pointer-events-none"></div>

                {/* Contenido del proyecto con z-index para estar por encima del resplandor */}
                <div className="relative z-10 bg-gray-800 rounded-lg overflow-hidden">
                  {/* Carrusel de imágenes */}
                  <div className="relative">
                    <img
                      src={project.images[0]} // Muestra la primera imagen como predeterminada
                      alt={`${t(project.titleKey)} - Preview`}
                      className="w-full h-auto max-h-56 object-cover cursor-pointer"
                      onClick={() => openImageModal(project, 0)}
                      onError={(e) => { e.target.onerror = null; e.target.src = "https://placehold.co/256x160/ADADAD/FFFFFF?text=Imagen+No+Cargada"; }}
                    />
                    <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity duration-300">
                      <button onClick={() => openImageModal(project, 0)} className="text-white text-lg font-bold px-4 py-2 rounded-full bg-purple-500 hover:bg-purple-600 transition-colors">
                        {t('viewGallery')}
                      </button>
                    </div>
                  </div>
                  
                  <div className="p-6 text-left">
                    <h3 className="text-2xl font-semibold text-white mb-3">{t(project.titleKey)}</h3>
                    <p className="text-gray-400 mb-4">{t(project.descriptionKey)}</p>
                    
                    {/* Tecnologías */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.technologies.map((tech, techIdx) => (
                        <span key={techIdx} className="bg-gray-700 text-gray-300 px-3 py-1 rounded-full text-sm">
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex space-x-4">
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-purple-400 hover:text-purple-300 font-medium flex items-center space-x-1"
                      >
                        {t('viewDemo')} <Code size={18} />
                      </a>
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-400 hover:text-white font-medium flex items-center space-x-1"
                      >
                        GitHub <Github size={18} />
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Modal para ampliar imágenes */}
      <AnimatePresence>
        {showImageModal && selectedImage && (
          <motion.div
            className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-[100] p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={closeImageModal}
          >
            <div className="relative max-w-5xl max-h-[90vh]" onClick={(e) => e.stopPropagation()}>
              <button
                onClick={closeImageModal}
                className="absolute top-4 right-4 text-white p-2 rounded-full bg-gray-800 hover:bg-gray-700 z-10"
                aria-label={t('closeImage')}
              >
                <X size={24} />
              </button>
              
              <img
                src={selectedImage.images[imageIndex]}
                alt={`${t(selectedImage.titleKey)} - Imagen ampliada`}
                className="max-w-full max-h-[85vh] object-contain mx-auto rounded-lg"
              />
              
              {/* Botones de navegación del carrusel en el modal */}
              <button
                onClick={handlePrevImage}
                className="absolute left-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-gray-800 hover:bg-gray-700 text-white z-10"
                aria-label={t('previousImage')}
              >
                <ChevronLeft size={24} />
              </button>
              <button
                onClick={handleNextImage}
                className="absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-gray-800 hover:bg-gray-700 text-white z-10"
                aria-label={t('nextImage')}
              >
                <ChevronRight size={24} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
});

export default Projects;
