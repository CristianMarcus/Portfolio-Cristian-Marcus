import React from 'react';
import { motion } from 'framer-motion';
import { Monitor, Figma, Lightbulb } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const Services = () => {
  const { t } = useTranslation(); // Inicializa la función de traducción

  // Variantes de animación para el efecto de entrada
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2, // Aplica animación escalonada a los hijos
      },
    },
  };

  const itemVariants = {
    hidden: { y: 40, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.6, ease: 'easeOut' } },
  };

  const services = [
    {
      title: t('serviceFullStackTitle'),
      description: t('serviceFullStackDesc'),
      icon: <Monitor size={48} className="text-pink-400 mb-4 transition-colors duration-300" />,
    },
    {
      title: t('serviceUIDesignTitle'),
      description: t('serviceUIDesignDesc'),
      icon: <Figma size={48} className="text-purple-400 mb-4 transition-colors duration-300" />,
    },
    {
      title: t('serviceConsultingTitle'),
      description: t('serviceConsultingDesc'),
      icon: <Lightbulb size={48} className="text-blue-400 mb-4 transition-colors duration-300" />,
    },
  ];

  return (
    <section id="services" className="py-20 bg-gray-900 text-gray-200">
      {/* El 'main-container' ahora envuelve todo el contenido,
        asegurando un padding y ancho máximo consistente con el resto del sitio.
      */}
      <div className="main-container mx-auto text-center">
        <motion.h2
          className="text-4xl font-bold text-purple-400 mb-8"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          {t('servicesTitle')}
        </motion.h2>
        <motion.p
          className="text-lg leading-relaxed mb-12 text-gray-400"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          {t('servicesSubtitle')}
        </motion.p>
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              className="relative bg-gray-800 p-8 rounded-lg transform transition-all duration-300
                shadow-2xl shadow-black/70 hover:scale-105 hover:shadow-pink-500/30
                border border-gray-700 hover:border-pink-500"
              variants={itemVariants}
            >
              {service.icon}
              <h3 className="text-xl font-semibold text-white mb-3">{service.title}</h3>
              <p className="text-gray-400 text-center">{service.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
