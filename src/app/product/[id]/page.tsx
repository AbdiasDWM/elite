"use client";

import React, { use } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ChevronLeft,
  Star,
  ShoppingBag,
  Clock,
  ShieldCheck,
  Heart,
} from "lucide-react";
import { motion } from "framer-motion";
import { menuItems } from "@/data/menu";
import { useCart } from "@/context/CartContext";

import { useToast } from "@/context/ToastContext";

const formatImageAlt = (name: string) => `${name} photo`;

export default function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const item = menuItems.find((i) => i.id === id);
  const { addToCart } = useCart();
  const { addToast } = useToast();
  const [qty, setQty] = React.useState(1);

  if (!item) {
    return (
      <div className="pt-32 text-center">
        <h1 className="text-4xl font-bold">Article non trouvé</h1>
        <Link
          href="/menu"
          className="text-primary hover:underline mt-4 inline-block"
        >
          Retour au Menu
        </Link>
      </div>
    );
  }

  const getType = (category: string) => {
    switch (category) {
      case "Plat":
        return "steak";
      case "Entrée":
        return "burrata";
      case "Dessert":
        return "dessert";
      case "Boisson":
        return "drink";
      default:
        return "steak";
    }
  };

  return (
    <div className="pt-32 pb-24 min-h-screen">
      <div className="max-w-7xl mx-auto px-6">
        <Link
          href="/menu"
          className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-widest opacity-50 hover:opacity-100 transition-opacity mb-8"
        >
          <ChevronLeft size={16} />
          Retour au Menu
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            className="relative"
          >
            {item.image ? (
              <div className="w-full aspect-[4/3] glass rounded-3xl overflow-hidden relative">
                <Image
                  src={item.image}
                  alt={formatImageAlt(item.name)}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                  priority
                />
              </div>
            ) : (
              <div className="w-full aspect-[4/3] glass rounded-3xl overflow-hidden flex items-center justify-center text-zinc-500">
                Image indisponible
              </div>
            )}
          </motion.div>

          {/* Details */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex flex-col"
          >
            <div className="flex items-center gap-4 mb-4">
              <span className="glass px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest text-primary">
                {item.category}
              </span>
              <div className="flex items-center gap-1">
                <Star size={14} className="text-accent fill-accent" />
                <span className="text-xs font-bold">
                  {item.rating} (120+ avis)
                </span>
              </div>
            </div>

            <h1 className="text-5xl md:text-6xl font-black tracking-tighter mb-6">
              {item.name}
            </h1>

            <p className="text-xl text-secondary dark:text-zinc-400 mb-8 leading-relaxed">
              {item.description}
            </p>

            <div className="flex items-center gap-8 mb-10 pb-10 border-b border-glass-border">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full glass flex items-center justify-center text-primary">
                  <Clock size={20} />
                </div>
                <div>
                  <div className="text-xs font-bold uppercase tracking-widest opacity-50">
                    Temps de prép
                  </div>
                  <div className="font-bold">15-20 Min</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full glass flex items-center justify-center text-primary">
                  <ShieldCheck size={20} />
                </div>
                <div>
                  <div className="text-xs font-bold uppercase tracking-widest opacity-50">
                    Qualité
                  </div>
                  <div className="font-bold">Premium</div>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between mb-10">
              <div>
                <div className="text-xs font-bold uppercase tracking-widest opacity-50 mb-1">
                  Prix
                </div>
                <div className="text-4xl font-black text-primary">
                  ${item.price}
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="flex items-center glass rounded-full p-1">
                  <button
                    onClick={() => setQty(Math.max(1, qty - 1))}
                    className="w-10 h-10 flex items-center justify-center hover:bg-white/10 rounded-full transition-colors font-bold"
                  >
                    -
                  </button>
                  <span className="w-12 text-center font-bold">{qty}</span>
                  <button
                    onClick={() => setQty(qty + 1)}
                    className="w-10 h-10 flex items-center justify-center hover:bg-white/10 rounded-full transition-colors font-bold"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>

            <div className="flex gap-4">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  if (item) {
                    addToCart(item, qty);
                    addToast(`${item.name} ajouté au panier`);
                  }
                }}
                className="flex-1 bg-primary text-white py-5 rounded-2xl font-bold flex items-center justify-center gap-3 shadow-xl shadow-primary/20"
              >
                <ShoppingBag size={20} />
                Ajouter au Panier
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-16 glass rounded-2xl flex items-center justify-center hover:bg-white/10 transition-colors"
              >
                <Heart size={20} />
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
