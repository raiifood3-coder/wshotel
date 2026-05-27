import { useState, useEffect, useCallback } from "react";
import { useSiteContent } from "@/context/SiteContentContext";
import { useTranslation } from "react-i18next";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { openReservation } from "@/utils/openReservation";

const DEFAULT_SLIDES = [
  "https://i.postimg.cc/BZ1TjY42/2025-12-19.webp",
  "https://i.postimg.cc/fR3R89hV/IMG-20260413-WA0007.jpg",
  "https://i.postimg.cc/DwWwxXK0/IMG-20260413-WA0030.jpg",
];

const SLIDE_DURATION = 5000;

export function HeroSection() {
  const { t } = useTranslation();
  const [viewersCount, setViewersCount] = useState(12);
  const { content: config } = useSiteContent();
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    setViewersCount(Math.floor(Math.random() * (23 - 8 + 1) + 8));
  }, []);

  const slides: string[] = config?.heroSlides?.length >= 1
    ? config.heroSlides
    : DEFAULT_SLIDES;

  const next = useCallback(() => {
    setCurrent((c) => (c + 1) % slides.length);
  }, [slides.length]);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(next, SLIDE_DURATION);
    return () => clearInterval(id);
  }, [next, paused]);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen pt-[90px] w-full flex items-center justify-start overflow-hidden">
      
      {/* 🌿 Imagem de Fundo (Fora a Fora) com Parallax (bg-fixed) 🌿 */}
      <div 
        className="absolute inset-0 w-full h-full z-0"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <AnimatePresence mode="sync">
          <motion.div
            key={current}
            className="absolute inset-0 w-full h-full bg-cover bg-center bg-fixed"
            style={{ backgroundImage: `url(${slides[current]})` }}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 1.2, ease: "easeInOut" }}
          />
        </AnimatePresence>

        {/* Gradiente escuro para legibilidade */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-black/20" />

        {/* Dots indicadores */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex gap-3">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => { setCurrent(i); setPaused(true); }}
              aria-label={`Slide ${i + 1}`}
              className="transition-all duration-400 rounded-full"
              style={{
                width: i === current ? 32 : 10,
                height: 10,
                background: i === current ? "#286B43" : "rgba(255,255,255,0.6)",
                boxShadow: "0 2px 4px rgba(0,0,0,0.2)"
              }}
            />
          ))}
        </div>
      </div>

      {/* 🌿 Conteúdo Principal (Centralizado e Elegante) 🌿 */}
      <div className="absolute inset-0 flex flex-col justify-center items-center px-6 text-center z-10 pt-[90px]">
        
        <motion.div
          className="w-full max-w-4xl flex flex-col items-center"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          {/* Tagline com linhas laterais */}
          <div className="flex items-center gap-4 mb-8">
            <span className="w-12 md:w-20 h-[1px] bg-gradient-to-r from-transparent to-[#286B43]" />
            <span 
              className="text-[10px] md:text-[12px] tracking-[0.4em] text-white font-bold uppercase"
              style={{ textShadow: "-2px 0px 10px #286B43, 2px 0px 10px #286B43" }}
            >
              Resort & Natureza
            </span>
            <span className="w-12 md:w-20 h-[1px] bg-gradient-to-l from-transparent to-[#286B43]" />
          </div>

          {/* Logo Animada */}
          <motion.img 
            src="https://i.postimg.cc/QxxKdyGG/logo-hotel.png"
            alt="WS Hotel Logo"
            className="h-28 md:h-36 lg:h-44 w-auto object-contain mb-8"
            animate={{ 
              scale: [1, 1.03, 1], 
              filter: ["drop-shadow(0px 0px 0px rgba(255,255,255,0))", "drop-shadow(0px 0px 30px rgba(255,255,255,0.4))", "drop-shadow(0px 0px 0px rgba(255,255,255,0))"] 
            }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          />

          {/* Subtítulo */}
          <p className="text-lg md:text-2xl text-gray-200 mb-12 font-light leading-relaxed max-w-2xl drop-shadow-md">
            {config?.heroSubtitle || "Três formas de se hospedar, um só cuidado. Desfrute da tranquilidade em meio à natureza."}
          </p>

          {/* Botão e Viewers */}
          <div className="flex flex-col items-center gap-4">
            <div className="flex items-center justify-center space-x-3 text-xs md:text-sm text-gray-300 opacity-80 mb-2">
              <span className="relative flex h-2 w-2 md:h-2.5 md:w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#286B43] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 md:h-2.5 md:w-2.5 bg-[#286B43]" />
              </span>
              <span className="tracking-wider">{viewersCount} visualizando agora</span>
            </div>

            <Button
              size="lg"
              className="bg-black/20 border border-white/60 hover:bg-white hover:text-black hover:border-white text-white h-16 px-12 md:px-16 rounded-sm text-sm font-bold tracking-[0.2em] uppercase transition-all duration-500 shadow-2xl hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(255,255,255,0.3)] backdrop-blur-md"
              onClick={openReservation}
            >
              {config?.heroCtaQuote || "Solicitar Cotação"}
            </Button>
          </div>
        </motion.div>
      </div>

    </section>
  );
}
