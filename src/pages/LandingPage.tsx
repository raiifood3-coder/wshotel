import React, { useState, useEffect } from 'react';
import { Helmet } from "react-helmet-async";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { useSiteContent } from "@/context/SiteContentContext";

// Importações das seções
import { Header } from "@/components/landing/Header";
import { HeroSection } from "@/components/landing/HeroSection";
import { AboutSection } from "@/components/landing/AboutSection";
import { AccommodationsSection } from "@/components/landing/AccommodationsSection";
import { AmenitiesSection } from "@/components/landing/AmenitiesSection";
import { LoyaltySection } from "@/components/landing/LoyaltySection";
import { CheckinSection } from "@/components/landing/CheckinSection";
import { InstagramSection } from "@/components/landing/InstagramSection";
import { TestimonialsSection } from "@/components/landing/TestimonialsSection";
import { ReservationModal } from "@/components/landing/ReservationModal";
import { PoliciesSection } from "@/components/landing/PoliciesSection";
import { FAQSection } from "@/components/landing/FAQSection";
import { LocationSection } from "@/components/landing/LocationSection";
import { EventsSection } from "@/components/landing/EventsSection";
import { Footer } from "@/components/landing/Footer";
import { FloatingElements } from "@/components/landing/FloatingElements";

// 🌿 Separador SVG em onda 🌿
function WaveSeparator({ fill = "#F8F9FA", bg = "#FFFFFF", flipY = false }: { fill?: string; bg?: string; flipY?: boolean }) {
  return (
    <div className="wave-separator" style={{ transform: flipY ? "scaleY(-1)" : "none", backgroundColor: bg }}>
      <svg viewBox="0 0 1440 48" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" style={{ height: 48, display: "block" }}>
        <path d="M0,24 C360,48 1080,0 1440,24 L1440,48 L0,48 Z" fill={fill} />
      </svg>
    </div>
  );
}

// ── Barra fixa de reserva para mobile ─────────────────────────────────────
function MobileReservationBar() {
  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 px-4 py-3 bg-[#0A0A0A] border-t border-[#222]">
      <button
        onClick={() => window.dispatchEvent(new CustomEvent("ws-open-reservation"))}
        className="w-full py-4 rounded-xl font-bold tracking-wide text-sm text-white text-center transition-all bg-[#286B43] hover:bg-[#1A4B2E] active:scale-95 shadow-xl"
      >
        Reservar Agora
      </button>
    </div>
  );
}

export default function LandingPage() {
  const { content } = useSiteContent();
  const [announcementDismissed, setAnnouncementDismissed] = useState(false);
  const [reservationOpen, setReservationOpen] = useState(false);

  useEffect(() => {
    const open = () => setReservationOpen(true);
    window.addEventListener("ws-open-reservation", open);
    return () => window.removeEventListener("ws-open-reservation", open);
  }, []);

  // IntersectionObserver para classe .animar
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visivel");
          }
        });
      },
      { threshold: 0.15 }
    );
    document.querySelectorAll(".animar").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  if (!content) return null;

  return (
    <div className="min-h-screen font-sans bg-white text-gray-800">
      <Helmet>
        <title>wshotel - seu hotel em Ribeir�ozinho</title>
        <meta name="description" content="Três formas de se hospedar, um só cuidado. Desfrute da tranquilidade em meio à natureza." />
      </Helmet>

      <Header />
      <main>
        <HeroSection />
        <AboutSection />
        <AccommodationsSection />
        <AmenitiesSection />
        <LoyaltySection />
        <CheckinSection />
        <InstagramSection />
        <TestimonialsSection />
        <FAQSection />
        <EventsSection />
        <LocationSection />
        <PoliciesSection />
      </main>

      <Footer />
      <FloatingElements />
      <MobileReservationBar />

      <ReservationModal
        isOpen={reservationOpen}
        onClose={() => setReservationOpen(false)}
      />
    </div>
  );
}