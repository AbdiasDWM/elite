"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ShoppingBag, Trash2, Plus, Minus, ArrowRight } from "lucide-react";
import { useCart } from "@/context/CartContext";
import Link from "next/link";

interface CartSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CartSidebar({ isOpen, onClose }: CartSidebarProps) {
  const { items, removeFromCart, updateQuantity, totalPrice, totalItems } = useCart();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[60]"
          />

          {/* Sidebar */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-[100dvh] w-full max-w-md bg-background/80 backdrop-blur-xl border-l border-glass-border z-[70] flex flex-col shadow-2xl pb-[env(safe-area-inset-bottom)]"
          >
            <div className="p-6 border-b border-glass-border flex items-center justify-between">
              <div className="flex items-center gap-3">
                <ShoppingBag size={24} className="text-primary" />
                <h2 className="text-2xl font-black tracking-tight uppercase">VOTRE PANIER</h2>
                <span className="glass px-2 py-0.5 rounded-full text-[10px] font-bold">
                  {totalItems}
                </span>
              </div>
              <button
                onClick={onClose}
                className="w-10 h-10 rounded-full hover:bg-white/10 flex items-center justify-center transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center opacity-30">
                  <ShoppingBag size={64} className="mb-4" />
                  <p className="text-xl font-bold uppercase tracking-widest">Le panier est vide</p>
                </div>
              ) : (
                items.map((item) => (
                  <motion.div
                    layout
                    key={item.id}
                    className="flex gap-4 items-center group"
                  >
                    <div className="w-20 h-20 rounded-2xl glass flex items-center justify-center text-[10px] font-bold text-center p-2 uppercase tracking-tighter">
                      {item.name}
                    </div>
                    
                    <div className="flex-1">
                      <h4 className="font-bold mb-1">{item.name}</h4>
                      <div className="text-primary font-black">${item.price}</div>
                    </div>

                    <div className="flex flex-col items-end gap-2">
                      <div className="flex items-center glass rounded-full p-1">
                        <button 
                          onClick={() => updateQuantity(item.id, -1)}
                          className="w-8 h-8 flex items-center justify-center hover:bg-white/10 rounded-full transition-colors"
                        >
                          <Minus size={14} />
                        </button>
                        <span className="w-8 text-center text-sm font-bold">{item.quantity}</span>
                        <button 
                          onClick={() => updateQuantity(item.id, 1)}
                          className="w-8 h-8 flex items-center justify-center hover:bg-white/10 rounded-full transition-colors"
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                      <button 
                        onClick={() => removeFromCart(item.id)}
                        className="text-xs text-red-500 hover:underline flex items-center gap-1 font-medium"
                      >
                        <Trash2 size={12} />
                        Supprimer
                      </button>
                    </div>
                  </motion.div>
                ))
              )}
            </div>

            <div className="p-8 border-t border-glass-border bg-white/5">
              <div className="flex items-center justify-between mb-2">
                <span className="text-secondary font-medium">Sous-total</span>
                <span className="font-bold">${totalPrice.toFixed(2)}</span>
              </div>
              <div className="flex items-center justify-between mb-8">
                <span className="text-secondary font-medium">Livraison</span>
                <span className="text-green-500 font-bold uppercase text-xs tracking-widest">Gratuit</span>
              </div>
              
              <div className="flex items-center justify-between mb-8 pt-4 border-t border-glass-border">
                <span className="text-xl font-bold">Total</span>
                <span className="text-3xl font-black text-primary">${totalPrice.toFixed(2)}</span>
              </div>

              <Link href="/checkout" onClick={onClose} className="block w-full">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  disabled={items.length === 0}
                  className="w-full bg-foreground text-background py-5 rounded-2xl font-bold flex items-center justify-center gap-3 shadow-xl disabled:opacity-50"
                >
                  Commander
                  <ArrowRight size={20} />
                </motion.button>
              </Link>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
