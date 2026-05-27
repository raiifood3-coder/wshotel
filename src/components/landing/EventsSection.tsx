import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

const AMBER = "#286B43"; // Changed from yellow/amber to red as requested
const INTERVAL = 5000;

const DEFAULT_IMAGES = [
  "https://i.postimg.cc/BZ1TjY42/2025-12-19.webp",
  "https://i.postimg.cc/m2zrCPnH/IMG-20260413-WA0021.jpg",
  "https://i.postimg.cc/fR3R89hV/IMG-20260413-WA0007.jpg",
  "https://i.postimg.cc/DwWwxXK0/IMG-20260413-WA0030.jpg",
];

export const EventsSection = ({ config }: { config?: any }) => {
  const title       = config?.eventsTitle       || "Eventos & Momentos Especiais";
  const subtitle    = config?.eventsSubtitle    || "CELEBRE CONOSCO";
  const description = config?.eventsDescription || "O WS Hotel oferece espaços acolhedores para reuniões, confraternizações e celebrações. Cada evento é tratado com atenção especial para que cada detalhe seja perfeito e inesquecível.";

  const images: string[] = (config?.eventsImages || []).filter(Boolean);
  const slides = images.length > 0 ? images : DEFAULT_IMAGES;

  const [current, setCurrent] = useState(0);
  const [paused, setPaused]   = useState(false);

  const next = useCallback(() => setCurrent((c) => (c + 1) % slides.length), [slides.length]);
  const prev = () => setCurrent((c) => (c - 1 + slides.length) % slides.length);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(next, INTERVAL);
    return () => clearInterval(id);
  }, [next, paused]);

  /* Reset slide index when images list changes */
  useEffect(() => { setCurrent(0); }, [slides.length]);

  return (
    <section
      id="eventos"
      className="relative py-20 md:py-28 overflow-hidden"
      style={{ background: "#2A1F14" }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Padrão de textura sutil */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage:
            "repeating-linear-gradient(45deg,#286B43 0,#286B43 1px,transparent 0,transparent 50%)",
          backgroundSize: "18px 18px",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">

        {/* ── Cabeçalho ── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12 md:mb-16"
        >
          <span
            className="block text-[10px] font-bold tracking-[0.5em] uppercase mb-4"
            style={{ color: AMBER }}
          >
            {subtitle}
          </span>
          <h2 className="text-4xl md:text-6xl font-serif italic text-white mb-5 leading-tight">
            {title}
          </h2>
          <div className="w-20 h-px mx-auto mb-6" style={{ background: AMBER }} />
          <p
            className="max-w-2xl mx-auto text-base md:text-lg font-light leading-relaxed"
            style={{ color: "rgba(255,255,255,0.55)" }}
          >
            {description}
          </p>
        </motion.div>

        {/* ── Carrossel ── */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="relative"
          style={{ borderRadius: "28px", overflow: "hidden" }}
        >
          {/* Altura responsiva */}
          <div
            className="relative w-full"
            style={{ height: "clamp(240px, 52vw, 560px)" }}
          >
            <AnimatePresence mode="sync">
              <motion.img
                key={current}
                src={slides[current]}
                alt={`${title} — foto ${current + 1}`}
                className="absolute inset-0 w-full h-full object-cover"
                initial={{ opacity: 0, scale: 1.04 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.1, ease: "easeInOut" }}
              />
            </AnimatePresence>

            {/* Overlay gradiente elegante */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "linear-gradient(to bottom, rgba(42,31,20,0.25) 0%, transparent 35%, transparent 65%, rgba(42,31,20,0.55) 100%)",
              }}
            />

            {/* Legenda do slide */}
            <div className="absolute bottom-0 left-0 right-0 p-5 md:p-8">
              <div className="flex items-end justify-between">
                <div>
                  <p
                    className="text-[10px] uppercase tracking-[0.35em] font-medium mb-1"
                    style={{ color: AMBER }}
                  >
                    WS Hotel • Eventos
                  </p>
                  <p className="text-white text-sm md:text-base font-light">
                    Foto {current + 1} de {slides.length}
                  </p>
                </div>

                {/* Dots */}
                <div className="flex gap-2 items-center">
                  {slides.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => { setCurrent(i); setPaused(true); }}
                      aria-label={`Slide ${i + 1}`}
                      className="rounded-full transition-all duration-300"
                      style={{
                        width: i === current ? 26 : 7,
                        height: 7,
                        background:
                          i === current ? AMBER : "rgba(255,255,255,0.4)",
                      }}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Seta esquerda */}
            <button
              onClick={prev}
              aria-label="Foto anterior"
              className="absolute left-4 md:left-6 top-1/2 -translate-y-1/2 z-10 w-10 h-10 md:w-12 md:h-12 flex items-center justify-center rounded-full transition-all hover:scale-110"
              style={{
                background: "rgba(255,255,255,0.12)",
                backdropFilter: "blur(10px)",
                border: "1px solid rgba(255,255,255,0.15)",
              }}
            >
              <ChevronLeft size={20} color="white" />
            </button>

            {/* Seta direita */}
            <button
              onClick={next}
              aria-label="Próxima foto"
              className="absolute right-4 md:right-6 top-1/2 -translate-y-1/2 z-10 w-10 h-10 md:w-12 md:h-12 flex items-center justify-center rounded-full transition-all hover:scale-110"
              style={{
                background: "rgba(255,255,255,0.12)",
                backdropFilter: "blur(10px)",
                border: "1px solid rgba(255,255,255,0.15)",
              }}
            >
              <ChevronRight size={20} color="white" />
            </button>
          </div>

          {/* Barra de progresso */}
          {!paused && (
            <div className="absolute bottom-0 left-0 right-0 h-[3px] overflow-hidden" style={{ zIndex: 20 }}>
              <motion.div
                key={current}
                className="h-full"
                style={{ background: AMBER }}
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: INTERVAL / 1000, ease: "linear" }}
              />
            </div>
          )}
        </motion.div>

        {/* ── Miniaturas ── */}
        {slides.length > 1 && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex gap-3 mt-5 overflow-x-auto pb-1"
            style={{ scrollbarWidth: "none" }}
          >
            {slides.map((url, i) => (
              <button
                key={i}
                onClick={() => { setCurrent(i); setPaused(true); }}
                className="flex-none transition-all duration-300"
                style={{
                  width: 72,
                  height: 52,
                  borderRadius: 10,
                  overflow: "hidden",
                  border: i === current
                    ? `2px solid ${AMBER}`
                    : "2px solid rgba(255,255,255,0.1)",
                  opacity: i === current ? 1 : 0.5,
                }}
              >
                <img
                  src={url}
                  alt={`Miniatura ${i + 1}`}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </motion.div>
        )}
      </div>
    </section>
  );
};
