"use client";

import React, { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { 
  OrbitControls, 
  PerspectiveCamera, 
  Float, 
  MeshDistortMaterial, 
  ContactShadows,
  Environment
} from "@react-three/drei";

interface ProductViewerProps {
  color?: string;
  type?: "steak" | "salmon" | "burrata" | "risotto" | "dessert" | "drink";
}

function ProductModel({ color = "#f97316", type = "steak" }: ProductViewerProps) {
  return (
    <Float speed={1.5} rotationIntensity={0.5} floatIntensity={0.5}>
      <mesh castShadow receiveShadow>
        {type === "steak" && <boxGeometry args={[2, 0.5, 1.2]} />}
        {type === "salmon" && <capsuleGeometry args={[0.4, 1.5, 4, 16]} />}
        {type === "burrata" && <sphereGeometry args={[1, 32, 32]} />}
        {type === "risotto" && <cylinderGeometry args={[1.2, 1, 0.4, 32]} />}
        {type === "dessert" && <coneGeometry args={[0.8, 1.2, 32]} />}
        {type === "drink" && <cylinderGeometry args={[0.5, 0.4, 1.8, 32]} />}
        
        <MeshDistortMaterial
          color={color}
          speed={type === "drink" ? 1 : 2}
          distort={type === "burrata" ? 0.3 : 0.1}
          radius={1}
        />
      </mesh>
    </Float>
  );
}

export default function ProductViewer({ color, type }: ProductViewerProps) {
  return (
    <div className="w-full h-full min-h-[400px] glass rounded-3xl overflow-hidden relative">
      <Canvas shadows>
        <PerspectiveCamera makeDefault position={[0, 0, 4]} fov={50} />
        <ambientLight intensity={0.5} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} castShadow />
        <pointLight position={[-10, -10, -10]} intensity={0.5} />
        
        <Suspense fallback={null}>
          <ProductModel color={color} type={type} />
          <ContactShadows 
            position={[0, -1.5, 0]} 
            opacity={0.4} 
            scale={10} 
            blur={2.5} 
            far={4} 
          />
          <Environment preset="city" />
        </Suspense>
        
        <OrbitControls enableZoom={false} />
      </Canvas>
      
      <div className="absolute bottom-6 left-6 pointer-events-none">
        <span className="text-[10px] font-bold uppercase tracking-[0.2em] opacity-30">
          Interactive 3D View
        </span>
      </div>
    </div>
  );
}
