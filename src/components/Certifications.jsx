import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { X } from 'lucide-react';

// Definimos las animaciones con Framer Motion para las tarjetas
const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.1, // Retraso escalonado para un efecto de carga más dinámico
      duration: 0.6,
      ease: 'easeOut',
    },
  }),
};

const Certifications = () => {
  const { t } = useTranslation();
  const [selected, setSelected] = useState(null);
  // selected = { files: [], currentIndex: 0, isPDF: false }

  // Lista de certificaciones con subtítulos opcionales
  const certifications = [
    {
      title: 'Programación Inicial',
      subtitle: 'Inicial Java',
      institution: 'Codo a Codo 4.0',
      year: '2023',
      files: ['/certifications/programacion-inicial.jpeg'],
    },
    {
      title: 'Habilidades Blandas',
      subtitle: 'Agile y Scrum',
      institution: 'Codo a Codo 4.0',
      year: '2023',
      files: ['/certifications/agilejpg.jpg'],
    },
    {
      title: 'Development Full Stack Python',
      subtitle: 'Desarrollo web con Python',
      institution: 'Codo a Codo 4.0',
      year: '2024',
      files: ['/certifications/python.jpg'],
      thumbnail: '/certifications/python.jpg', // Miniatura personalizada
    },
    {
      title: 'Framework Django Avanzado',
      subtitle: 'Backend avanzado con Django',
      institution: 'Codo a Codo 4.0',
      year: '2024',
      files: ['/certifications/django.jpg'],
    },
    {
      title: 'Development React',
      subtitle: 'Desarrollo web con ReactJs',
      institution: 'TalentoTech',
      year: '2025',
      files: ['/certifications/ReactJs.jpg'],
      thumbnail: '/certifications/ReactJs.jpg', // Miniatura personalizada
    },
    {
      title: 'Escuela Secundaria',
      subtitle: 'Bachillerato completo',
      institution: 'CENS 452',
      year: '2022',
      files: [
        '/certifications/secundario-frente.jpeg',
        '/certifications/secundario-dorso.jpeg',
      ],
    },
  ];

  const isPDF = (file) => file && file.toLowerCase().endsWith('.pdf');

  // Función para manejar el cierre del modal con la tecla 'Escape'
  const handleKeyDown = useCallback((e) => {
    if (e.key === 'Escape') {
      setSelected(null);
    }
  }, []);

  useEffect(() => {
    if (selected) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selected, handleKeyDown]);

  // Manejar el clic en el fondo oscuro para cerrar el modal
  const handleBackdropClick = (e) => {
    if (e.target.classList.contains('backdrop')) {
      setSelected(null);
    }
  };

  const pdfThumbnail = (
    <div className="flex items-center justify-center w-full h-48 bg-gray-800 select-none">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="w-20 h-20 text-red-500"
        fill="currentColor"
        viewBox="0 0 24 24"
        stroke="none"
      >
        <path d="M6 2a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6H6zM13 3.5L18.5 9H13V3.5zM8.75 14.25h-.5v-1.5h.5a.75.75 0 0 1 0 1.5zm1.5 1.5H7v-5h3.25c.97 0 1.75.78 1.75 1.75 0 .41-.17.79-.44 1.06.34.28.56.72.56 1.19 0 1.1-.9 2-2 2zM7.75 11.5v2h1.5a.25.25 0 0 0 0-.5h-1v-1h1a.25.25 0 0 0 0-.5h-1.5zm4.5 3h-.5v-5h1.5a.25.25 0 0 1 0 .5h-1v1h1a.25.25 0 0 1 0 .5h-1v2z" />
      </svg>
    </div>
  );

  return (
    <>
      {/* Estilos CSS personalizados para el efecto de resplandor pulsante */}
      <style>{`
        @keyframes pulse-glow {
          0% {
            box-shadow: 0 0 0px 0px #40e0d0;
          }
          50% {
            box-shadow: 0 0 15px 5px #40e0d0;
          }
          100% {
            box-shadow: 0 0 0px 0px #40e0d0;
          }
        }

        .cert-card:hover {
          animation: pulse-glow 1.5s infinite;
        }

        .cert-card-content {
          position: relative;
          z-index: 10;
          border-radius: 0.5rem;
          background-color: #1f2937; /* Asegura el fondo de la tarjeta */
        }
      `}</style>
      <section id="certifications" className="py-20 px-8 bg-gray-900 text-gray-200">
        <motion.div
          className="max-w-6xl mx-auto text-center"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          // Omitimos variants aquí ya que se aplicará en cada tarjeta individualmente
        >
          <h2 className="text-4xl font-bold text-purple-400 mb-6">
            {t('certificationsTitle')}
          </h2>
          <p className="text-lg mb-12">{t('certificationsSubtitle')}</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {certifications.map((cert, index) => {
              const firstFile = cert.files[0];
              return (
                <motion.div
                  key={index}
                  className="rounded-lg overflow-hidden transform hover:scale-105 transition-all duration-300 cursor-pointer cert-card"
                  variants={cardVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  custom={index} // Pasamos el índice para el retraso escalonado
                  onClick={() =>
                    setSelected({
                      files: cert.files,
                      currentIndex: 0,
                      isPDF: isPDF(firstFile),
                    })
                  }
                  aria-label={`Abrir certificado ${cert.title}`}
                  role="button"
                  tabIndex={0}
                  onKeyPress={(e) => {
                    if (e.key === 'Enter')
                      setSelected({
                        files: cert.files,
                        currentIndex: 0,
                        isPDF: isPDF(firstFile),
                      });
                  }}
                >
                  <div className="cert-card-content h-full flex flex-col">
                    {/* Miniatura */}
                    {isPDF(firstFile) ? (
                      cert.thumbnail ? (
                        <img
                          src={cert.thumbnail}
                          alt={cert.title}
                          className="w-full h-48 object-cover"
                          loading="lazy"
                        />
                      ) : (
                        pdfThumbnail
                      )
                    ) : (
                      <img
                        src={firstFile}
                        alt={cert.title}
                        className="w-full h-48 object-cover"
                        loading="lazy"
                      />
                    )}
                    <div className="p-4 flex-grow">
                      <h3 className="text-xl font-semibold text-white">{cert.title}</h3>
                      {cert.subtitle && (
                        <p className="text-purple-300 italic text-sm">{cert.subtitle}</p>
                      )}
                      <p className="text-gray-400">
                        {cert.institution} - {cert.year}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Modal */}
        <AnimatePresence>
          {selected && (
            <motion.div
              className="fixed inset-0 backdrop bg-black bg-opacity-80 flex items-center justify-center z-50 p-4"
              onClick={handleBackdropClick}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4, ease: 'easeInOut' }} // Transición más suave
            >
              <motion.div
                className="relative max-w-4xl max-h-[90vh] w-full bg-gray-900 rounded-lg shadow-lg overflow-hidden"
                initial={{ scale: 0.8, opacity: 0 }} // Animación de entrada más sutil
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
              >
                <button
                  onClick={() => setSelected(null)}
                  className="absolute top-3 right-3 bg-gray-700 hover:bg-gray-600 text-white rounded-full p-2 transition z-20"
                  aria-label={t('modalClose')}
                >
                  <X size={24} />
                </button>

                {/* Botones para imágenes múltiples */}
                {selected.files.length > 1 && !isPDF(selected.files[0]) && (
                  <>
                    <button
                      className="absolute left-3 top-1/2 transform -translate-y-1/2 bg-gray-700 hover:bg-gray-600 text-white rounded-full p-2 transition z-20"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelected((prev) => ({
                          ...prev,
                          currentIndex:
                            (prev.currentIndex - 1 + prev.files.length) %
                            prev.files.length,
                        }));
                      }}
                      aria-label={t('previous')}
                    >
                      <ChevronLeft size={24} />
                    </button>
                    <button
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 bg-gray-700 hover:bg-gray-600 text-white rounded-full p-2 transition z-20"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelected((prev) => ({
                          ...prev,
                          currentIndex:
                            (prev.currentIndex + 1) % prev.files.length,
                        }));
                      }}
                      aria-label={t('next')}
                    >
                      <ChevronRight size={24} />
                    </button>
                    <div className="absolute bottom-4 left-0 right-0 flex justify-center z-20">
                      <p className="text-sm font-semibold bg-gray-800 bg-opacity-70 text-white py-1 px-3 rounded-full">
                        {selected.currentIndex + 1} / {selected.files.length}
                      </p>
                    </div>
                  </>
                )}

                {/* Mostrar PDF o imagen con transición */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={selected.currentIndex} // La clave única hace que Framer Motion detecte el cambio y aplique la animación
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                  >
                    {isPDF(selected.files[selected.currentIndex]) ? (
                      <iframe
                        src={selected.files[selected.currentIndex]}
                        title="Certificado PDF"
                        className="w-full h-[85vh] rounded-b-lg"
                        frameBorder="0"
                      />
                    ) : (
                      <img
                        src={selected.files[selected.currentIndex]}
                        alt="Certificado"
                        className="w-full max-h-[85vh] object-contain rounded-b-lg"
                        loading="lazy"
                      />
                    )}
                  </motion.div>
                </AnimatePresence>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>
    </>
  );
};

export default Certifications;
