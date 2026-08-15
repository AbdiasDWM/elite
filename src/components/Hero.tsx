"use client";

import React, { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, PerspectiveCamera, Float, useTexture } from "@react-three/drei";
import { motion } from "framer-motion";
import { ArrowRight, Star } from "lucide-react";
import Link from "next/link";

import * as THREE from "three";

function FoodModel() {
  const texture = useTexture("/image/j.png");
  texture.colorSpace = THREE.SRGBColorSpace;

  return (
    <Float speed={1.5} rotationIntensity={0.5} floatIntensity={0.5}>
      <mesh rotation={[-0.2, 0, 0]} castShadow receiveShadow>
        <circleGeometry args={[2.2, 64]} />
        <meshBasicMaterial
          map={texture}
          side={2} // DoubleSide
          transparent={true}
        />
      </mesh>
    </Float>
  );
}

export default function Hero() {
  return (
    <section className="relative min-h-[100dvh] flex items-center pt-20 overflow-hidden">
      {/* Background Decorative Circles */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative z-10"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6">
            <Star className="text-accent fill-accent" size={16} />
            <span className="text-xs font-bold uppercase tracking-widest">Gastronomie Premium</span>
          </div>

          <h1 className="text-6xl md:text-8xl font-black tracking-tighter leading-tight mb-6">
            <span className="text-gradient">CULINAIRE</span>
          </h1>

          <p className="text-lg text-secondary dark:text-zinc-400 max-w-lg mb-10 leading-relaxed">
            Découvrez la fusion entre haute technologie et arts culinaires artisanaux.
            Commandé par vous, perfectionné par nous, livré avec style.
          </p>

          <div className="flex flex-wrap gap-4">
            <Link href="/menu">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-primary text-white px-8 py-4 rounded-full font-bold flex items-center gap-2 shadow-xl shadow-primary/20 hover:bg-primary/90 transition-colors"
              >
                Commander
                <ArrowRight size={20} />
              </motion.button>
            </Link>

            <Link href="/menu">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="glass px-8 py-4 rounded-full font-bold hover:bg-white/10 transition-colors"
              >
                Explorer le Menu
              </motion.button>
            </Link>
          </div>

          <div className="mt-12 flex items-center gap-8 border-t border-glass-border pt-8">
            <div>
              <div className="text-2xl font-black">50k+</div>
              <div className="text-xs uppercase tracking-widest opacity-50">Clients Heureux</div>
            </div>
            <div>
              <div className="text-2xl font-black">4.9/5</div>
              <div className="text-xs uppercase tracking-widest opacity-50">Note</div>
            </div>
            <div>
              <div className="text-2xl font-black">20min</div>
              <div className="text-xs uppercase tracking-widest opacity-50">Livraison Rapide</div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative h-[600px] w-full"
        >
          <Canvas shadows>
            <PerspectiveCamera makeDefault position={[0, 0, 5]} fov={50} />
            <ambientLight intensity={0.5} />
            <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} castShadow />
            <pointLight position={[-10, -10, -10]} intensity={0.5} />

            <Suspense fallback={null}>
              <FoodModel />
            </Suspense>

            <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.5} />
          </Canvas>

          {/* 3D Label */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
            <div className="w-[400px] h-[400px] rounded-full border border-primary/20 animate-pulse" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
