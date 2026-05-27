import React, { useRef, useState, useEffect } from "react";
import { useSiteContent } from "@/context/SiteContentContext";
import { openReservation } from "@/utils/openReservation";
import { motion, AnimatePresence } from "framer-motion";
import { Wifi, Coffee, Car, Wind, ArrowRight, Star, CheckCircle } from "lucide-react";

const AccommodationPoster = ({ 
  title, 
  subtitle, 
  description, 
  mainImage, 
  gallery, 
  amenities, 
  viewers,
  staticImg1,
  staticImg2
}: any) => {
  const [currentIdx, setCurrentIdx] = useState(0);

  useEffect(() => {
    if (!gallery || gallery.length <= 1) return;
    const id = setInterval(() => {
      setCurrentIdx((prev) => (prev + 1) % gallery.length);
    }, 6000);
    return () => clearInterval(id);
  }, [gallery]);

  return (
    <div className="mb-24 w-full bg-white relative">
      
      {/* 🌿 1. HERO DA ACOMODAÇÃO (Pôster Gigante) 🌿 */}
      <div className="relative w-full h-[70vh] md:h-[85vh] overflow-hidden">
        <img 
          src={mainImage?.url || mainImage} 
          alt={title} 
          className="absolute inset-0 w-full h-full object-cover"
        />
        {/* Gradiente escuro para dar contraste ao texto */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/20" />

        {/* Título e Textos Sobrepostos */}
        <div className="absolute inset-0 flex flex-col justify-end px-6 md:px-16 pb-16 md:pb-24 max-w-7xl mx-auto z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-[#286B43] font-serif italic text-2xl md:text-4xl mb-2">{subtitle}</p>
            <h3 className="text-white font-serif text-5xl md:text-7xl lg:text-[100px] leading-none mb-4 tracking-tight uppercase">
              {title}
            </h3>
            <p className="text-gray-300 max-w-2xl text-base md:text-xl font-light leading-relaxed">
              {description}
            </p>
          </motion.div>
        </div>
      </div>

      {/* 🌿 2. BARRA DE AMENIDADES (Estilo quadro negro luxuoso) 🌿 */}
      <div className="bg-[#111111] text-white py-10 md:py-14 border-y border-[#333]">
        <div className="max-w-7xl mx-auto px-6 md:px-16 grid grid-cols-2 md:grid-cols-4 gap-y-8 gap-x-4">
          {amenities.map((item: any, idx: number) => (
            <div key={idx} className="flex items-center gap-4">
              <div className="text-[#286B43]">
                {item.icon}
              </div>
              <span className="font-semibold text-xs md:text-sm tracking-widest uppercase text-gray-300">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* 🌿 3. GALERIA CARROSSEL (Responsivo e Automático a cada 6s) 🌿 */}
      <div className="bg-[#0A0A0A] py-8 md:py-16">
        <div className="max-w-6xl mx-auto px-4 md:px-16">
          <div className="relative aspect-[4/3] md:aspect-[21/9] w-full overflow-hidden border border-[#333] group rounded-md shadow-2xl">
            <AnimatePresence mode="wait">
              <motion.img 
                key={currentIdx}
                src={gallery[currentIdx]?.url || gallery[currentIdx]} 
                alt={`${title} interior ${currentIdx+1}`} 
                className="absolute inset-0 w-full h-full object-cover"
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.8, ease: "easeInOut" }}
              />
            </AnimatePresence>

            {/* Overlay gradiente inferior para os botões */}
            <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/80 to-transparent pointer-events-none" />

            {/* Dots */}
            <div className="absolute bottom-6 left-0 right-0 flex justify-center gap-3 z-10">
              {gallery.map((_: any, i: number) => (
                <button
                  key={i}
                  className={`h-2 transition-all duration-300 rounded-full shadow-[0_0_5px_rgba(0,0,0,0.5)] ${i === currentIdx ? "bg-[#286B43] w-8" : "bg-white/60 w-2 hover:bg-white"}`}
                  onClick={() => setCurrentIdx(i)}
                  aria-label={`Ver foto ${i + 1}`}
                />
              ))}
            </div>
          </div>

          {/* FOTOS ESTÁTICAS (Abaixo do carrossel) */}
          {(staticImg1 || staticImg2) && (
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8">
              {staticImg1 && (
                <div className="w-full aspect-[4/3] rounded-sm overflow-hidden border border-[#333]">
                  <img src={staticImg1} alt={`${title} Detalhe 1`} className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
                </div>
              )}
              {staticImg2 && (
                <div className="w-full aspect-[4/3] rounded-sm overflow-hidden border border-[#333]">
                  <img src={staticImg2} alt={`${title} Detalhe 2`} className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* 🌿 4. CARD DE CALL TO ACTION (CTA) 🌿 */}
      <div className="bg-[#111111] pb-24 pt-8">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <div className="flex items-center justify-center gap-4 mb-8">
            <span className="w-16 h-px bg-[#286B43]" />
            <h4 className="text-[#286B43] uppercase tracking-[0.3em] text-sm md:text-base font-bold">
              SUA EXPERIÊNCIA AGUARDA
            </h4>
            <span className="w-16 h-px bg-[#286B43]" />
          </div>
          
          <p className="text-gray-400 text-base md:text-xl font-light max-w-3xl mx-auto mb-10 leading-relaxed">
            Perfeito para famílias, casais ou viajantes a negócios. Reserve agora e desfrute do melhor da cidade nesta acomodação excepcional.
          </p>

          <button 
            onClick={openReservation}
            className="w-full md:w-auto bg-[#286B43] text-white px-12 py-5 rounded uppercase font-bold tracking-widest text-base hover:bg-[#1A4B2E] transition-all duration-300 shadow-xl hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(40,107,67,0.5)] flex items-center justify-center gap-3 mx-auto"
          >
            <CheckCircle className="w-6 h-6" />
            Reservar {title} Hoje!
          </button>
        </div>
      </div>

    </div>
  );
};

export const AccommodationsSection = () => {
  const { content: config } = useSiteContent();

  const centralImages = config?.centralImages?.length > 0 ? config.centralImages : [
    "https://i.postimg.cc/fR3R89hV/IMG-20260413-WA0007.jpg",
    "https://i.postimg.cc/fR3R89hV/IMG-20260413-WA0007.jpg",
    "https://i.postimg.cc/fR3R89hV/IMG-20260413-WA0007.jpg"
  ];
  const charmeImages = config?.charmeImages?.length > 0 ? config.charmeImages : [
    "https://i.postimg.cc/DwWwxXK0/IMG-20260413-WA0030.jpg",
    "https://i.postimg.cc/DwWwxXK0/IMG-20260413-WA0030.jpg",
    "https://i.postimg.cc/DwWwxXK0/IMG-20260413-WA0030.jpg"
  ];
  const flatImages = config?.flatImages?.length > 0 ? config.flatImages : [
    "https://i.postimg.cc/6pD0B4Mh/2025-12-19-1.webp",
    "https://i.postimg.cc/6pD0B4Mh/2025-12-19-1.webp",
    "https://i.postimg.cc/6pD0B4Mh/2025-12-19-1.webp"
  ];

  return (
    <section id="acomodacoes" className="w-full bg-[#0A0A0A] overflow-hidden">
      
      {/* WS Central */}
      <AccommodationPoster 
        title="WS Central"
        subtitle="O Essencial Bem Feito"
        description={config?.centralDescription || "Praticidade e conforto para quem precisa de agilidade no coração da cidade. A conveniência de estar no centro encontra o acolhimento de alto padrão."}
        mainImage={centralImages[0]}
        gallery={[centralImages[1] || centralImages[0], centralImages[2] || centralImages[0], centralImages[0]]}
        viewers={42}
        staticImg1={config?.centralStatic1Url}
        staticImg2={config?.centralStatic2Url}
        amenities={[
          { icon: <Wifi className="w-6 h-6" />, label: "Wi-Fi High Speed" },
          { icon: <Coffee className="w-6 h-6" />, label: "Café Incluso" },
          { icon: <Car className="w-6 h-6" />, label: "Estacionamento" },
          { icon: <Wind className="w-6 h-6" />, label: "Ar-Condicionado" }
        ]}
      />

      {/* WS Charme */}
      <AccommodationPoster 
        title="WS Charme"
        subtitle="Onde o Tempo Para"
        description={config?.charmeDescription || "Uma experiência boutique exclusiva para quem busca o luxo do silêncio e sofisticação. Um convite para desacelerar e reencontrar a paz interior."}
        mainImage={charmeImages[0]}
        gallery={[charmeImages[1] || charmeImages[0], charmeImages[2] || charmeImages[0], charmeImages[0]]}
        viewers={18}
        staticImg1={config?.charmeStatic1Url}
        staticImg2={config?.charmeStatic2Url}
        amenities={[
          { icon: <Wifi className="w-6 h-6" />, label: "Wi-Fi Premium" },
          { icon: <Coffee className="w-6 h-6" />, label: "Café no Quarto" },
          { icon: <Car className="w-6 h-6" />, label: "Vaga Exclusiva" },
          { icon: <Wind className="w-6 h-6" />, label: "Climatização" }
        ]}
      />

      {/* Flat Master */}
      <AccommodationPoster 
        title="Flat Master"
        subtitle="Exclusividade no Terraço"
        description="O ápice do conforto com estrutura completa e a melhor vista do hotel. Onde a exclusividade encontra o horizonte num espaço versátil, amplo e privativo."
        mainImage={flatImages[0]}
        gallery={[flatImages[1] || flatImages[0], flatImages[2] || flatImages[0], flatImages[0]]}
        viewers={7}
        staticImg1={config?.flatStatic1Url}
        staticImg2={config?.flatStatic2Url}
        amenities={[
          { icon: <CheckCircle className="w-6 h-6" />, label: "2 Suítes" },
          { icon: <Coffee className="w-6 h-6" />, label: "Gourmet" },
          { icon: <Wind className="w-6 h-6" />, label: "Terraço Privativo" },
          { icon: <Wifi className="w-6 h-6" />, label: "Lavanderia" }
        ]}
      />

    </section>
  );
};