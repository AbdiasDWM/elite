"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Star, Plus, TrendingUp } from "lucide-react";
import { motion } from "framer-motion";
import { MenuItem } from "@/data/menu";
import { useCart } from "@/context/CartContext";
import { useToast } from "@/context/ToastContext";
import AddToCartModal from "@/components/AddToCartModal";


interface MenuCardProps {
  item: MenuItem;
}

export default function MenuCard({ item }: MenuCardProps) {
  const { addToCart } = useCart();
  const { addToast } = useToast();
  const [isModalOpen, setIsModalOpen] = React.useState(false);
  const [qty, setQty] = React.useState(1);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -10 }}
      className="glass rounded-3xl overflow-hidden group flex flex-col h-full"
    >
      <Link
        href={`/product/${item.id}`}
        className="block relative h-64 w-full overflow-hidden"
      >
        {item.image ? (
          <Image
            src={item.image}
            alt={item.name}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-zinc-800 to-black flex items-center justify-center text-zinc-600 font-bold uppercase tracking-widest text-xs text-center p-4">
            {item.name}
          </div>
        )}

        {item.popular && (
          <div className="absolute top-4 left-4 glass px-3 py-1 rounded-full flex items-center gap-1.5 z-10">
            <TrendingUp size={14} className="text-primary" />
            <span className="text-[10px] font-bold uppercase tracking-wider">
              Populaire
            </span>
          </div>
        )}

        <div className="absolute top-4 right-4 glass px-2 py-1 rounded-full flex items-center gap-1 z-10">
          <Star size={12} className="text-accent fill-accent" />
          <span className="text-[10px] font-bold">{item.rating}</span>
        </div>
      </Link>

      <div className="p-6 flex flex-col flex-1">
        <div className="flex justify-between items-start mb-2">
          <Link href={`/product/${item.id}`}>
            <h3 className="text-xl font-bold tracking-tight group-hover:text-primary transition-colors">
              {item.name}
            </h3>
          </Link>
          <span className="text-xl font-black text-primary">${item.price}</span>
        </div>

        <p className="text-sm text-secondary dark:text-zinc-400 mb-6 line-clamp-2">
          {item.description}
        </p>

        <div className="mt-auto flex items-center justify-between">
          <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">
            {item.category}
          </span>

          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={(e) => {
              e.preventDefault();
              setQty(1);
              setIsModalOpen(true);
            }}
            className="w-10 h-10 rounded-full bg-foreground text-background flex items-center justify-center hover:bg-primary transition-colors"
            type="button"
          >
            <Plus size={20} />
          </motion.button>
        </div>
      </div>

      <AddToCartModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        item={item}
        qty={qty}
        setQty={setQty}
        onAdd={(item, qty) => {
          addToCart(item, qty);
          addToast("Added to cart");
          setIsModalOpen(false);
        }}
      />
    </motion.div>
  );
}
