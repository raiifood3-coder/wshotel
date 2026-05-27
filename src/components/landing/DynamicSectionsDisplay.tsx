import { motion } from "framer-motion";
import { useSiteContent } from "@/context/SiteContentContext";

export function DynamicSectionsDisplay() {
  const { content } = useSiteContent();
  const visible = content.dynamicSections.filter(s => s.visible);

  if (visible.length === 0) return null;

  return (
    <>
      {visible.map((section, idx) => (
        <section
          key={section.id}
          className="py-20"
          style={{ background: idx % 2 === 0 ? "#F8F9FA" : "#E6DFD5" }}
        >
          <div className="container mx-auto px-4 md:px-6">
            <div className={`max-w-5xl mx-auto flex flex-col ${idx % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"} items-center gap-12`}>
              {section.imageUrl && (
                <motion.div
                  initial={{ opacity: 0, x: idx % 2 === 0 ? -24 : 24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7 }}
                  className="flex-1 w-full"
                >
                  <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-xl">
                    <img
                      src={section.imageUrl}
                      alt={section.imageAlt || section.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </motion.div>
              )}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.15 }}
                className="flex-1"
              >
                {section.subtitle && (
                  <p className="tracking-luxury mb-3" style={{ color: "#286B43", fontSize: "0.7rem", letterSpacing: "0.2em", textTransform: "uppercase" }}>
                    {section.subtitle}
                  </p>
                )}
                <h2 className="font-luxury text-4xl md:text-5xl mb-4" style={{ color: "#2C2A29" }}>
                  {section.title}
                </h2>
                <div className="w-16 h-0.5 mb-6" style={{ background: "#286B43" }} />
                <p className="leading-relaxed text-lg" style={{ color: "#634933" }}>
                  {section.text}
                </p>
              </motion.div>
            </div>
          </div>
        </section>
      ))}
    </>
  );
}
