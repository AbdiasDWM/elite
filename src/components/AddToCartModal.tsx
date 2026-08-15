"use client";

import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { X, Plus, Minus } from "lucide-react";
import Image from "next/image";
import { MenuItem } from "@/data/menu";

export default function AddToCartModal({
  isOpen,
  onClose,
  item,
  qty,
  setQty,
  onAdd,
}: {
  isOpen: boolean;
  onClose: () => void;
  item: MenuItem | null;
  qty: number;
  setQty: (v: number) => void;
  onAdd: (item: MenuItem, qty: number) => void;
}) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const modalContent = (
    <AnimatePresence>
      {isOpen && item && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[80]"
          />

          <motion.div
            initial={{ y: 20, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 20, opacity: 0, scale: 0.98 }}
            transition={{ type: "spring", damping: 20, stiffness: 260 }}
            className="fixed z-[90] left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[92vw] max-w-xl"
          >
            <div className="glass rounded-3xl overflow-hidden border border-glass-border shadow-2xl">
              <div className="p-5 flex items-center justify-between border-b border-glass-border">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl glass overflow-hidden relative bg-background/20">
                    {item.image ? (
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-cover"
                      />
                    ) : null}
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-widest opacity-60">
                      Ajouter
                    </div>
                    <div className="font-black">{item.name}</div>
                  </div>
                </div>

                <button
                  onClick={onClose}
                  className="w-10 h-10 rounded-full hover:bg-white/10 flex items-center justify-center transition-colors"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="p-6 space-y-6 max-h-[60dvh] overflow-y-auto pb-[calc(1.5rem+env(safe-area-inset-bottom))]">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-xs font-bold uppercase tracking-widest opacity-60">
                      Quantité
                    </div>
                    <div className="text-primary font-black">${item.price}</div>
                  </div>

                  <div className="flex items-center glass rounded-full p-1">
                    <button
                      onClick={() => setQty(Math.max(1, qty - 1))}
                      className="w-10 h-10 flex items-center justify-center hover:bg-white/10 rounded-full transition-colors font-bold"
                    >
                      <Minus size={16} />
                    </button>
                    <span className="w-12 text-center font-bold">{qty}</span>
                    <button
                      onClick={() => setQty(qty + 1)}
                      className="w-10 h-10 flex items-center justify-center hover:bg-white/10 rounded-full transition-colors font-bold"
                    >
                      <Plus size={16} />
                    </button>
                  </div>
                </div>

                <div className="text-sm text-secondary dark:text-zinc-400 leading-relaxed">
                  {item.description}
                </div>

                <div className="flex gap-3">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="button"
                    onClick={onClose}
                    className="flex-1 glass py-4 rounded-2xl font-bold"
                  >
                    Continuer
                  </motion.button>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="button"
                    className="flex-1 bg-primary text-white py-4 rounded-2xl font-bold shadow-xl shadow-primary/20"
                    onClick={() => {
                      onAdd(item, qty);
                    }}
                  >
                    Ajouté
                  </motion.button>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );

  if (!mounted) return null;

  return createPortal(modalContent, document.body);
}
