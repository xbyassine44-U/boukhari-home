"use client";

import { motion } from "framer-motion";
import { siteData } from "@/data/siteData";

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0 aurora-glow" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(138,154,123,0.15)_0%,transparent_50%),radial-gradient(ellipse_at_bottom_left,rgba(180,196,168,0.1)_0%,transparent_50%)]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 lg:py-40 w-full">
        <div className="max-w-3xl">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="inline-block text-xs tracking-[0.3em] uppercase text-sage-200 mb-6 font-medium"
          >
            {siteData.slogan}
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" }}
            className="text-4xl sm:text-5xl lg:text-7xl font-semibold leading-[1.05] tracking-tight text-charcoal"
          >
            <span className="block">Cuisines Équipées</span>
            <span className="block text-sage text-3xl sm:text-4xl lg:text-5xl mt-2 font-light">
              Design & Installation — Tétouan
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
            className="mt-6 text-lg lg:text-xl text-charcoal/60 max-w-xl leading-relaxed font-light"
          >
            {siteData.description}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45, ease: "easeOut" }}
            className="mt-10 flex flex-wrap gap-4"
          >
            <a href="#services" className="btn-primary">
              Nos Services
            </a>
            <a
              href="#contact"
              className="inline-block px-8 py-4 rounded-2xl border border-sage/30 text-sage-200 font-medium text-sm tracking-wide hover:border-sage/60 hover:bg-sage/5 transition-all duration-500"
            >
              Nous Contacter
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, delay: 0.8 }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2"
        >
          <div className="w-6 h-10 rounded-full border-2 border-sage/30 flex items-start justify-center p-1.5">
            <div className="w-1.5 h-3 rounded-full bg-sage/60 animate-bounce" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
