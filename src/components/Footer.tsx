"use client";

import { siteData } from "@/data/siteData";

export default function Footer() {
  return (
    <footer className="relative bg-charcoal text-offwhite/60">
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal-300 to-charcoal" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3">
              <img src="/images/logo-bk.png" alt="BOUKHARI HOME" className="h-10 w-auto object-contain brightness-0 invert" />
              <span className="text-2xl font-semibold tracking-wide text-offwhite">
                BOUKHARI <span className="text-sage-100">HOME</span>
              </span>
            </div>
            <p className="mt-4 text-sm text-offwhite/40 max-w-md leading-relaxed font-light">
              Design d&apos;intérieur contemporain à Tétouan. Nous créons des espaces qui allient élégance, fonctionnalité et sérénité.
            </p>
          </div>

          <div>
            <h4 className="text-xs tracking-[0.25em] uppercase text-offwhite/50 font-medium mb-5">Contact</h4>
            <div className="space-y-3 text-sm">
              <p className="text-offwhite/40">{siteData.contact.address}</p>
              <a href={`tel:${siteData.contact.phone}`} className="block text-offwhite/60 hover:text-sage-100 transition-colors">
                {siteData.contact.phone}
              </a>
              <a href={`mailto:${siteData.contact.email}`} className="block text-offwhite/60 hover:text-sage-100 transition-colors break-all">
                {siteData.contact.email}
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-xs tracking-[0.25em] uppercase text-offwhite/50 font-medium mb-5">Suivez-nous</h4>
            <div className="space-y-3 text-sm">
              <a href={siteData.contact.facebook} target="_blank" rel="noopener noreferrer" className="block text-offwhite/60 hover:text-sage-100 transition-colors">
                Facebook
              </a>
              <p className="text-offwhite/30 text-xs">Instagram (bientôt)</p>
            </div>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-offwhite/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-offwhite/30">
          <p>© {new Date().getFullYear()} BOUKHARI HOME. Tous droits réservés.</p>
          <p>Conçu avec soin à Tétouan, Maroc</p>
        </div>
      </div>
    </footer>
  );
}
