"use client";

import React from "react";
import { motion } from "framer-motion";
import { UtensilsCrossed, Award, Users, Heart } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="pt-32 pb-24 min-h-screen">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-24"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6">
            <Award className="text-accent" size={16} />
            <span className="text-xs font-bold uppercase tracking-widest text-accent">L'Excellence Standard</span>
          </div>
          <h1 className="text-6xl md:text-8xl font-black tracking-tighter mb-8 uppercase">
            UN HÉRITAGE DE <br />
            <span className="text-gradient">SAVEURS</span>
          </h1>
          <p className="text-xl text-secondary dark:text-zinc-400 max-w-2xl mx-auto leading-relaxed">
            Née à l'intersection de la haute cuisine et de l'innovation numérique, 
            L'Élite Gastronomique a redéfini l'expérience de livraison pour l'épicurien moderne.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-32">
          <div className="aspect-square rounded-[3rem] glass flex items-center justify-center p-12 relative overflow-hidden">
             <div className="absolute inset-0 bg-primary/5 blur-3xl rounded-full" />
             <div className="relative z-10 text-center">
                <UtensilsCrossed size={80} className="mx-auto mb-6 text-primary" />
                <h3 className="text-3xl font-black mb-4">L'ARTISANAT</h3>
                <p className="text-sm opacity-60">Chaque plat est le résultat d'une ingénierie précise et d'un art passionné.</p>
             </div>
          </div>
          <div className="space-y-6">
            <h2 className="text-4xl font-black tracking-tighter uppercase">Notre Vision</h2>
            <p className="text-lg opacity-70 leading-relaxed">
              Nous croyons que la nourriture n'est pas seulement une subsistance, mais une expérience. 
              Notre mission est d'apporter le luxe d'un restaurant 5 étoiles directement 
              à votre porte, en préservant chaque nuance de saveur et de présentation.
            </p>
            <div className="grid grid-cols-2 gap-6 pt-8">
              <div className="glass p-6 rounded-2xl">
                <Users size={24} className="text-primary mb-4" />
                <div className="text-2xl font-black">20+</div>
                <div className="text-xs uppercase font-bold opacity-50">Maîtres Chefs</div>
              </div>
              <div className="glass p-6 rounded-2xl">
                <Heart size={24} className="text-primary mb-4" />
                <div className="text-2xl font-black">100%</div>
                <div className="text-xs uppercase font-bold opacity-50">Sources Bio</div>
              </div>
            </div>
          </div>
        </div>

        <section className="glass rounded-[4rem] p-12 md:p-24 text-center overflow-hidden relative">
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-primary/5 to-transparent pointer-events-none" />
          <h2 className="text-4xl md:text-6xl font-black mb-8 relative z-10">REJOIGNEZ L'ÉLITE</h2>
          <p className="text-xl opacity-60 mb-12 max-w-xl mx-auto relative z-10">
            Découvrez un monde où la gastronomie n'a pas de frontières. 
            Découvrez le futur du dîner dès aujourd'hui.
          </p>
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-foreground text-background px-12 py-5 rounded-full font-bold relative z-10"
          >
            Explorer le Menu
          </motion.button>
        </section>
      </div>
    </div>
  );
}
