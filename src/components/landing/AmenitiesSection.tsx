import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

const RED = "#286B43";

/* Ícones SVG minimalistas — todos monocromáticos */
const IconCoffee = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={RED} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17 8h1a4 4 0 0 1 0 8h-1" />
    <path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z" />
    <line x1="6" y1="2" x2="6" y2="4" />
    <line x1="10" y1="2" x2="10" y2="4" />
    <line x1="14" y1="2" x2="14" y2="4" />
  </svg>
);

const IconBread = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={RED} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 11l19-9-9 19-2-8-8-2z" />
  </svg>
);

const IconFruit = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={RED} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 2a10 10 0 1 0 10 10" />
    <path d="M12 2c0 5.5-4 10-4 10" />
    <path d="M12 2c0 5.5 4 10 4 10" />
    <path d="M2 12h20" />
    <path d="M12 2v2" />
  </svg>
);

const IconCake = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={RED} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 21v-8a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8" />
    <path d="M4 16s.5-1 2-1 2.5 2 4 2 2.5-2 4-2 2.5 2 4 2 2-1 2-1" />
    <path d="M2 21h20" />
    <path d="M7 8v2" />
    <path d="M12 8v2" />
    <path d="M17 8v2" />
    <path d="M7 4h.01" />
    <path d="M12 4h.01" />
    <path d="M17 4h.01" />
  </svg>
);

const DEFAULT_CAROUSEL = [
  "https://i.postimg.cc/m2zrCPnH/IMG-20260413-WA0021.jpg",
  "https://i.postimg.cc/fR3R89hV/IMG-20260413-WA0007.jpg",
  "https://i.postimg.cc/BZ1TjY42/2025-12-19.webp",
];

const INTERVAL = 4500;

function BreakfastCarousel({ images, style, className }: { images: string[], style?: React.CSSProperties, className?: string }) {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const slides = images.length > 0 ? images : DEFAULT_CAROUSEL;

  const next = useCallback(() => setCurrent((c) => (c + 1) % slides.length), [slides.length]);
  const prev = () => setCurrent((c) => (c - 1 + slides.length) % slides.length);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(next, INTERVAL);
    return () => clearInterval(id);
  }, [next, paused]);

  return (
    <div
      className={`relative w-full overflow-hidden select-none ${className || ''}`}
      style={style}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <AnimatePresence mode="sync">
        <motion.img
          key={current}
          src={slides[current]}
          alt={`Café da manhã - foto ${current + 1}`}
          className="absolute inset-0 w-full h-full object-cover"
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.97 }}
          transition={{ duration: 0.9, ease: "easeInOut" }}
        />
      </AnimatePresence>

      <div className="absolute inset-0 bg-nature/5 mix-blend-overlay pointer-events-none" />

      <button
        onClick={prev}
        aria-label="Foto anterior"
        className="absolute left-3 top-1/2 -translate-y-1/2 z-10 w-9 h-9 flex items-center justify-center rounded-full transition-all bg-white/80 hover:bg-white backdrop-blur-sm shadow-sm"
      >
        <ChevronLeft size={18} className="text-gray-700" />
      </button>

      <button
        onClick={next}
        aria-label="Próxima foto"
        className="absolute right-3 top-1/2 -translate-y-1/2 z-10 w-9 h-9 flex items-center justify-center rounded-full transition-all bg-white/80 hover:bg-white backdrop-blur-sm shadow-sm"
      >
        <ChevronRight size={18} className="text-gray-700" />
      </button>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => { setCurrent(i); setPaused(true); }}
            className="rounded-full transition-all duration-300 shadow-sm"
            style={{
              width: i === current ? 24 : 8,
              height: 8,
              background: i === current ? "#286B43" : "rgba(255,255,255,0.8)",
            }}
          />
        ))}
      </div>
    </div>
  );
}

export const AmenitiesSection = ({ config }: { config?: any }) => {
  const title       = config?.breakfastTitle       || "O Sabor de uma Manhã Inesquecível";
  const subtitle    = config?.breakfastSubtitle    || "O DESPERTAR DOS SENTIDOS";
  const description = config?.breakfastDescription || "Seja para um dia ágil de negócios ou uma manhã de puro relaxamento, nosso café da manhã une a sofisticação que você merece com o gostinho acolhedor de casa. Preparamos diariamente uma mesa farta com pães artesanais, frutas selecionadas da estação e aquele café fresco e aromático.";

  const carouselImages: string[] = config?.breakfastCarouselImages?.filter(Boolean) || DEFAULT_CAROUSEL;

  return (
    <section className="py-16 md:py-24 overflow-hidden relative bg-transparent">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-14 lg:gap-20">

          {/* 🌿 Carrossel Esquerda 🌿 */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-1/2 relative order-2 lg:order-1"
          >
            <div className="relative z-10 w-full mask-brush" style={{ height: "clamp(300px, 45vw, 520px)", overflow: "hidden" }}>
              <BreakfastCarousel 
                images={carouselImages} 
                style={{ height: "100%", width: "100%" }} 
              />
            </div>
          </motion.div>

          {/* 🌿 Texto Direita 🌿 */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-1/2 flex flex-col gap-6 order-1 lg:order-2"
          >
            <div>
              <p className="text-xs font-bold tracking-[0.2em] uppercase mb-4" style={{ color: "#286B43" }}>
                {subtitle}
              </p>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif leading-tight" style={{ color: "#333" }}>
                {title}
              </h2>
            </div>

            <p className="text-lg font-light mt-4" style={{ color: "#666", lineHeight: "1.85" }}>
              {description}
            </p>

            <div className="grid grid-cols-2 gap-y-6 gap-x-4 mt-4">
              {[
                { icon: <IconCoffee />, label: "Café Premium" },
                { icon: <IconBread />,  label: "Pães Fresquinhos" },
                { icon: <IconFruit />,  label: "Frutas da Estação" },
                { icon: <IconCake />,   label: "Bolos Caseiros" },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full flex items-center justify-center shrink-0 bg-[#286B43]/10">
                    {item.icon}
                  </div>
                  <span className="font-medium text-[13px] uppercase tracking-wider text-gray-700">{item.label}</span>
                </div>
              ))}
            </div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
};
