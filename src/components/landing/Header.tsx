import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { openReservation } from "@/utils/openReservation";

export const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const navColor   = "#333333";
  const hoverColor = "#286B43";

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 h-[90px] transition-all duration-500 ${scrolled ? 'bg-white/75 backdrop-blur-md shadow-md' : 'bg-white/95'}`}
      style={{
        borderBottom: scrolled ? "1px solid rgba(0,0,0,0.05)" : "none"
      }}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8 h-full flex justify-between items-center">

        {/* Hamburger Mobile - Alinhado a esquerda */}
        <div className="md:hidden flex-1">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2"
            style={{ color: navColor }}
            aria-label="Menu"
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* 🌿 Nav Desktop - Esquerda 🌿 */}
        <div className="hidden md:flex flex-1 items-center justify-end gap-8 pr-12">
          {[{name: "Sobre", id: "sobre"}, {name: "Acomodações", id: "acomodacoes"}].map((link) => (
            <button
              key={link.name}
              onClick={() => scrollToSection(link.id)}
              style={{ color: navColor, transition: "color 0.3s" }}
              onMouseEnter={e => (e.currentTarget.style.color = hoverColor)}
              onMouseLeave={e => (e.currentTarget.style.color = navColor)}
              className="text-[12px] uppercase tracking-[0.15em] font-medium relative group"
            >
              {link.name}
              <span
                className="absolute -bottom-1 left-0 w-0 h-[2px] transition-all duration-300 group-hover:w-full"
                style={{ background: hoverColor }}
              />
            </button>
          ))}
        </div>

        {/* Link Início Centralizado */}
        <div className="cursor-pointer shrink-0 mx-auto" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <span 
            className="text-[13px] uppercase tracking-[0.2em] font-bold transition-colors duration-300"
            style={{ color: navColor }}
            onMouseEnter={e => (e.currentTarget.style.color = hoverColor)}
            onMouseLeave={e => (e.currentTarget.style.color = navColor)}
          >
            Início
          </span>
        </div>

        <div className="md:hidden flex-1" /> {/* Espaçador invisível para centralizar logo no mobile */}

        {/* 🌿 Nav Desktop - Direita 🌿 */}
        <div className="hidden md:flex flex-1 items-center justify-start gap-8 pl-12">
          {[{name: "Check-in", id: "reservas"}, {name: "Localização", id: "localizacao"}].map((link) => (
            <button
              key={link.name}
              onClick={() => scrollToSection(link.id)}
              style={{ color: navColor, transition: "color 0.3s" }}
              onMouseEnter={e => (e.currentTarget.style.color = hoverColor)}
              onMouseLeave={e => (e.currentTarget.style.color = navColor)}
              className="text-[12px] uppercase tracking-[0.15em] font-medium relative group"
            >
              {link.name}
              <span
                className="absolute -bottom-1 left-0 w-0 h-[2px] transition-all duration-300 group-hover:w-full"
                style={{ background: hoverColor }}
              />
            </button>
          ))}
          <button
            onClick={openReservation}
            className="px-6 py-2.5 rounded-sm text-[11px] uppercase tracking-[0.2em] font-bold transition-all duration-300 hover:opacity-90"
            style={{ background: hoverColor, color: "#fff" }}
          >
            Reservar
          </button>
        </div>

      </div>

      {/* 🌿 Menu Mobile Deslizante 🌿 */}
      <div
        className={`md:hidden absolute top-[90px] left-0 w-full transition-all duration-300 ease-in-out overflow-hidden shadow-xl bg-white ${
          isOpen ? "max-h-[640px] opacity-100 border-t border-gray-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="px-6 py-6 space-y-2">
          {[
            {name: "Sobre", id: "sobre"}, 
            {name: "Acomodações", id: "acomodacoes"},
            {name: "Check-in", id: "reservas"},
            {name: "Localização", id: "localizacao"}
          ].map((link, i) => (
            <button
              key={link.name}
              onClick={() => scrollToSection(link.id)}
              className="block w-full text-left py-3 text-lg font-serif tracking-wide transition-colors duration-200"
              style={{ color: "#333", borderBottom: "1px solid #f0f0f0", transitionDelay: `${i * 35}ms` }}
              onMouseEnter={e => (e.currentTarget.style.color = hoverColor)}
              onMouseLeave={e => (e.currentTarget.style.color = "#333")}
            >
              {link.name}
            </button>
          ))}

          <div className="pt-6 pb-2">
            <button
              onClick={() => scrollToSection("reservas")}
              className="w-full py-4 rounded-sm font-bold uppercase tracking-widest text-sm transition-all"
              style={{ background: hoverColor, color: "#fff" }}
            >
              Solicitar Cotação
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};
export default Header;