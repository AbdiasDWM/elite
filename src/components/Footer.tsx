"use client";

import React from "react";
import Link from "next/link";
import { UtensilsCrossed, Camera, X, Video, Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-zinc-50 dark:bg-black/50 border-t border-glass-border pt-6 pb-4">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <div className="space-y-2">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white">
                <UtensilsCrossed size={16} />
              </div>
              <span className="text-lg font-bold tracking-tighter uppercase">
                L'ÉLITE <span className="text-primary">GASTRO</span>
              </span>
            </Link>
            <p className="text-xs text-secondary dark:text-zinc-400 leading-relaxed">
              Définir le standard de la livraison culinaire premium.
              L'excellence gastronomique livrée directement chez vous avec style et précision.
            </p>
            <div className="flex gap-2">
              {[Camera, X, Video].map((Icon, i) => (
                <a key={i} href="#" className="w-8 h-8 rounded-full glass flex items-center justify-center hover:bg-primary hover:text-white transition-all">
                  <Icon size={14} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-bold mb-2 uppercase tracking-widest text-xs">Contactez-nous</h4>
            <ul className="space-y-2 text-xs text-secondary dark:text-zinc-400">
              <li className="flex items-center gap-2">
                <Phone size={14} className="text-primary" />
                <span>+229 0159845535</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={14} className="text-primary" />
                <span>abdias@gmail.com</span>
              </li>
              <li className="flex items-center gap-2">
                <MapPin size={14} className="text-primary" />
                <span>123 Cotonou , Rue PK20</span>
              </li>
            </ul>
          </div>

        </div>

        <div className="pt-4 border-t border-glass-border flex flex-col md:flex-row justify-between items-center gap-2 text-[10px] font-bold uppercase tracking-widest opacity-50">
          <p>© 2026 L'Élite Gastronomique. Tous droits réservés.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-primary">Politique de Confidentialité</a>
            <a href="#" className="hover:text-primary">Conditions d'Utilisation</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
