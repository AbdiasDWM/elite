"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "@/context/CartContext";
import { CreditCard, Truck, CheckCircle2, ArrowRight, ArrowLeft, ShoppingBag } from "lucide-react";
import Link from "next/link";

const steps = ["Panier", "Livraison", "Paiement", "Confirmation"];

export default function CheckoutPage() {
  const { items, totalPrice, clearCart } = useCart();
  const [step, setStep] = useState(1);
  const [isOrdered, setIsOrdered] = useState(false);
  const [isLocating, setIsLocating] = useState(false);
  
  const [deliveryForm, setDeliveryForm] = useState({
    fullName: "John Doe",
    address: "",
    city: "",
    postalCode: "",
    phone: ""
  });

  const handleLocate = (e: React.MouseEvent) => {
    e.preventDefault();
    if (!navigator.geolocation) {
      alert("La géolocalisation n'est pas supportée par votre navigateur");
      return;
    }

    setIsLocating(true);
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const { latitude, longitude } = position.coords;
          const res = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`);
          const data = await res.json();
          
          if (data && data.address) {
            const addr = data.address;
            const street = `${addr.road || ''} ${addr.house_number || ''}`.trim();
            setDeliveryForm(prev => ({
              ...prev,
              address: street || data.display_name,
              city: addr.city || addr.town || addr.village || addr.municipality || '',
              postalCode: addr.postcode || ''
            }));
          }
        } catch (error) {
          console.error("Erreur de géolocalisation", error);
          alert("Impossible de récupérer l'adresse");
        } finally {
          setIsLocating(false);
        }
      },
      (error) => {
        console.error(error);
        alert("Erreur lors de la géolocalisation : " + error.message);
        setIsLocating(false);
      }
    );
  };

  if (isOrdered) {
    return (
      <div className="min-h-[100dvh] flex items-center justify-center pt-20 px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md w-full glass p-12 rounded-[3rem] text-center"
        >
          <div className="w-24 h-24 bg-green-500/20 text-green-500 rounded-full flex items-center justify-center mx-auto mb-8">
            <CheckCircle2 size={48} />
          </div>
          <h1 className="text-4xl font-black mb-4">COMMANDE PASSÉE !</h1>
          <p className="text-secondary dark:text-zinc-400 mb-10 leading-relaxed">
            Votre chef-d'œuvre culinaire est en cours de préparation. Nous vous informerons dès qu'il sera en route.
          </p>
          <Link
            href="/"
            className="block w-full bg-primary text-white py-4 rounded-2xl font-bold shadow-xl shadow-primary/20 transition-all hover:scale-[1.02]"
          >
            Retour à l'Accueil
          </Link>
        </motion.div>
      </div>
    );
  }

  if (items.length === 0 && step === 1) {
    return (
      <div className="min-h-[100dvh] flex items-center justify-center pt-20 px-6 text-center">
        <div>
          <ShoppingBag size={64} className="mx-auto mb-6 opacity-20" />
          <h2 className="text-3xl font-black mb-4">VOTRE PANIER EST VIDE</h2>
          <Link href="/menu" className="text-primary font-bold hover:underline">Explorer le Menu</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-24 min-h-[100dvh] max-w-7xl mx-auto px-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Left: Steps & Forms */}
        <div className="lg:col-span-2 space-y-8">
          {/* Progress Bar */}
          <div className="flex justify-between items-center mb-12 relative px-4">
            <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-zinc-200 dark:bg-zinc-800 -z-10" />
            {steps.map((s, i) => (
              <div key={s} className="flex flex-col items-center gap-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all ${step > i + 1 ? "bg-green-500 text-white" : step === i + 1 ? "bg-primary text-white scale-125 shadow-lg shadow-primary/30" : "bg-zinc-200 dark:bg-zinc-800"
                  }`}>
                  {step > i + 1 ? <CheckCircle2 size={16} /> : i + 1}
                </div>
                <span className="text-[10px] uppercase tracking-widest font-black opacity-50">{s}</span>
              </div>
            ))}
          </div>

          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="glass p-8 rounded-[2rem]"
              >
                <h3 className="text-2xl font-black mb-6">RÉVISEZ VOTRE PANIER</h3>
                <div className="space-y-4">
                  {items.map(item => (
                    <div key={item.id} className="flex justify-between items-center border-b border-glass-border pb-4">
                      <div>
                        <div className="font-bold">{item.name}</div>
                        <div className="text-sm opacity-50">Quantité : {item.quantity}</div>
                      </div>
                      <div className="font-black">${(item.price * item.quantity).toFixed(2)}</div>
                    </div>
                  ))}
                </div>
                <button
                  onClick={() => setStep(2)}
                  className="mt-8 w-full bg-foreground text-background py-4 rounded-xl font-bold flex items-center justify-center gap-2"
                >
                  Continuer vers la Livraison <ArrowRight size={18} />
                </button>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="glass p-8 rounded-[2rem] space-y-6"
              >
                <div className="flex items-center gap-2 mb-2">
                  <Truck className="text-primary" />
                  <h3 className="text-2xl font-black">DÉTAILS DE LIVRAISON</h3>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="col-span-2">
                    <label className="text-[10px] uppercase font-bold opacity-50 ml-2">Nom Complet</label>
                    <input 
                      type="text" 
                      className="w-full glass p-4 rounded-xl focus:ring-1 focus:ring-primary outline-none mt-1" 
                      value={deliveryForm.fullName}
                      onChange={e => setDeliveryForm(prev => ({...prev, fullName: e.target.value}))}
                    />
                  </div>
                  <div className="col-span-2">
                    <div className="flex justify-between items-center ml-2">
                      <label className="text-[10px] uppercase font-bold opacity-50">Adresse</label>
                      <button 
                        onClick={handleLocate}
                        disabled={isLocating}
                        className="text-[10px] uppercase font-bold text-primary hover:underline flex items-center gap-1 disabled:opacity-50"
                      >
                        {isLocating ? 'Localisation en cours...' : '📍 Localiser mon adresse'}
                      </button>
                    </div>
                    <input 
                      type="text" 
                      className="w-full glass p-4 rounded-xl focus:ring-1 focus:ring-primary outline-none mt-1" 
                      value={deliveryForm.address}
                      onChange={e => setDeliveryForm(prev => ({...prev, address: e.target.value}))}
                      placeholder="Ex: 123 Rue de la Gastronomie"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] uppercase font-bold opacity-50 ml-2">Ville</label>
                    <input 
                      type="text" 
                      className="w-full glass p-4 rounded-xl focus:ring-1 focus:ring-primary outline-none mt-1" 
                      value={deliveryForm.city}
                      onChange={e => setDeliveryForm(prev => ({...prev, city: e.target.value}))}
                      placeholder="Ex: Paris"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] uppercase font-bold opacity-50 ml-2">Code Postal</label>
                    <input 
                      type="text" 
                      className="w-full glass p-4 rounded-xl focus:ring-1 focus:ring-primary outline-none mt-1" 
                      value={deliveryForm.postalCode}
                      onChange={e => setDeliveryForm(prev => ({...prev, postalCode: e.target.value}))}
                      placeholder="Ex: 75001"
                    />
                  </div>
                  <div className="col-span-2">
                    <label className="text-[10px] uppercase font-bold opacity-50 ml-2">Tel: appel / whatsapp</label>
                    <input 
                      type="text" 
                      className="w-full glass p-4 rounded-xl focus:ring-1 focus:ring-primary outline-none mt-1" 
                      value={deliveryForm.phone}
                      onChange={e => setDeliveryForm(prev => ({...prev, phone: e.target.value}))}
                      placeholder="Ex: +33 6 12 34 56 78"
                    />
                  </div>
                </div>
                <div className="flex gap-4 pt-4">
                  <button onClick={() => setStep(1)} className="flex-1 glass p-4 rounded-xl font-bold flex items-center justify-center gap-2">
                    <ArrowLeft size={18} /> Retour
                  </button>
                  <button onClick={() => setStep(3)} className="flex-[2] bg-foreground text-background p-4 rounded-xl font-bold flex items-center justify-center gap-2">
                    Paiement <ArrowRight size={18} />
                  </button>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="glass p-8 rounded-[2rem] space-y-6"
              >
                <div className="flex items-center gap-2 mb-2">
                  <CreditCard className="text-primary" />
                  <h3 className="text-2xl font-black">MODE DE PAIEMENT</h3>
                </div>
                <div className="space-y-4">
                  <div className="glass p-6 rounded-2xl border-primary bg-primary/5 flex justify-between items-center ring-1 ring-primary">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-8 bg-zinc-800 rounded-md flex items-center justify-center font-bold text-[8px]">VISA</div>
                      <div>
                        <div className="font-bold">•••• •••• •••• 4242</div>
                        <div className="text-xs opacity-50">Expire 12/28</div>
                      </div>
                    </div>
                    <div className="w-5 h-5 rounded-full border-4 border-primary" />
                  </div>
                  <div className="glass p-6 rounded-2xl opacity-50 flex justify-between items-center">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-8 bg-zinc-800 rounded-md flex items-center justify-center font-bold text-[8px]">PAYPAL</div>
                      <div>
                        <div className="font-bold">hello@elitegastro.com</div>
                      </div>
                    </div>
                    <div className="w-5 h-5 rounded-full border border-glass-border" />
                  </div>
                </div>
                <div className="flex gap-4 pt-4">
                  <button onClick={() => setStep(2)} className="flex-1 glass p-4 rounded-xl font-bold flex items-center justify-center gap-2">
                    <ArrowLeft size={18} /> Retour
                  </button>
                  <button onClick={() => setStep(4)} className="flex-[2] bg-foreground text-background p-4 rounded-xl font-bold flex items-center justify-center gap-2">
                    Confirmer la Commande <ArrowRight size={18} />
                  </button>
                </div>
              </motion.div>
            )}

            {step === 4 && (
              <motion.div
                key="step4"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="glass p-8 rounded-[2rem] space-y-6"
              >
                <h3 className="text-2xl font-black text-center mb-4">CONFIRMATION FINALE</h3>
                <div className="bg-white/5 rounded-2xl p-6 space-y-4">
                  <div className="flex justify-between text-sm">
                    <span className="opacity-50">Livraison à</span>
                    <span className="font-bold">John Doe</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="opacity-50">Paiement via</span>
                    <span className="font-bold">Visa terminant par 4242</span>
                  </div>
                  <div className="flex justify-between text-sm border-t border-glass-border pt-4">
                    <span className="opacity-50">Montant Total</span>
                    <span className="font-black text-primary text-lg">${totalPrice.toFixed(2)}</span>
                  </div>
                </div>
                <div className="flex gap-4 pt-4">
                  <button onClick={() => setStep(3)} className="flex-1 glass p-4 rounded-xl font-bold flex items-center justify-center gap-2">
                    <ArrowLeft size={18} /> Retour
                  </button>
                  <button
                    onClick={() => {
                      setIsOrdered(true);
                      clearCart();
                    }}
                    className="flex-[2] bg-primary text-white p-4 rounded-xl font-bold flex items-center justify-center gap-2 shadow-xl shadow-primary/20"
                  >
                    Passer la Commande
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Right: Summary */}
        <div className="lg:col-span-1">
          <div className="glass p-8 rounded-[2rem] sticky top-32">
            <h3 className="text-xl font-black mb-6 uppercase tracking-tighter">Résumé</h3>
            <div className="space-y-4 mb-8">
              <div className="flex justify-between opacity-50 text-sm">
                <span>Articles</span>
                <span>${totalPrice.toFixed(2)}</span>
              </div>
              <div className="flex justify-between opacity-50 text-sm">
                <span>Livraison</span>
                <span className="text-green-500 font-bold uppercase">Gratuit</span>
              </div>
              <div className="flex justify-between opacity-50 text-sm">
                <span>Taxes</span>
                <span>$0.00</span>
              </div>
              <div className="flex justify-between pt-4 border-t border-glass-border">
                <span className="font-bold">Total</span>
                <span className="text-2xl font-black text-primary">${totalPrice.toFixed(2)}</span>
              </div>
            </div>

            <div className="text-[10px] text-center opacity-30 uppercase tracking-[0.2em] font-black">
              Paiement Sécurisé L'Élite Gastronomique
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
