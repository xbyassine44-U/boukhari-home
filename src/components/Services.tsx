"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { siteData } from "@/data/siteData";

const serviceImages: Record<string, { src: string; alt: string }> = {
  "Cuisines Équipées": { src: "/images/services/cuisine-equipee.jpg", alt: "Cuisine équipée sur mesure Tétouan — Conception moderne BOUKHARI HOME" },
  "Décoration Intérieure": { src: "/images/services/decoration-interieure.jpg", alt: "Décoration intérieure moderne Tétouan — BOUKHARI HOME" },
  "Placards & Dressings": { src: "/images/services/dressings.jpg", alt: "Placard dressing sur mesure Tétouan — BOUKHARI HOME" },
  "Revêtements Muraux": { src: "/images/services/revetement-muraux.jpg", alt: "Revêtement mural design Tétouan — BOUKHARI HOME" },
  "Salles de Bain": { src: "/images/services/salle-de-bain.jpg", alt: "Salle de bain sur mesure Tétouan — BOUKHARI HOME" },
};

const iconBg: Record<string, string> = {
  "🪴": "from-sage-100/30 to-transparent",
  "🍽️": "from-sage-100/20 to-transparent",
  "🚪": "from-aurora/50 to-transparent",
  "✨": "from-sage/20 to-aurora/30",
  "🛁": "from-sage-100/25 to-aurora/30",
};

export default function Services() {
  const [revealed, setRevealed] = useState<number | null>(null);

  return (
    <section id="services" className="relative py-28 lg:py-40">
      <div className="absolute inset-0 bg-gradient-to-b from-offwhite via-offwhite-200/30 to-offwhite" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-2xl mx-auto mb-20"
        >
          <span className="text-xs tracking-[0.3em] uppercase text-sage-200 font-medium">
            — Notre Savoir-Faire —
          </span>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-semibold mt-5 mb-5 text-charcoal tracking-tight">
            Des espaces qui <span className="text-sage">racontent</span> votre histoire
          </h2>
          <p className="text-charcoal/50 text-lg font-light leading-relaxed">
            Chaque projet est une collaboration unique. Nous écoutons, concevons et réalisons des intérieurs qui allient esthétique et fonctionnalité.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {siteData.services.map((s, i) => {
            const isRevealed = revealed === i;
            const imgSrc = serviceImages[s.title];

            return (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                onClick={() => setRevealed(isRevealed ? null : i)}
                className="relative eco-card eco-card-hover group p-8 lg:p-10 flex flex-col overflow-hidden cursor-pointer"
              >
                <AnimatePresence>
                  {isRevealed && imgSrc && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.6 }}
                      className="absolute inset-0"
                    >
                      <img
                        src={imgSrc.src}
                        alt={imgSrc.alt}
                        className="absolute inset-0 w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-charcoal/30 to-charcoal/10" />
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className={`relative z-10 flex flex-col flex-1 transition-all duration-500 ${isRevealed ? "text-white" : ""}`}>
                  <div
                    className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br ${iconBg[s.icon] || "from-sage-100/20 to-transparent"} mb-6 text-3xl group-hover:scale-110 transition-transform duration-500 ${isRevealed ? "bg-white/20" : ""}`}
                  >
                    {s.icon}
                  </div>
                  <h3 className={`text-xl font-semibold mb-3 transition-colors duration-500 ${isRevealed ? "text-white" : "text-charcoal"}`}>
                    {s.title}
                  </h3>
                  <p className={`text-sm leading-relaxed font-light flex-1 transition-colors duration-500 ${isRevealed ? "text-white/70" : "text-charcoal/50"}`}>
                    {s.description}
                  </p>
                  <div className={`mt-6 pt-6 border-t transition-colors duration-500 ${isRevealed ? "border-white/20" : "border-sage/10"}`}>
                    <span className="text-xs font-medium tracking-wider uppercase group-hover:tracking-[0.15em] transition-all duration-500">
                      {isRevealed ? "Cliquez pour masquer ←" : "En savoir plus →"}
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
