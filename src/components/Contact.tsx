"use client";

import { motion } from "framer-motion";
import { siteData } from "@/data/siteData";

export default function Contact() {
  return (
    <section id="contact" className="relative py-28 lg:py-40">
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
            — Contact —
          </span>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-semibold mt-5 mb-5 text-charcoal tracking-tight">
            Parlons de votre <span className="text-sage">projet</span>
          </h2>
          <p className="text-charcoal/50 text-lg font-light leading-relaxed">
            Une idée, une envie de transformation ? Rencontrons-nous pour donner vie à vos espaces.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <form
              action={`mailto:${siteData.contact.email}`}
              method="POST"
              encType="text/plain"
              className="eco-card p-8 lg:p-10 space-y-6"
            >
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs tracking-wider uppercase text-charcoal/40 mb-2 font-medium">Nom</label>
                  <input
                    type="text"
                    name="name"
                    required
                    className="w-full px-5 py-3.5 rounded-2xl bg-white/60 border border-sage/15 text-charcoal placeholder:text-charcoal/25 text-sm focus:outline-none focus:border-sage/40 focus:bg-white/80 transition-all duration-300"
                    placeholder="Votre nom"
                  />
                </div>
                <div>
                  <label className="block text-xs tracking-wider uppercase text-charcoal/40 mb-2 font-medium">Email</label>
                  <input
                    type="email"
                    name="email"
                    required
                    className="w-full px-5 py-3.5 rounded-2xl bg-white/60 border border-sage/15 text-charcoal placeholder:text-charcoal/25 text-sm focus:outline-none focus:border-sage/40 focus:bg-white/80 transition-all duration-300"
                    placeholder="votre@email.com"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs tracking-wider uppercase text-charcoal/40 mb-2 font-medium">Sujet</label>
                <input
                  type="text"
                  name="subject"
                  required
                  className="w-full px-5 py-3.5 rounded-2xl bg-white/60 border border-sage/15 text-charcoal placeholder:text-charcoal/25 text-sm focus:outline-none focus:border-sage/40 focus:bg-white/80 transition-all duration-300"
                  placeholder="Type de projet"
                />
              </div>
              <div>
                <label className="block text-xs tracking-wider uppercase text-charcoal/40 mb-2 font-medium">Message</label>
                <textarea
                  name="message"
                  required
                  rows={5}
                  className="w-full px-5 py-3.5 rounded-2xl bg-white/60 border border-sage/15 text-charcoal placeholder:text-charcoal/25 text-sm focus:outline-none focus:border-sage/40 focus:bg-white/80 transition-all duration-300 resize-none"
                  placeholder="Décrivez votre projet..."
                />
              </div>
              <button type="submit" className="btn-primary w-full text-center">
                Envoyer le message
              </button>
              <p className="text-[11px] text-charcoal/25 text-center font-light">
                Ou contactez-nous directement par téléphone ou email
              </p>
            </form>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <div className="eco-card p-8 lg:p-10">
              <h3 className="text-xs tracking-[0.25em] uppercase text-sage-200 font-medium mb-6">Coordonnées</h3>
              <div className="space-y-5">
                <div className="flex items-start gap-4">
                  <span className="text-lg mt-0.5">📍</span>
                  <div>
                    <p className="text-charcoal/80 font-medium">{siteData.contact.address}</p>
                    <p className="text-sm text-charcoal/40 font-light">Tétouan, Maroc</p>
                  </div>
                </div>
                <a href={`tel:${siteData.contact.phone}`} className="flex items-center gap-4 group">
                  <span className="text-lg">📞</span>
                  <div>
                    <p className="text-charcoal/80 font-medium group-hover:text-sage transition-colors">{siteData.contact.phone}</p>
                    <p className="text-sm text-charcoal/40 font-light">Appelez-nous</p>
                  </div>
                </a>
                <a href={`mailto:${siteData.contact.email}`} className="flex items-center gap-4 group">
                  <span className="text-lg">✉️</span>
                  <div>
                    <p className="text-charcoal/80 font-medium group-hover:text-sage transition-colors break-all">{siteData.contact.email}</p>
                    <p className="text-sm text-charcoal/40 font-light">Écrivez-nous</p>
                  </div>
                </a>
                <a href={siteData.contact.facebook} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 group">
                  <span className="text-lg">💬</span>
                  <div>
                    <p className="text-charcoal/80 font-medium group-hover:text-sage transition-colors">Facebook</p>
                    <p className="text-sm text-charcoal/40 font-light">Suivez-nous</p>
                  </div>
                </a>
              </div>
            </div>

            <div className="eco-card p-0 border-0 overflow-hidden h-[260px] rounded-3xl">
              <iframe
                title="Boukhari Home Tétouan"
                width="100%"
                height="100%"
                style={{ border: 0, filter: "sepia(0.15) hue-rotate(10deg) saturate(0.6)" }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                src={`https://www.google.com/maps?q=${encodeURIComponent(siteData.contact.address)}&output=embed&z=15&hl=fr`}
              />
            </div>

            <a
              href={siteData.contact.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="block text-center py-3.5 rounded-2xl text-sm font-medium tracking-wide text-offwhite bg-sage hover:bg-sage-200 transition-all duration-500"
            >
              Ouvrir dans Google Maps →
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
