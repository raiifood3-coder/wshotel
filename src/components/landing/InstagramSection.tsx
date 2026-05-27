import { useState, useEffect } from "react";
import { useSiteContent } from "@/context/SiteContentContext";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { Instagram } from "lucide-react";
import { Button } from "@/components/ui/button";
 

export function InstagramSection() {
  const { t } = useTranslation();
  const { content: config } = useSiteContent();

  

  // Galeria configurada para 4 fotos
  const INSTAGRAM_IMAGES = [
  "https://i.postimg.cc/43Mx0qk8/Save-Clip-App-568212176-17849434998577691-8171404439926619579-n.jpg",
  "https://i.postimg.cc/XvhYPmS1/Save-Clip-App-569470963-17850058743577691-3265940275564589323-n.jpg",
  "https://i.postimg.cc/Zqg5Q2t7/Save-Clip-App-572727253-17850478434577691-7125023258071565278-n.jpg",
  "https://i.postimg.cc/d0XVfpPn/Save-Clip-App-589644690-17855220324577691-445917141955515038-n.jpg"
];

  return (
    <section className="relative py-24 bg-background overflow-hidden">
      {/* Sombra vermelha transparente para destacar a seção */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] md:w-[800px] md:h-[800px] bg-[#286B43] opacity-10 rounded-full blur-[100px] pointer-events-none" />
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center mb-12">
          <Instagram className="w-10 h-10 mx-auto mb-4 text-[#286B43]" />
          <h2 className="text-3xl md:text-4xl font-luxury mb-2 text-white">@WSHOTELOFICIAL</h2>
          <p className="text-gray-400 mb-8 font-light">Acompanhe nosso dia a dia no Instagram</p>
          <a href="https://instagram.com/wshoteloficial" target="_blank" rel="noreferrer">
            <Button className="bg-gradient-to-tr from-[#833ab4] via-[#fd1d1d] to-[#fcb045] text-white border-none">
              Ver no Instagram
            </Button>
          </a>
        </div>

        {/* Grid ajustado: 2 por linha no mobile e 4 por linha no desktop */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {INSTAGRAM_IMAGES.map((src, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="aspect-square rounded-xl overflow-hidden shadow-lg group"
            >
              <img
                src={src}
                alt={`Instagram post ${index + 1}`}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
