"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { siteData } from "@/data/siteData";

const gradientPairs = [
  "from-sage-100/40 to-aurora/30",
  "from-sage/20 to-sage-100/30",
  "from-aurora/50 to-offwhite-200/30",
  "from-sage-100/30 to-sage/15",
  "from-offwhite-200/40 to-sage-100/25",
  "from-sage/15 to-aurora/40",
];

const sizes = [
  "col-span-1 row-span-1",
  "col-span-1 row-span-2",
  "col-span-2 row-span-1",
  "col-span-1 row-span-1",
  "col-span-2 row-span-2",
  "col-span-1 row-span-1",
];

export default function VideoGallery() {
  const [selected, setSelected] = useState<number | null>(null);
  const [activeTab, setActiveTab] = useState<"videos" | "photos">("videos");

  return (
    <section id="videos" className="relative py-28 lg:py-40">
      <div className="absolute inset-0 bg-gradient-to-b from-offwhite via-offwhite-200/40 to-offwhite" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="text-xs tracking-[0.3em] uppercase text-sage-200 font-medium">
            — Réalisations —
          </span>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-semibold mt-5 mb-5 text-charcoal tracking-tight">
            Explorez nos <span className="text-sage">projets</span>
          </h2>
          <div className="flex items-center justify-center gap-4 mt-6">
            <button
              onClick={() => setActiveTab("videos")}
              className={`px-6 py-2.5 rounded-2xl text-sm font-medium tracking-wide transition-all duration-300 ${
                activeTab === "videos"
                  ? "bg-sage text-offwhite shadow-lg shadow-sage/20"
                  : "bg-white/60 text-charcoal/50 border border-sage/10 hover:border-sage/30"
              }`}
            >
              Vidéos
            </button>
            <button
              onClick={() => setActiveTab("photos")}
              className={`px-6 py-2.5 rounded-2xl text-sm font-medium tracking-wide transition-all duration-300 ${
                activeTab === "photos"
                  ? "bg-sage text-offwhite shadow-lg shadow-sage/20"
                  : "bg-white/60 text-charcoal/50 border border-sage/10 hover:border-sage/30"
              }`}
            >
              Photos
            </button>
          </div>
        </motion.div>

        <AnimatePresence mode="wait">
          {activeTab === "videos" ? (
            <motion.div
              key="videos"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 auto-rows-[180px] sm:auto-rows-[220px] lg:auto-rows-[260px]"
            >
              {siteData.videos.map((v, i) => (
                <motion.button
                  key={v.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.06 }}
                  onClick={() => setSelected(i)}
                  className={`group relative overflow-hidden rounded-3xl ${sizes[i % sizes.length]} eco-card p-0 border-0 cursor-pointer text-left`}
                >
                  {v.src ? (
                    <>
                      <video
                        autoPlay
                        muted
                        loop
                        playsInline
                        className="absolute inset-0 w-full h-full object-cover transition-all duration-700 group-hover:scale-110"
                      >
                        <source src={v.src} type="video/mp4" />
                      </video>
                      <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 via-transparent to-transparent" />
                    </>
                  ) : (
                    <>
                      <div className={`absolute inset-0 bg-gradient-to-br ${gradientPairs[i % gradientPairs.length]} transition-all duration-700 group-hover:scale-110`} />
                      <div className="absolute inset-0 bg-gradient-to-t from-charcoal/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    </>
                  )}

                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-16 h-16 rounded-full bg-white/80 backdrop-blur flex items-center justify-center transition-all duration-500 group-hover:scale-110 group-hover:bg-white shadow-lg">
                      <span className="text-sage-200 text-xl ml-1">▶</span>
                    </div>
                  </div>

                  <div className="absolute bottom-0 left-0 right-0 p-5">
                    <span className="block text-sm font-medium text-white">
                      {v.title}
                    </span>
                    <div className="flex items-center gap-3 mt-1.5">
                      <span className="text-xs text-white/60">{v.category}</span>
                      <span className="text-xs text-white/40">{v.duration}</span>
                    </div>
                  </div>
                </motion.button>
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="photos"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="grid grid-cols-2 md:grid-cols-3 gap-4 auto-rows-[200px] sm:auto-rows-[250px] lg:auto-rows-[300px]"
            >
              {siteData.gallery.map((img, i) => (
                <motion.button
                  key={i}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.06 }}
                  onClick={() => setSelected(i)}
                  className={`group relative overflow-hidden rounded-3xl ${sizes[i % sizes.length]} eco-card p-0 border-0 cursor-pointer`}
                >
                  <img
                    src={img.src}
                    alt={img.title}
                    className="absolute inset-0 w-full h-full object-cover transition-all duration-700 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="absolute bottom-0 left-0 right-0 p-5 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    <span className="block text-sm font-medium text-white">{img.title}</span>
                    <span className="text-xs text-white/60 mt-1 block">{img.category}</span>
                  </div>
                </motion.button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {selected !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/70 backdrop-blur-sm p-4"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              transition={{ duration: 0.4 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full rounded-3xl overflow-hidden eco-card p-0 border-0"
              style={{ aspectRatio: activeTab === "videos" ? "16/9" : "auto" }}
            >
              {activeTab === "videos" ? (
                <div className="w-full bg-charcoal">
                  {siteData.videos[selected].src ? (
                    <video
                      controls
                      autoPlay
                      className="w-full max-h-[80vh] object-contain"
                    >
                      <source src={siteData.videos[selected].src} type="video/mp4" />
                    </video>
                  ) : (
                    <div className={`w-full aspect-video flex flex-col items-center justify-center bg-gradient-to-br ${gradientPairs[selected % gradientPairs.length]}`}>
                      <div className="w-20 h-20 rounded-full bg-white/90 backdrop-blur flex items-center justify-center shadow-xl mb-6">
                        <span className="text-sage-200 text-3xl ml-1.5">▶</span>
                      </div>
                      <h3 className="text-2xl font-semibold text-charcoal mb-1">{siteData.videos[selected].title}</h3>
                      <p className="text-charcoal/50 font-light">{siteData.videos[selected].category} · {siteData.videos[selected].duration}</p>
                    </div>
                  )}
                </div>
              ) : (
                <img
                  src={siteData.gallery[selected].src}
                  alt={siteData.gallery[selected].title}
                  className="w-full max-h-[80vh] object-contain bg-charcoal/10"
                />
              )}
              <div className="absolute bottom-0 left-0 right-0 p-5 bg-gradient-to-t from-charcoal/50 to-transparent">
                <h3 className="text-lg font-medium text-white">
                  {activeTab === "videos" ? siteData.videos[selected].title : siteData.gallery[selected].title}
                </h3>
                <p className="text-sm text-white/60">
                  {activeTab === "videos"
                    ? `${siteData.videos[selected].category} · ${siteData.videos[selected].duration}`
                    : siteData.gallery[selected].category}
                </p>
              </div>
              <button
                onClick={() => setSelected(null)}
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/80 backdrop-blur flex items-center justify-center text-charcoal/60 hover:bg-white transition-all z-20"
              >
                ✕
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
