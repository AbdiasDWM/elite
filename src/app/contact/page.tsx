"use client";

import React from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send, MessageSquare } from "lucide-react";

export default function ContactPage() {
  return (
    <div className="pt-32 pb-24 min-h-screen">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <div>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <h1 className="text-6xl md:text-8xl font-black tracking-tighter mb-8 uppercase">
                CONTACTEZ <br />
                <span className="text-gradient">NOUS</span>
              </h1>
              <p className="text-xl text-secondary dark:text-zinc-400 max-w-md mb-12 leading-relaxed">
                Vous avez des questions sur notre menu ou un événement spécial ?
                Notre équipe de conciergerie est là pour vous aider.
              </p>

              <div className="space-y-8">
                <div className="flex items-center gap-6 group">
                  <div className="w-14 h-14 rounded-2xl glass flex items-center justify-center text-primary transition-transform group-hover:scale-110">
                    <Mail size={24} />
                  </div>
                  <div>
                    <div className="text-xs uppercase font-bold opacity-50 mb-1">Email</div>
                    <div className="text-lg font-bold">avatarnn2@gmail.com</div>
                  </div>
                </div>

                <div className="flex items-center gap-6 group">
                  <div className="w-14 h-14 rounded-2xl glass flex items-center justify-center text-primary transition-transform group-hover:scale-110">
                    <Phone size={24} />
                  </div>
                  <div>
                    <div className="text-xs uppercase font-bold opacity-50 mb-1">Appelez-nous</div>
                    <div className="text-lg font-bold">+229 01 59 84 55 35</div>
                  </div>
                </div>

                <div className="flex items-center gap-6 group">
                  <div className="w-14 h-14 rounded-2xl glass flex items-center justify-center text-primary transition-transform group-hover:scale-110">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <div className="text-xs uppercase font-bold opacity-50 mb-1">Localisation</div>
                    <div className="text-lg font-bold">Cotonou, NY</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass p-10 rounded-[3rem] shadow-2xl relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-8 opacity-5">
              <MessageSquare size={120} />
            </div>

            <h3 className="text-2xl font-black mb-8">ENVOYEZ UN MESSAGE</h3>
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="text-[10px] uppercase font-bold opacity-50 ml-2">Nom</label>
                  <input type="text" className="w-full glass p-4 rounded-2xl focus:ring-1 focus:ring-primary outline-none mt-2" placeholder="Abdias AZIFAN" />
                </div>
                <div>
                  <label className="text-[10px] uppercase font-bold opacity-50 ml-2">Email</label>
                  <input type="email" className="w-full glass p-4 rounded-2xl focus:ring-1 focus:ring-primary outline-none mt-2" placeholder="Abdias@example.com" />
                </div>
              </div>
              <div>
                <label className="text-[10px] uppercase font-bold opacity-50 ml-2">Sujet</label>
                <select className="w-full glass p-4 rounded-2xl focus:ring-1 focus:ring-primary outline-none mt-2 appearance-none">
                  <option>Demande Générale</option>
                  <option>Demande de Traiteur</option>
                  <option>Commentaires</option>
                  <option>Presse</option>
                </select>
              </div>
              <div>
                <label className="text-[10px] uppercase font-bold opacity-50 ml-2">Message</label>
                <textarea rows={4} className="w-full glass p-4 rounded-2xl focus:ring-1 focus:ring-primary outline-none mt-2 resize-none" placeholder="Dites-nous quelque chose..."></textarea>
              </div>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full bg-primary text-white py-5 rounded-2xl font-bold flex items-center justify-center gap-3 shadow-xl shadow-primary/20"
              >
                Envoyer le Message
                <Send size={20} />
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
