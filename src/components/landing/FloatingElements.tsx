import { useState, useEffect } from "react";
import { MessageCircle, X } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Link } from "wouter";

export function FloatingElements() {
  const [showTooltip, setShowTooltip] = useState(false);

  useEffect(() => {
    // Show tooltip occasionally to attract attention
    const interval = setInterval(() => {
      setShowTooltip(true);
      setTimeout(() => setShowTooltip(false), 5000);
    }, 30000);
    
    // Initial show
    setTimeout(() => setShowTooltip(true), 10000);
    setTimeout(() => setShowTooltip(false), 15000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed bottom-24 md:bottom-6 right-6 z-50 flex flex-col items-end gap-3 pointer-events-none">
      
      {/* Tooltip */}
      <div 
        className={`bg-white text-foreground px-4 py-2 rounded-lg shadow-lg border border-border text-sm font-medium transition-all duration-300 transform origin-bottom-right pointer-events-auto relative ${
          showTooltip ? "scale-100 opacity-100 translate-y-0" : "scale-50 opacity-0 translate-y-4"
        }`}
      >
        <button 
          onClick={() => setShowTooltip(false)}
          className="absolute -top-2 -right-2 bg-muted text-muted-foreground hover:text-foreground rounded-full p-1"
        >
          <X className="w-3 h-3" />
        </button>
        Precisa de ajuda?
        <div className="absolute -bottom-2 right-6 w-4 h-4 bg-white border-b border-r border-border transform rotate-45"></div>
      </div>

      {/* WhatsApp Button */}
      <a
        href="https://wa.me/5566996026736"
        target="_blank"
        rel="noreferrer"
        className="w-14 h-14 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-xl hover:scale-110 transition-transform whatsapp-pulse pointer-events-auto group"
        aria-label="Contact via WhatsApp"
        onMouseEnter={() => setShowTooltip(true)}
      >
        <MessageCircle className="w-7 h-7 group-hover:animate-bounce" />
      </a>
      
      <span className="text-xs font-semibold bg-black/60 text-white px-2 py-1 rounded backdrop-blur-sm pointer-events-auto">
        Chat
      </span>
    </div>
  );
}

export function CookieBanner() {
  const { t } = useTranslation();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem("ws-cookie-consent");
    if (!consent) {
      setIsVisible(true);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem("ws-cookie-consent", "accepted");
    setIsVisible(false);
  };

  const handleDecline = () => {
    localStorage.setItem("ws-cookie-consent", "declined");
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-card border-t border-border p-4 shadow-[0_-10px_40px_rgba(0,0,0,0.1)] z-[100] animate-in slide-in-from-bottom-full">
      <div className="container mx-auto px-4 md:px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-sm text-muted-foreground text-center md:text-left flex-1">
          {t("cookies.message")}{" "}
          <Link href="/politica-de-privacidade" className="text-gold hover:underline font-medium">
            {t("cookies.policy")}
          </Link>
          .
        </p>
        <div className="flex items-center gap-3 shrink-0">
          <button 
            onClick={handleDecline}
            className="text-xs text-muted-foreground hover:text-foreground font-medium px-4 py-2"
          >
            {t("cookies.decline")}
          </button>
          <button 
            onClick={handleAccept}
            className="bg-gold text-white text-sm font-medium px-6 py-2 rounded hover:bg-gold/90 transition-colors"
          >
            {t("cookies.accept")}
          </button>
        </div>
      </div>
    </div>
  );
}