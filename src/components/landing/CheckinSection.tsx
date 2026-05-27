import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, MapPin } from 'lucide-react';
import { useSiteContent } from "@/context/SiteContentContext";

export const CheckinSection = () => {
  const { content } = useSiteContent();
  
  // Busca a foto direto do cérebro (siteContent.ts)
  const bgImage = content.checkinBg || "https://i.postimg.cc/qRcyxLKR/IMG-20260413-WA0022.jpg";
  
  // Link corrigido com a mensagem de RESERVA que você pediu
  const whatsappReserva = "https://wa.me/5566996026736?text=Olá!%20Gostaria%20de%20saber%20mais%20sobre%20as%20reservas%20do%20WS%20Hotel.";

  return (
    <section id="checkin" className="relative py-24 overflow-hidden min-h-[650px] flex items-center">
      
      {/* 🖼️ IMAGEM DE FUNDO DO CÉREBRO */}
      <div className="absolute inset-0 z-0">
        <motion.img 
          initial={{ scale: 1.1 }}
          whileInView={{ scale: 1 }}
          transition={{ duration: 12, ease: "easeOut" }}
          src={bgImage} 
          className="w-full h-full object-cover"
          alt="WS Hotel Experience"
        />
        <div className="absolute inset-0 bg-stone-950/80 backdrop-blur-[1px]" />
        <div className="absolute inset-0 bg-gradient-to-b from-stone-950/50 via-transparent to-stone-950" />
      </div>

      <div className="container mx-auto px-6 relative z-10 text-center">
        <div className="max-w-4xl mx-auto">
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <span className="text-[#286B43] uppercase tracking-[0.5em] text-[10px] mb-4 block font-medium">
              Sua Chegada
            </span>
            <h2 className="text-4xl md:text-6xl font-serif italic text-white mb-6">
              Informações de Check-in
            </h2>
            <div className="w-24 h-px bg-[#286B43] mx-auto" />
          </motion.div>

          {/* CARDS DE INFORMAÇÃO COM EFEITO DE VIDRO */}
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            
            <div className="bg-white/5 backdrop-blur-md border border-white/10 p-8 rounded-[2.5rem]">
              <div className="text-[#286B43] mb-6 flex justify-center"><Clock size={24}/></div>
              <h4 className="text-white font-serif italic text-xl mb-4">Horários</h4>
              <p className="text-stone-400 text-sm">Check-in: 14h<br/>Check-out: 12h</p>
            </div>

            {/* CARD RESERVA COM WHATSAPP CORRIGIDO */}
            <a 
              href={whatsappReserva}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white/5 backdrop-blur-md border border-white/10 p-8 rounded-[2.5rem] hover:bg-white/10 transition-all group block"
            >
              <div className="text-[#286B43] mb-6 flex justify-center group-hover:scale-110 transition-transform">
                <Calendar size={24}/>
              </div>
              <h4 className="text-white font-serif italic text-xl mb-4">Reservas</h4>
              <p className="text-stone-400 text-sm">Confirmação via<br/>WhatsApp</p>
            </a>

             <div
              onClick={() => document.getElementById('localizacao')?.scrollIntoView({ behavior: 'smooth' })}
              className="cursor-pointer hover:scale-105 transition-transform duration-300 bg-white/5 backdrop-blur-md border border-white/10 p-8 rounded-[2.5rem]"
            >
              <div  className="text-[#286B43] mb-6 flex justify-center"><MapPin size={24}/></div>
              <h4 className="text-white font-serif italic text-xl mb-4">Localização</h4>
              <p className="text-stone-400 text-sm">No coração de<br/>Ribeirãozinho - MT</p>
            </div>
          </div>

          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
          >
            <button 
              onClick={() => {
                const el = document.getElementById('reserva') || document.getElementById('reservas');
                if(el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className="px-12 py-5 bg-[#634933] text-white rounded-full text-[10px] uppercase tracking-[0.2em] hover:bg-[#85664a] transition-all shadow-2xl"
            >
              Fazer Check-in Online
            </button>
          </motion.div>

        </div>
      </div>
    </section>
  );
};