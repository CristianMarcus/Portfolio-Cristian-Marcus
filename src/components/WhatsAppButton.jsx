import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

const WhatsAppButton = React.memo(() => {
  const { t } = useTranslation();
  const [bottomSpacing, setBottomSpacing] = useState(32); // Espaciado inicial (8 = 2rem = bottom-8)

  const whatsappNumber = '5491138305837'; // Tu número real
  const whatsappMessage = encodeURIComponent(t('whatsappInitialMessage'));
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

  useEffect(() => {
    const handleScroll = () => {
      const footer = document.querySelector('footer');
      if (!footer) return;

      const footerTop = footer.getBoundingClientRect().top;
      const windowHeight = window.innerHeight;

      // Si el footer está visible, subimos el botón para que no se superponga
      if (footerTop < windowHeight) {
        const overlap = windowHeight - footerTop + 20; // +20 px de margen
        setBottomSpacing(overlap);
      } else {
        setBottomSpacing(32); // Valor por defecto (bottom-8)
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <a
      href={whatsappLink}
      target="_blank"
      rel="noopener noreferrer"
      style={{ bottom: `${bottomSpacing}px` }}
      className="
        fixed right-6
        bg-green-500
        w-[60px] h-[60px]
        rounded-full
        shadow-lg
        hover:bg-green-600
        transition-all duration-300
        transform hover:scale-110
        z-40 flex items-center justify-center
        pulse-animation
      "
      aria-label={t('whatsappButtonAriaLabel')}
    >
      {/* Icono oficial de WhatsApp */}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 32 32"
        fill="currentColor"
        className="w-8 h-8 text-white"
      >
        <path d="M16 2.7c-7.3 0-13.3 5.9-13.3 13.3 0 2.3.6 4.5 1.7 6.5L2 30l7.7-2.4c1.9 1 4.1 1.6 6.3 1.6 7.3 0 13.3-5.9 13.3-13.3S23.3 2.7 16 2.7zm0 24.4c-2 0-4-.5-5.8-1.5l-.4-.2-4.6 1.4 1.4-4.5-.3-.4c-1-1.8-1.5-3.9-1.5-5.9 0-6.4 5.2-11.6 11.6-11.6S27.6 10 27.6 16.4 22.4 27.1 16 27.1zm6.1-8c-.3-.2-1.8-.9-2-1s-.5-.2-.7.2-.8 1-1 1.2-.4.3-.7.1-1.4-.5-2.7-1.7c-1-1-1.7-2.1-1.9-2.4s0-.5.2-.7c.2-.2.4-.5.6-.8.2-.3.3-.5.5-.8.2-.3.1-.6 0-.8-.1-.2-.7-1.7-1-2.3s-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.3s-1.1 1.1-1.1 2.6 1.1 3 1.2 3.2c.1.2 2.1 3.3 5.1 4.7 2.4 1.2 3.2 1.3 3.8 1.1.6-.2 1.8-.8 2-1.5.2-.7.2-1.3.2-1.5s-.3-.3-.6-.5z"/>
      </svg>
    </a>
  );
});

export default WhatsAppButton;
