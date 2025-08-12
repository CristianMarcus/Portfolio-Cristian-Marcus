import React from 'react';
import { useTranslation } from 'react-i18next';

// Envuelve el componente con React.memo para optimización de rendimiento
const About = React.memo(() => {
  const { t } = useTranslation(); // Inicializar useTranslation

  return (
    // La sección principal define la base de la sección.
    <section id="about" className="py-20 bg-gray-900 text-gray-200">
      {/* El 'main-container' alinea todo y le da el padding responsivo.
        Se le han añadido clases para flexbox:
        - 'flex flex-col' para que en móviles el contenido se apile verticalmente.
        - 'md:flex-row' para que en pantallas medianas y superiores se ponga horizontalmente.
        - 'items-center' para alinear verticalmente el texto y la imagen.
        - 'gap-8 md:gap-16' para un espacio consistente entre los elementos,
          evitando la necesidad de márgenes manuales.
      */}
      <div className="main-container flex flex-col md:flex-row items-center gap-8 md:gap-16">
        {/* Contenedor para el texto que ocupa la mitad del ancho en escritorio. */}
        <div className="md:w-1/2 text-center md:text-left">
          <h2 className="text-4xl font-bold text-purple-400 mb-8 md:mb-4">{t('aboutTitle')}</h2>
          <p className="text-lg leading-relaxed mb-6">
            {t('aboutParagraph1')}
          </p>
          <p className="text-lg leading-relaxed">
            {t('aboutParagraph2')}
          </p>
        </div>
        
        {/* Contenedor para la imagen, que también ocupa la mitad del ancho en escritorio. */}
        <div className="md:w-1/2 flex justify-center">
          <img
            src="/CristianMarcus-Portada.jpg"
            alt={t('aboutImageAlt')}
            className="rounded-full w-48 h-48 sm:w-56 sm:h-56 object-cover shadow-2xl shadow-white/50 transition-shadow duration-300 border-4 border-purple-500"
          />
        </div>
      </div>
    </section>
  );
});

export default About;
