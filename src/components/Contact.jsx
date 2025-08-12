import React, { useState } from "react";
import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt, FaSpinner, FaCheckCircle, FaTimesCircle } from "react-icons/fa";
import { motion } from "framer-motion";
import { useTranslation } from 'react-i18next';

const Contact = React.memo(() => {
  const { t } = useTranslation();

  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState(null);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setIsSubmitting(true);
    setSubmitMessage(null);

    const formData = new FormData(e.target);

    try {
      const response = await fetch("https://formspree.io/f/meozabpv", {
        method: "POST",
        body: formData,
        headers: {
          'Accept': 'application/json'
        }
      });

      if (response.ok) {
        setSubmitMessage({ type: 'success', text: t('contactSuccessMessage') });
        setForm({ name: "", email: "", message: "" });
      } else {
        const result = await response.json();
        if (Object.hasOwnProperty.call(result, 'errors')) {
          setSubmitMessage({ type: 'error', text: result.errors.map(error => error.message).join(', ') });
        } else {
          setSubmitMessage({ type: 'error', text: t('contactErrorMessageGeneric') });
        }
      }
    } catch (error) {
      setSubmitMessage({ type: 'error', text: t('contactErrorMessageNetwork') });
    } finally {
      setIsSubmitting(false);
      setTimeout(() => {
        setSubmitMessage(null);
      }, 5000);
    }
  };

  return (
    <section id="contact" className="py-20 bg-slate-950 text-white">
      {/* El 'main-container' ahora envuelve todo el contenido de la sección,
        asegurando un padding y ancho máximo consistente con el resto del sitio.
      */}
      <div className="main-container mx-auto text-center">
        <motion.h2
          className="text-4xl font-bold text-center mb-12 text-teal-400"
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {t('contactTitle')}
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-10">
          {/* Formulario */}
          <motion.form
            onSubmit={handleSubmit}
            className="bg-slate-900 p-8 rounded-2xl shadow-lg border border-slate-800"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="mb-6">
              <label className="block mb-2 font-semibold text-gray-300">{t('contactNameLabel')}</label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border border-slate-700 rounded-lg bg-slate-800 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                disabled={isSubmitting}
              />
            </div>

            <div className="mb-6">
              <label className="block mb-2 font-semibold text-gray-300">{t('contactEmailLabel')}</label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border border-slate-700 rounded-lg bg-slate-800 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                disabled={isSubmitting}
              />
            </div>

            <div className="mb-6">
              <label className="block mb-2 font-semibold text-gray-300">{t('contactMessageLabel')}</label>
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                rows="5"
                required
                className="w-full px-4 py-3 border border-slate-700 rounded-lg bg-slate-800 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                disabled={isSubmitting}
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full bg-cyan-600 hover:bg-cyan-700 text-white font-semibold py-3 rounded-lg transition duration-300 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <FaSpinner className="animate-spin" /> {t('contactSending')}
                </>
              ) : (
                t('contactSendMessage')
              )}
            </button>

            {submitMessage && (
              <p className={`mt-4 text-center font-medium flex items-center justify-center gap-2 ${
                submitMessage.type === 'success' ? 'text-green-400' : 'text-red-400'
              }`}>
                {submitMessage.type === 'success' ? <FaCheckCircle /> : <FaTimesCircle />}
                {submitMessage.text}
              </p>
            )}
          </motion.form>

          {/* Información de contacto */}
          <motion.div
            className="flex flex-col justify-center bg-slate-900 p-8 rounded-2xl shadow-lg border border-slate-800"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="mb-6 flex items-center space-x-4">
              <FaEnvelope className="text-cyan-400 text-2xl" />
              <span className="text-lg text-gray-300">{t('contactEmailAddress')}</span>
            </div>
            
            {/* Teléfono 1 */}
            <div className="mb-6 flex items-center space-x-4">
              <FaPhoneAlt className="text-cyan-400 text-2xl" />
              <a href="tel:+5491126884940" className="text-lg text-gray-300 hover:text-cyan-400 transition-colors">+54 9 11 2688-4940(Mensajes WhatsApp)</a>
            </div>
            {/* Teléfono 2 */}
            <div className="mb-6 flex items-center space-x-4">
              <FaPhoneAlt className="text-cyan-400 text-2xl" />
              <a href="tel:+5491138305837"  className="text-lg text-gray-300 hover:text-cyan-400 transition-colors">+54 9 11 3830-5837</a>
            </div>

            <div className="mb-6 flex items-center space-x-4">
              <FaMapMarkerAlt className="text-cyan-400 text-2xl" />
              <span className="text-lg text-gray-300">{t('contactLocation')}</span>
            </div>

            <p className="mt-4 text-gray-400">
              {t('contactCallToAction')}
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
});

export default Contact;
