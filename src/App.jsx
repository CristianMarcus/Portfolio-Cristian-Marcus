import React, { useState, useEffect, Suspense, lazy } from 'react';
import { Helmet, HelmetProvider } from 'react-helmet-async';
import { motion } from 'framer-motion';
import Loading from './components/Loading';
import './i18n';



// Lazy load de los componentes principales
const Header = lazy(() => import('./components/Header'));
const Hero = lazy(() => import('./components/hero'));
const About = lazy(() => import('./components/About'));
const Skills = lazy(() => import('./components/Skills'));
const Services = lazy(() => import('./components/Services'));
const Certifications = lazy(() => import('./components/Certifications'));
const Projects = lazy(() => import('./components/Projects'));
const Contact = lazy(() => import('./components/Contact'));
const Footer = lazy(() => import('./components/Footer'));
const WhatsAppButton = lazy(() => import('./components/WhatsAppButton'));

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  const toggleMenu = () => setIsMenuOpen((prev) => !prev);

  // Cerrar el menú si la ventana es redimensionada a desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) setIsMenuOpen(false);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Simula un tiempo mínimo para mostrar el loader
  useEffect(() => {
    const MIN_LOADING_TIME = 2000; // 2 segundos
    const timer = setTimeout(() => setLoading(false), MIN_LOADING_TIME);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    // Mostramos el loader con partículas y cometas
    return <Loading text="Cargando tu experiencia" />;
  }

  return (
    <HelmetProvider>
      <div className="min-h-screen bg-gray-950 text-gray-100 font-inter antialiased">
        <Helmet>
          <html lang="es" />
          <title>Portfolio de Cristian Marcus</title>
          <meta
            name="description"
            content="Portfolio profesional de Cristian Marcus - Desarrollador Full Stack y Diseñador UX/UI"
          />
          <meta
            name="keywords"
            content="React, Django, Full Stack, UX, UI, Portfolio, Web Developer"
          />
          <meta name="author" content="Cristian Alejandro Marcus" />
          <meta property="og:title" content="Portfolio de Cristian Marcus" />
          <meta
            property="og:description"
            content="Descubre mis proyectos como Desarrollador Full Stack y Diseñador UX/UI."
          />
          <meta property="og:image" content="/preview.png" />
          <meta property="og:url" content="https://tu-portafolio.com" />
          <meta property="og:type" content="website" />
          <link rel="icon" type="image/png" href="/favicon.png" />
          <meta name="theme-color" content="#111827" />
        </Helmet>

        {/* Suspense con fallback elegante */}
        <Suspense fallback={<Loading text="Cargando tu experiencia" />}>
          <Header isMenuOpen={isMenuOpen} toggleMenu={toggleMenu} />

          <motion.main
            className="pt-20"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            <Hero />
            <About />
            <Skills />
            <Services />
            <Certifications />
            <Projects />
            <Contact />
          </motion.main>

          <Footer />
          <WhatsAppButton aria-label="Botón para contactar por WhatsApp" />
        </Suspense>
      </div>
    </HelmetProvider>
  );
}

export default App;
