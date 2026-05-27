import { motion } from "framer-motion";
import { MessageSquareText } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { openReservation } from "@/utils/openReservation";

const faqs = [
  {
    q: "Qual o horário de check-in e check-out?",
    a: "O check-in é realizado a partir das 14h e o check-out deve ser feito até as 12h. Caso precise de horário especial, entre em contato com nossa equipe com antecedência.",
  },
  {
    q: "Aceitam animais de estimação?",
    a: "Para garantir o conforto e a tranquilidade de todos os nossos hóspedes, atualmente não aceitamos animais de estimação.",
  },
  {
    q: "O hotel possui estacionamento?",
    a: "Sim, oferecemos estacionamento cortesia para todos os nossos hóspedes, sujeito a disponibilidade. Consulte no momento da reserva.",
  },
  {
    q: "Como funciona o cancelamento?",
    a: "O cancelamento pode ser feito até 24 horas antes da data de check-in sem cobrança. Cancelamentos com menos de 24 horas de antecedência podem estar sujeitos a uma taxa equivalente a 1 diária.",
  },
  {
    q: "O café da manhã está incluso?",
    a: "Sim! Um delicioso café da manhã está incluso em todas as diárias, servido no salão principal das 6h às 9h.",
  },
  {
    q: "Qual a diferença entre WS Central e WS Charme?",
    a: "O WS Central é focado na praticidade para o dia a dia, ideal para quem viaja a trabalho. O WS Charme oferece uma experiência mais exclusiva, silenciosa e sofisticada, com decoração premium.",
  },
  {
    q: "Como funciona o Check-in Online?",
    a: "Você pode preencher seus dados na seção 'Check-in Online' aqui no site. Isso agiliza muito seu processo de chegada no hotel, bastando apenas apresentar o documento na recepção.",
  },
];

export function FAQSection() {
  return (
    <section
      id="faq"
      className="py-24 relative overflow-hidden"
      style={{ background: "#F2EDE4" }}
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col lg:flex-row gap-12 items-start">

          {/* Coluna esquerda — Título + WhatsApp */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:w-1/3 lg:sticky lg:top-32"
          >
            <span
              className="block text-[10px] uppercase tracking-[0.45em] font-bold mb-4"
              style={{ color: "#286B43" }}
            >
              Tire suas Dúvidas
            </span>
            <h2
              className="text-4xl md:text-5xl font-luxury mb-4"
              style={{ color: "#3D2B1F" }}
            >
              Perguntas Frequentes
            </h2>
            <div className="ws-divider mb-5" />
            <p
              className="mb-8 text-base leading-relaxed"
              style={{ color: "#6B5A4E" }}
            >
              Respostas rápidas para suas dúvidas. Não encontrou o que procura?
              Fale com a gente pelo WhatsApp.
            </p>

            {/* Card WhatsApp */}
            <div
              className="p-5 rounded-2xl"
              style={{
                background: "#fff",
                border: "1px solid rgba(184,146,106,0.25)",
                boxShadow: "0 2px 16px rgba(61,43,31,0.06)",
              }}
            >
              <div className="flex items-center gap-4 mb-4">
                <div
                  className="w-11 h-11 rounded-full flex items-center justify-center shrink-0"
                  style={{ background: "rgba(40,107,67,0.12)" }}
                >
                  <MessageSquareText className="w-5 h-5" style={{ color: "#286B43" }} />
                </div>
                <div>
                  <h4 className="font-semibold text-sm" style={{ color: "#3D2B1F" }}>
                    Falar com WS Hotel
                  </h4>
                  <p className="text-xs" style={{ color: "#6B5A4E" }}>
                    Atendimento via WhatsApp
                  </p>
                </div>
              </div>
              <a
                href="https://wa.me/5566996026736"
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full text-center py-3 rounded-xl text-sm font-bold text-white transition-all bg-[#286B43] hover:bg-[#1A4B2E] shadow-lg"
              >
                Iniciar Conversa
              </a>
            </div>

            {/* Botão Reservar */}
            <button
              onClick={openReservation}
              className="mt-4 w-full py-3 rounded-xl text-sm font-bold transition-all border-[1.5px] border-[#286B43] text-[#286B43] hover:bg-[#286B43] hover:text-white"
            >
              Fazer Reserva / Cotação
            </button>
          </motion.div>

          {/* Coluna direita — Accordion */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:w-2/3 w-full"
          >
            <Accordion type="single" collapsible className="w-full space-y-3">
              {faqs.map((faq, i) => (
                <AccordionItem
                  key={i}
                  value={`faq-${i}`}
                  className="rounded-xl overflow-hidden"
                  style={{
                    background: "#fff",
                    border: "1px solid rgba(184,146,106,0.2)",
                    boxShadow: "0 1px 8px rgba(61,43,31,0.05)",
                  }}
                >
                  <AccordionTrigger
                    className="px-5 py-4 text-left font-semibold text-sm hover:no-underline"
                    style={{ color: "#3D2B1F" }}
                  >
                    {faq.q}
                  </AccordionTrigger>
                  <AccordionContent
                    className="px-5 pb-4 text-sm leading-relaxed"
                    style={{ color: "#6B5A4E" }}
                  >
                    {faq.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
