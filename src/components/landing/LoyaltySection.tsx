import React from 'react';
import { motion } from 'framer-motion';

export const LoyaltySection = () => {
  const bgImage = "https://i.postimg.cc/hGpd5jjP/IMG-20260413-WA0024.jpg";
  const cardImage = "https://i.postimg.cc/Xq16JXW8/IMG-20260418-WA0081.jpg";
  const whatsappLink = "https://wa.me/5566996026736?text=Olá! Gostaria de saber mais sobre como participar do Clube Fidelidade WS.";

  return (
    <section id="fidelidade" className="relative py-24 overflow-hidden min-h-[650px] flex items-center">
      <div className="absolute inset-0 z-0">
        <motion.img initial={{ scale: 1.1 }} whileInView={{ scale: 1 }} transition={{ duration: 15 }} src={bgImage} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-stone-950/85 backdrop-blur-[2px]" />
        <div className="absolute inset-0 bg-gradient-to-r from-stone-950 via-stone-950/50 to-transparent" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }}>
            <span className="text-stone-400 uppercase tracking-[0.4em] text-[10px] mb-4 block">Vantagens Exclusivas</span>
            <h2 className="text-4xl md:text-6xl font-serif italic text-white mb-8">Clube Fidelidade WS</h2>
            <p className="text-stone-300 font-light leading-relaxed mb-10 text-lg">
              Cada estadia te aproxima de uma experiência ainda melhor. Criamos um programa pensado para quem valoriza o acolhimento.
            </p>

            <div className="space-y-6">
              <div className="flex items-center gap-6 text-white">
                <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center font-serif italic">5</div>
                <p className="text-stone-300 text-sm">50% de desconto na próxima diária</p>
              </div>
              <div className="flex items-center gap-6 text-white">
                <div className="w-10 h-10 rounded-full bg-[#634933] flex items-center justify-center font-serif italic">10</div>
                <p className="text-stone-300 text-sm">100% de desconto (diária gratuita!)</p>
              </div>
            </div>

            {/* BOTÃO LIGADO AO WHATSAPP */}
            <a 
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-12 inline-block px-10 py-4 bg-[#634933] text-white rounded-full text-[10px] uppercase tracking-widest hover:bg-[#85664a] transition-all shadow-xl"
            >
              Quero Participar
            </a>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }} className="flex justify-center">
            <div className="relative group">
              <div className="absolute -inset-10 bg-[#634933]/20 blur-[100px] rounded-full opacity-60" />
              <img src={cardImage} className="relative z-10 w-full max-w-md shadow-2xl rounded-2xl border border-white/5" alt="Cartão Fidelidade" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};