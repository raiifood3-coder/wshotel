import React, { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface GalleryProps {
  title: string;
  subtitle: string;
  description: string;
  images: any[];
  id: string;
}

export const GallerySection = ({ title, subtitle, description, images, id }: GalleryProps) => {
  const allPhotos = images?.map((img: any) => img.url).filter(Boolean) || [];
  const carouselRef = useRef<HTMLDivElement>(null);

  // Calcula a rolagem exata
  const getScrollAmount = () => {
    if (!carouselRef.current) return 0;
    const offsetWidth = carouselRef.current.offsetWidth;
    return window.innerWidth < 768 ? offsetWidth * 0.85 : offsetWidth * 0.6666;
  };

  const nextSlide = () => {
    const carousel = carouselRef.current;
    if (!carousel) return;

    // Se chegou no finalzinho, volta suave para o começo
    if (carousel.scrollLeft + carousel.offsetWidth >= carousel.scrollWidth - 10) {
      carousel.scrollTo({ left: 0, behavior: 'smooth' });
    } else {
      carousel.scrollBy({ left: getScrollAmount(), behavior: 'smooth' });
    }
  };

  const prevSlide = () => {
    const carousel = carouselRef.current;
    if (!carousel) return;

    if (carousel.scrollLeft <= 0) {
      carousel.scrollTo({ left: carousel.scrollWidth, behavior: 'smooth' });
    } else {
      carousel.scrollBy({ left: -getScrollAmount(), behavior: 'smooth' });
    }
  };

  // Autoplay "Blindado" - Roda a cada 3.5 segundos e ignora os re-renders do React
  useEffect(() => {
    if (allPhotos.length === 0) return;

    const timer = setInterval(() => {
      const carousel = carouselRef.current;
      // Só pausa se o mouse estiver REALMENTE em cima descansando
      if (carousel && !carousel.matches(':hover')) {
        nextSlide();
      }
    }, 3500);

    return () => clearInterval(timer);
  }, [allPhotos.length]);

  if (allPhotos.length === 0) return null;

  return (
    <section id={id} className="py-24 bg-white border-b border-stone-100 last:border-0 overflow-hidden">

      {/* CABEÇALHO DA SEÇÃO */}
      <div className="container mx-auto px-6 text-center mb-16">
        <span className="text-[#634933] uppercase tracking-[0.5em] text-[10px] mb-6 block font-light">
          {subtitle}
        </span>
        <h2 className="text-4xl md:text-7xl font-serif italic text-[#634933] mb-8">
          {title}
        </h2>
        <p className="max-w-3xl mx-auto text-stone-500 font-light leading-relaxed italic text-lg">
          {description}
        </p>
      </div>

      {/* CARROSSEL PRINCIPAL - 10% MAIOR (310px no mobile / 440px no desktop) */}
      <div className="relative w-full h-[310px] md:h-[440px] mb-12 group">
        <div 
          ref={carouselRef}
          className="flex w-full h-full overflow-x-auto snap-x snap-mandatory scroll-smooth px-4 md:px-8"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {allPhotos.map((url, index) => (
            <div 
              key={index} 
              className="flex-none w-[85%] md:w-[66.66%] h-full snap-start px-2 md:px-4 group/item relative cursor-grab active:cursor-grabbing"
            >
              <div className="w-full h-full overflow-hidden rounded-[2rem] shadow-xl relative">
                <img
                  src={url}
                  alt={`${title} - Destaque ${index + 1}`}
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover/item:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/30 opacity-0 group-hover/item:opacity-100 transition-opacity duration-500" />
              </div>
            </div>
          ))}
        </div>

        {/* BOTÕES DE NAVEGAÇÃO */}
        <button 
          onClick={prevSlide} 
          className="absolute left-6 md:left-12 top-1/2 -translate-y-1/2 bg-white/90 p-4 md:p-5 rounded-full text-[#634933] opacity-0 group-hover:opacity-100 transition-all duration-300 shadow-xl hover:bg-white z-10 hover:scale-110"
        >
          <ChevronLeft size={24} />
        </button>
        <button 
          onClick={nextSlide} 
          className="absolute right-6 md:right-12 top-1/2 -translate-y-1/2 bg-white/90 p-4 md:p-5 rounded-full text-[#634933] opacity-0 group-hover:opacity-100 transition-all duration-300 shadow-xl hover:bg-white z-10 hover:scale-110"
        >
          <ChevronRight size={24} />
        </button>
      </div>

      {/* --- GRADE MOSAICO --- */}
      <div className="container mx-auto px-6 max-w-6xl mt-16">
        <div className="grid grid-cols-2 gap-8 md:gap-12">
          {allPhotos.map((url, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (index % 2) * 0.2 }}
              className="relative overflow-hidden rounded-[2rem] md:rounded-[3rem] aspect-[4/5] shadow-sm hover:shadow-2xl transition-all duration-700 group/item"
            >
              <img 
                src={url} 
                className="w-full h-full object-cover grayscale-[20%] group-hover/item:grayscale-0 transition-all duration-1000 group-hover/item:scale-105" 
                alt={`${title} - Foto detalhe ${index + 1}`}
              />
              <div className="absolute inset-0 ring-1 ring-inset ring-black/5 rounded-[2rem] md:rounded-[3rem]" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};