import React, { useEffect, useState, useMemo } from 'react';
import { Menu, X, User, Code, Mail, FileText, Lightbulb } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';

// Definición de enlaces de navegación para el menú. Se eliminó el enlace a "Home".
const navLinks = [
  { href: '#about', icon: User, key: 'about' },
  { href: '#skills', icon: Code, key: 'skills' },
  { href: '#services', icon: Lightbulb, key: 'services' },
  { href: '#projects', icon: FileText, key: 'projects' },
  { href: '#contact', icon: Mail, key: 'contact' },
];

/**
 * Componente Header para el sitio web, con navegación,
 * manejo de scroll, y menú responsive con animaciones.
 * @param {object} props - Propiedades del componente.
 * @param {boolean} props.isMenuOpen - Estado para saber si el menú móvil está abierto.
 * @param {function} props.toggleMenu - Función para alternar el estado del menú móvil.
 */
const Header = React.memo(({ isMenuOpen, toggleMenu }) => {
  // Hook para la traducción del sitio.
  const { i18n, t } = useTranslation();
  // Estado para la sección actualmente visible. Inicia en 'about'.
  const [activeSection, setActiveSection] = useState('#about');
  // Estado para detectar si se ha hecho scroll.
  const [hasScrolled, setHasScrolled] = useState(false);

  // Función para cambiar el idioma.
  const changeLanguage = (lang) => i18n.changeLanguage(lang);

  // Usa useMemo para optimizar y evitar re-renders innecesarios de los enlaces de navegación.
  const renderedNavLinks = useMemo(() => navLinks.map(({ href, icon: Icon, key }) => (
    <a
      key={key}
      href={href}
      onClick={(e) => handleScroll(e, href)}
      className={`
        px-3 py-2 rounded-md text-lg font-medium flex items-center space-x-2 transition-colors duration-300
        whitespace-nowrap
        ${activeSection === href ? 'text-cyan-400' : 'text-gray-300 hover:text-white'}
      `}
    >
      <Icon size={20} aria-hidden="true" />
      <span>{t(key)}</span>
    </a>
  )), [activeSection, t]);

  // Hook para observar qué sección del sitio está visible con IntersectionObserver.
  useEffect(() => {
    const sections = document.querySelectorAll('section[id]');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(`#${entry.target.id}`);
          }
        });
      },
      // Margen negativo para activar la sección cuando esté en el centro de la pantalla.
      { rootMargin: '-50% 0px -50% 0px' }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  // Hook para detectar si el usuario ha hecho scroll para cambiar el estilo del header.
  useEffect(() => {
    const handleScrollEvent = () => {
      setHasScrolled(window.scrollY > 0);
    };
    window.addEventListener('scroll', handleScrollEvent);
    return () => window.removeEventListener('scroll', handleScrollEvent);
  }, []);

  // Manejador de clic para hacer scroll suavemente a una sección.
  const handleScroll = (e, href) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
    // Cierra el menú móvil si está abierto.
    if (isMenuOpen) toggleMenu();
  };

  // Variantes de animación para el menú móvil con framer-motion.
  const mobileMenuVariants = {
    hidden: { y: '-100%', opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: 'spring',
        stiffness: 100,
        damping: 20
      }
    },
    exit: {
      y: '-100%',
      opacity: 0,
      transition: {
        ease: 'easeInOut'
      }
    },
  };

  return (
    <motion.header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300
        ${hasScrolled
          ? 'bg-gradient-to-r from-slate-950 via-slate-900 to-cyan-950 bg-opacity-90 backdrop-blur-md shadow-lg'
          : 'bg-transparent'}
        rounded-b-xl md:rounded-none`}
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4 }}
      role="navigation"
      aria-label="Main Navigation"
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex justify-between items-center">
        {/* Logo y nombre del portfolio. */}
        <div className="flex-shrink-0">
          <a
            href="#about"
            onClick={(e) => handleScroll(e, '#about')}
            className="flex items-center space-x-2"
          >
            <img
              src="/CristianMarcus-Portada.ico"
              alt="Logo de Mi Portfolio"
              className="h-10 w-10 rounded-full"
            />
            {/* El tamaño del texto se hace responsivo con 'md:text-xl' */}
            <span className="text-white text-lg md:text-xl font-bold transition-colors duration-300">
              Mi Portfolio
            </span>
          </a>
        </div>

        {/* Botón para el menú móvil. Solo visible en pantallas pequeñas. */}
        <div className="md:hidden">
          <button
            onClick={toggleMenu}
            className="text-gray-300 hover:text-white focus:outline-none focus:ring-2 focus:ring-cyan-500 rounded-md p-2 transition-colors duration-200"
            aria-label="Toggle navigation"
          >
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/*
          Navegación de escritorio y botones de idioma. Ocultos en pantallas pequeñas.
          He cambiado "space-x" por "gap" y "flex-wrap" para un diseño más flexible.
        */}
        <div className="hidden md:flex flex-wrap items-center gap-4">
          {renderedNavLinks}
          <div className="flex flex-wrap gap-4 ml-auto md:ml-4">
            <button
              onClick={() => changeLanguage('es')}
              className="bg-slate-700 hover:bg-slate-600 text-white px-3 py-1 rounded-md text-sm font-medium transition-colors duration-200"
            >
              ES
            </button>
            <button
              onClick={() => changeLanguage('en')}
              className="bg-slate-700 hover:bg-slate-600 text-white px-3 py-1 rounded-md text-sm font-medium transition-colors duration-200"
            >
              EN
            </button>
          </div>
        </div>
      </nav>

      {/* Menú móvil. Solo visible cuando se ha activado. */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            className="md:hidden fixed top-[56px] left-0 right-0 z-50 bg-slate-900 bg-opacity-95 backdrop-blur-md shadow-lg p-4"
            variants={mobileMenuVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            {navLinks.map(({ href, icon: Icon, key }) => (
              <a
                key={key}
                href={href}
                onClick={(e) => handleScroll(e, href)}
                className={`
                  block text-gray-300 hover:bg-slate-800 hover:text-cyan-400 px-3 py-3 rounded-md text-base font-medium
                  transition-colors duration-200 flex items-center space-x-3
                  ${activeSection === href ? 'text-cyan-400' : ''}
                `}
              >
                <Icon size={20} aria-hidden="true" />
                <span>{t(key)}</span>
              </a>
            ))}
            <div className="flex justify-center space-x-4 mt-6 pt-4 border-t border-slate-700">
              <button
                onClick={() => { changeLanguage('es'); toggleMenu(); }}
                className="bg-slate-700 hover:bg-slate-600 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200"
              >
                ES
              </button>
              <button
                onClick={() => { changeLanguage('en'); toggleMenu(); }}
                className="bg-slate-700 hover:bg-slate-600 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200"
              >
                EN
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
});

export default Header;
