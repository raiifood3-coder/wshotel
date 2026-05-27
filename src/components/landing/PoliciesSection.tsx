import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export function PoliciesSection() {
  const { t } = useTranslation();

  return (
    <section id="politicas" className="py-24" style={{ background: "#E8DDD0" }}>
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span
              className="block text-[10px] uppercase tracking-[0.45em] font-bold mb-4"
              style={{ color: "#B8926A" }}
            >
              Transparência & Conforto
            </span>
            <h2
              className="text-4xl md:text-5xl font-luxury mb-5"
              style={{ color: "#3D2B1F" }}
            >
              {t("policies.title")}
            </h2>
            <div className="ws-divider mx-auto" />
          </motion.div>
        </div>

        <div
          className="max-w-3xl mx-auto p-6 md:p-8 rounded-2xl shadow-sm"
          style={{
            background: "#fff",
            border: "1px solid rgba(184,146,106,0.2)",
            color: "#3D2B1F",
          }}
        >
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="item-1" style={{ borderColor: "rgba(184,146,106,0.2)" }}>
              <AccordionTrigger
                className="text-lg font-medium py-5 hover:no-underline"
                style={{ color: "#3D2B1F" }}
              >
                {t("policies.general_title")}
              </AccordionTrigger>
              <AccordionContent>
                <ul
                  className="list-disc pl-5 space-y-2 text-sm leading-relaxed pb-2"
                  style={{ color: "#6B5A4E" }}
                >
                  <li>{t("policies.checkin_time")}</li>
                  <li>{t("policies.checkout_time")}</li>
                  <li>{t("policies.fnrh")}</li>
                  <li>{t("policies.parking")}</li>
                  <li>{t("policies.breakfast_included")}</li>
                  <li>{t("policies.wifi_free")}</li>
                </ul>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-2" style={{ borderColor: "rgba(184,146,106,0.2)" }}>
              <AccordionTrigger
                className="text-lg font-medium py-5 hover:no-underline"
                style={{ color: "#3D2B1F" }}
              >
                {t("policies.cancellation_title")}
              </AccordionTrigger>
              <AccordionContent>
                <ul
                  className="list-disc pl-5 space-y-2 text-sm leading-relaxed pb-2"
                  style={{ color: "#6B5A4E" }}
                >
                  <li>{t("policies.cancel_14")}</li>
                  <li>{t("policies.cancel_10")}</li>
                  <li>{t("policies.cancel_7")}</li>
                </ul>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-3" style={{ border: "none" }}>
              <AccordionTrigger
                className="text-lg font-medium py-5 hover:no-underline"
                style={{ color: "#B8926A" }}
              >
                {t("policies.charme_title")}
              </AccordionTrigger>
              <AccordionContent>
                <ul
                  className="list-disc pl-5 space-y-2 text-sm leading-relaxed pb-2"
                  style={{ color: "#6B5A4E" }}
                >
                  <li>{t("policies.silence")}</li>
                  <li>{t("policies.no_smoking")}</li>
                  <li>{t("policies.no_pets")}</li>
                  <li>{t("policies.reception_only")}</li>
                </ul>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </div>
    </section>
  );
}
