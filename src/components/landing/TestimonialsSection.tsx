import { useEffect } from 'react';
import { motion } from 'framer-motion';

export function TestimonialsSection() {
  
  useEffect(() => {
    // Carregando o script do SociableKIT de forma segura para o React
    const script = document.createElement('script');
    script.src = "https://widgets.sociablekit.com/google-reviews/widget.js";
    script.async = true;
    script.defer = true;
    document.body.appendChild(script);

    // Limpeza ao sair da página (opcional, mas bom para performance)
    return () => {
      const existingScript = document.querySelector('script[src*="sociablekit"]');
      if (existingScript) {
        document.body.removeChild(existingScript);
      }
    };
  }, []);

  return (
    <section id="reviews" className="py-24 relative z-10 overflow-hidden" style={{ background: "#2A1F14" }}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Título da Seção - Padrão de Luxo WS Hotel */}
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-sm font-bold tracking-widest text-gold uppercase mb-2"
          >
            A Experiência WS
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-5xl font-luxury text-white mb-4"
          >
            O que dizem nossos hóspedes
          </motion.h3>
          <div className="w-24 h-1 bg-gold mx-auto opacity-50"></div>
        </div>

        {/* CONTAINER DO WIDGET SOCIABLEKIT */}
        <div className="w-full bg-stone-800/30 p-2 md:p-6 rounded-3xl border border-white/5 shadow-2xl min-h-[450px]">
          
          {/* Aqui nasce a mágica do seu novo widget */}
          <div 
            className="sk-ww-google-reviews" 
            data-embed-id="25679759"
          ></div>

        </div>

      </div>
    </section>
  );
}