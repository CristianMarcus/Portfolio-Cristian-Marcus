import React from 'react';
import { Linkedin, Github, Mail } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const Footer = React.memo(() => {
  const { t } = useTranslation();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 border-t border-gray-700 py-8 text-gray-400 relative z-10">
      {/* El 'main-container' ahora envuelve el contenido del footer. */}
      <div className="main-container mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
        {/* Texto de derechos */}
        <p className="text-sm sm:text-base">
          &copy; {currentYear} <span className="font-semibold text-gray-200">Cristian A. Marcus</span> {t('footerRightsReserved')}
        </p>

        {/* Íconos sociales */}
        <div className="flex space-x-6">
          <a
            href="https://www.linkedin.com/in/cristian-marcus2025/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="group text-gray-400 hover:text-blue-400 transition-colors duration-300"
          >
            <Linkedin size={24} className="transform group-hover:scale-125 transition-transform duration-300" />
          </a>
          <a
            href="https://github.com/CristianMarcus"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="group text-gray-400 hover:text-white transition-colors duration-300"
          >
            <Github size={24} className="transform group-hover:scale-125 transition-transform duration-300" />
          </a>
          <a
            href="mailto:cristianmarcus34@gmail.com"
            aria-label="Email"
            className="group text-gray-400 hover:text-red-400 transition-colors duration-300"
          >
            <Mail size={24} className="transform group-hover:scale-125 transition-transform duration-300" />
          </a>
        </div>
      </div>

      {/* Línea decorativa */}
      <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 opacity-40"></div>
    </footer>
  );
});

export default Footer;
