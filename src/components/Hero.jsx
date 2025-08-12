import React from 'react';
import { useTranslation } from 'react-i18next';

// Envuelve el componente con React.memo para optimización de rendimiento
const Hero = React.memo(() => {
  // Inicializar useTranslation para la internacionalización
  const { t } = useTranslation();

  return (
    // La sección principal ocupa toda la altura de la pantalla, con un degradado de fondo
    // y se asegura de que el contenido esté centrado vertical y horizontalmente.
    <section 
      id="hero" 
      className="min-h-screen flex items-center justify-center text-center bg-gradient-to-br from-gray-900 to-black"
    >
      {/* Contenedor central que limita el ancho del contenido y lo centra.
        Añadimos la clase 'main-container' para usar el padding responsivo
        definido en el archivo CSS global, garantizando consistencia.
        La clase 'mx-auto' centra el contenido.
      */}
      <div className="main-container mx-auto">
        {/* Título principal con tamaños de fuente responsivos para diferentes pantallas */}
        {/* El `leading-tight` asegura que el texto no se superponga */}
        <h1 className="text-4xl xs:text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold leading-tight text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500 animate-fade-in-down">
          {t('heroTitle')}
        </h1>
        {/* Subtítulo con tamaño de fuente responsivo */}
        <p className="mt-4 text-lg sm:text-xl md:text-2xl text-gray-300 animate-fade-in-up delay-200">
          {t('heroSubtitle')}
        </p>
        {/* Contenedor de botones con espaciado responsivo.
          'flex-col sm:flex-row' cambia la dirección de los botones de columna a fila en pantallas pequeñas.
          'gap-4' gestiona el espacio de manera uniforme entre los botones,
          reemplazando 'space-y' y 'space-x' para una mayor simplicidad y robustez.
        */}
        <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4 animate-fade-in-up delay-400">
          <a href="#projects" className="w-full sm:w-auto bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-6 rounded-full shadow-lg transform hover:scale-105 transition-all duration-300">
            {t('viewProjects')}
          </a>
          <a href="#contact" className="w-full sm:w-auto bg-gray-700 hover:bg-gray-600 text-white font-bold py-3 px-6 rounded-full shadow-lg transform hover:scale-105 transition-all duration-300">
            {t('contactMe')}
          </a>
        </div>
      </div>
    </section>
  );
});

export default Hero;
