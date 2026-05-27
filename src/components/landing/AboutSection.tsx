import React from 'react';
import { motion } from 'framer-motion';

export const AboutSection = ({ config }: any) => {
  const photo = "https://i.postimg.cc/RZd97z36/IMG-20260415-WA0026.jpg";

  const features = [
    { num: "01", label: "Wi-Fi High Speed" },
    { num: "02", label: "Café da Manhã" },
    { num: "03", label: "Localização Central" },
    { num: "04", label: "Atendimento VIP" },
  ];

  return (
    <>
      <section id="sobre" className="relative py-20 md:py-32 overflow-hidden">
        
        {/* 🌿 Fundo Fora a Fora com Parallax 🌿 */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-fixed z-0" 
          style={{ backgroundImage: `url(${photo})` }} 
        />
        <div className="absolute inset-0 bg-black/85 z-0" /> {/* Sombra forte para destacar textos */}

        <div className="max-w-6xl mx-auto px-6 relative z-10">
          <div className="flex flex-col lg:flex-row gap-14 lg:gap-20 items-center">

            {/* 🌿 Foto Esquerda (Flip Card 3D) 🌿 */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="lg:w-[45%] relative order-2 lg:order-1 w-full"
              style={{ perspective: "1000px" }}
            >
              {/* Flip container */}
              <div 
                className="w-full h-[400px] md:h-[520px] group relative transition-transform duration-[800ms] hover:[transform:rotateY(180deg)]"
                style={{ transformStyle: "preserve-3d" }}
              >
                
                {/* Front (Imagem) */}
                <div 
                  className="absolute inset-0 rounded-2xl overflow-hidden shadow-2xl border border-white/10"
                  style={{ backfaceVisibility: "hidden" }}
                >
                  <img
                    src={photo}
                    alt="WS Hotel Ambiente"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                </div>

                {/* Back (Mensagem Convite e Botão) */}
                <div 
                  className="absolute inset-0 bg-stone-900 rounded-2xl p-8 md:p-12 flex flex-col justify-center items-center text-center shadow-2xl border border-white/10"
                  style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
                >
                  <div className="w-12 h-px bg-[#286B43] mb-6" />
                  <h3 className="text-3xl font-serif text-white mb-4">Descubra o WS</h3>
                  <p className="text-gray-400 font-light mb-8 text-sm md:text-base leading-relaxed">
                    Sinta a essência do conforto e da exclusividade em cada detalhe. O refúgio perfeito para transformar sua viagem em uma experiência inesquecível.
                  </p>
                  <button 
                    onClick={() => window.open('https://wa.me/5566996026736?text=Quero%20saber%20mais%20sobre%20as%20reservas!', '_blank')}
                    className="bg-[#286B43] text-white px-8 py-4 rounded-sm uppercase font-bold tracking-widest text-xs hover:bg-[#1A4B2E] transition-all duration-300 shadow-xl hover:-translate-y-1 hover:shadow-[0_15px_30px_rgba(40,107,67,0.5)]"
                  >
                    Fazer Reserva
                  </button>
                </div>
                
              </div>
            </motion.div>

            {/* 🌿 Texto Direita 🌿 */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="lg:w-[55%] flex flex-col order-1 lg:order-2"
            >
              <h2
                className="text-5xl md:text-7xl font-serif leading-tight mb-8 text-white drop-shadow-md"
              >
                {config?.aboutTitle || "Bem-vindo!"}
              </h2>

              <p
                className="text-xl md:text-2xl leading-relaxed mb-8 font-light drop-shadow-md"
                style={{ color: "#286B43", lineHeight: "1.85", fontWeight: 500 }}
              >
                {config?.aboutText ||
                  "O WS Hotel nasceu com um propósito simples e verdadeiro: oferecer acolhimento de qualidade e sofisticação em cada detalhe."}
              </p>

              <p className="text-lg md:text-xl leading-relaxed font-light mb-12 text-gray-300 drop-shadow-sm" style={{ lineHeight: "1.8" }}>
                Com três opções pensadas para perfis diferentes — o{" "}
                <strong className="text-white font-medium">WS Central</strong> para quem viaja a trabalho, o{" "}
                <strong className="text-white font-medium">WS Charme</strong> para quem busca exclusividade e o{" "}
                <strong className="text-white font-medium">Flat Master</strong> para quem deseja uma experiência premium no terraço —
                cada detalhe é cuidado para transformar sua estadia em momentos memoráveis.
              </p>

              <div>
                <button
                  className="border border-[#286B43] text-[#286B43] hover:bg-[#286B43] hover:text-white transition-all duration-300 px-10 py-4 text-sm uppercase tracking-widest font-bold shadow-lg hover:shadow-[0_15px_30px_rgba(196,30,38,0.4)] hover:-translate-y-2 inline-block backdrop-blur-sm bg-black/20"
                  onClick={() => document.getElementById("acomodacoes")?.scrollIntoView({ behavior: "smooth" })}
                >
                  Conheça Mais
                </button>
              </div>
            </motion.div>
            
          </div>
        </div>
      </section>

      {/* 🌿 Faixa inferior de destaques 🌿 */}
      <div className="bg-nature py-6 relative z-10">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center divide-x divide-white/20">
            {features.map((f) => (
              <div key={f.num} className="flex flex-col items-center gap-1 py-2">
                <span className="text-[12px] md:text-xs uppercase font-bold tracking-[0.1em] text-white">
                  {f.label}
                </span>
                <span className="text-white/70 text-xs font-light">Incluso na diária</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};
