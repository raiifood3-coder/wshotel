import React from 'react';
import { Star, Navigation } from 'lucide-react';
import { motion } from 'framer-motion';

export const LocationSection = () => {
  const panoramicImage = "https://i.postimg.cc/Ghz73gck/Ribeiraozinho-por-cima-panoramio.jpg";
  
  // 📍 ENDEREÇO EXATO ATUALIZADO (Número 607 conforme solicitado)
  const address = "Rua Couto Magalhães, 607, Ribeirãozinho - MT, 78613-000";
  
  // Link para o Iframe (Mapa) focado no endereço exato
  const mapEmbedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(address)}&t=&z=17&ie=UTF8&iwloc=&output=embed`;

  // ⭐️ LINK DIRETO PARA AVALIAÇÃO (Google Maps)
  const reviewUrl = "https://www.google.com/travel/search?q=avalia%C3%A7%C3%B5es%20sobre%20hotel%20ws%20ribeir%C3%A3ozinho&ap=ugEHcmV2aWV3cw";

  // Link de Como Chegar (Direções no GPS)
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(address)}`;

  return (
    <section id="localizacao" className="relative py-24 overflow-hidden min-h-[850px] flex items-center">
      
      {/* 🖼️ FUNDO PANORÂMICO COM OVERLAY CINEMATOGRÁFICO */}
      <div className="absolute inset-0 z-0">
        <motion.img 
          initial={{ scale: 1.1 }}
          whileInView={{ scale: 1 }}
          transition={{ duration: 20, ease: "easeOut" }}
          src={panoramicImage} 
          className="w-full h-full object-cover"
          alt="Ribeirãozinho Vista Aérea"
        />
        <div className="absolute inset-0 bg-stone-950/90 backdrop-blur-[1px]" />
        <div className="absolute inset-0 bg-gradient-to-b from-stone-950 via-transparent to-stone-950" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        
        {/* Título Centralizado */}
        <div className="flex flex-col items-center text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-serif italic text-white mb-6 uppercase tracking-tighter"
          >
            LOCALIZAÇÃO
          </motion.h2>
          <div className="w-32 h-px bg-[#286B43] mb-8" />
          <p className="text-stone-300 font-light max-w-2xl text-lg leading-relaxed">
            Situado na <span className="text-white font-medium">{address}</span>. 
            O WS Hotel aguarda sua visita com todo o conforto que você merece.
          </p>
        </div>

        <div className="flex flex-col items-center">
          
          {/* 🗺️ MAPA COM FILTRO LUXO */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="relative w-full max-w-6xl mx-auto"
          >
            <div className="relative aspect-video rounded-[3rem] overflow-hidden shadow-[0_30px_70px_rgba(0,0,0,0.7)] border border-white/10 bg-stone-900">
              <iframe 
                src={mapEmbedUrl}
                width="100%" 
                height="100%" 
                style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) brightness(95%) contrast(90%)' }} 
                allowFullScreen 
                loading="lazy"
                title="Mapa WS Hotel"
              />
            </div>

            {/* 🔘 BOTÕES DE AÇÃO */}
            <div className="flex flex-col sm:flex-row justify-center gap-6 mt-12">
              <a 
                href={directionsUrl} 
                target="_blank" 
                rel="noreferrer"
                className="px-10 py-5 bg-white text-black rounded-full text-[10px] uppercase tracking-[0.2em] font-bold hover:bg-[#286B43] hover:text-white transition-all flex items-center justify-center gap-3 shadow-2xl"
              >
                <Navigation size={16} /> Como Chegar
              </a>

              <a 
                href={reviewUrl} 
                target="_blank" 
                rel="noreferrer"
                className="px-10 py-5 border border-white/20 text-white rounded-full text-[10px] uppercase tracking-[0.2em] hover:bg-white/10 transition-all flex items-center justify-center gap-3 backdrop-blur-md"
              >
                <Star size={16} className="fill-[#286B43] text-[#286B43]"/> Avaliar no Google
              </a>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};