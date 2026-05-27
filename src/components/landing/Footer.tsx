import { Instagram, Phone } from "lucide-react";

export const Footer = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const whatsappLink = "https://wa.me/5566996026736?text=quero%20saber%20sobre%20as%20acomoda%C3%A7%C3%B5es%20do%20WS%20hotel";

  const amber = "#FFFFFF"; // Accents will be white on the green background
  const muted = "rgba(255,255,255,0.7)";
  const link  = "rgba(255,255,255,0.95)";

  return (
    <footer
      className="pt-20 pb-10 bg-nature"
      style={{ color: "rgba(255,255,255,0.8)" }}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16 items-start">

          {/* Coluna 1: Logo + Selos */}
          <div className="flex flex-col gap-8">
            <img
              src="https://i.postimg.cc/QxxKdyGG/logo-hotel.png"
              alt="WS Hotel Logo"
              className="h-16 w-auto object-contain self-start"
            />
            <div className="flex flex-wrap gap-4 items-center">
              <img
                src="https://i.postimg.cc/0NrCKyTw/3d1d5ce4-c20c-4959-b116-eb2b3b7928dc-LS2ub-QLQhr1xn-Uzb-(1).jpg"
                alt="Selo Cadastur"
                className="h-12 w-auto object-contain rounded opacity-70 hover:opacity-100 transition-opacity"
              />
              <img
                src="https://i.postimg.cc/NfL6G3bq/images.png"
                alt="Selo FNRH"
                className="h-12 w-auto object-contain rounded opacity-70 hover:opacity-100 transition-opacity"
              />
            </div>
          </div>

          {/* Coluna 2: Explorar */}
          <div>
            <h4
              className="font-luxury uppercase tracking-widest mb-6 text-sm"
              style={{ color: amber }}
            >
              Explorar
            </h4>
            <ul className="space-y-4 text-sm font-medium">
              {[
                { label: "Sobre Nós", id: "sobre" },
                { label: "Acomodações", id: "acomodacoes" },
                { label: "Depoimentos", id: "reviews" },
              ].map((item) => (
                <li key={item.id}>
                  <button
                    onClick={() => scrollToSection(item.id)}
                    style={{ color: link, transition: "color 0.2s" }}
                    onMouseEnter={e => (e.currentTarget.style.color = amber)}
                    onMouseLeave={e => (e.currentTarget.style.color = link)}
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Coluna 3: Serviços */}
          <div>
            <h4
              className="font-luxury uppercase tracking-widest mb-6 text-sm"
              style={{ color: amber }}
            >
              Serviços
            </h4>
            <ul className="space-y-4 text-sm font-medium">
              {[
                { label: "Check-in Online", id: "reservas" },
                { label: "Clube Fidelidade", id: "fidelidade" },
                { label: "Dúvidas Frequentes", id: "faq" },
              ].map((item) => (
                <li key={item.id}>
                  <button
                    onClick={() => scrollToSection(item.id)}
                    style={{ color: link, transition: "color 0.2s" }}
                    onMouseEnter={e => (e.currentTarget.style.color = amber)}
                    onMouseLeave={e => (e.currentTarget.style.color = link)}
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Coluna 4: Contato */}
          <div>
            <h4
              className="font-luxury uppercase tracking-widest mb-6 text-sm"
              style={{ color: amber }}
            >
              Contato
            </h4>
            <ul className="space-y-6">
              <li>
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 group"
                >
                  <div
                    className="p-3 rounded-full transition-colors"
                    style={{ background: "rgba(255,255,255,0.2)" }}
                  >
                    <Phone className="w-5 h-5" style={{ color: amber }} />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[10px] uppercase tracking-widest" style={{ color: muted }}>WhatsApp</span>
                    <span className="text-sm font-bold" style={{ color: link }}>+55 66 99602-6736</span>
                  </div>
                </a>
              </li>
              <li>
                <a
                  href="https://instagram.com/wshoteloficial"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 group"
                >
                  <div
                    className="p-3 rounded-full transition-colors"
                    style={{ background: "rgba(255,255,255,0.2)" }}
                  >
                    <Instagram className="w-5 h-5" style={{ color: amber }} />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[10px] uppercase tracking-widest" style={{ color: muted }}>Instagram</span>
                    <span className="text-sm font-bold" style={{ color: link }}>@WSHOTELOFICIAL</span>
                  </div>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div
          className="pt-8 text-center flex flex-col items-center gap-4"
          style={{ borderTop: "1px solid rgba(255,255,255,0.08)" }}
        >
          <p className="text-[10px] uppercase tracking-[0.3em]" style={{ color: muted }}>
            © 2026 WS Hotel. Todos os direitos reservados.
          </p>
          <a 
            href="/admin" 
            className="text-[9px] uppercase tracking-widest opacity-20 hover:opacity-100 transition-opacity" 
            style={{ color: muted }}
          >
            Admin
          </a>
        </div>
      </div>
    </footer>
  );
};