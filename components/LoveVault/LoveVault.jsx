"use client";

import dynamic from "next/dynamic";
import { Canvas } from "@react-three/fiber";
import { Float, Sparkles } from "@react-three/drei";
import { motion } from "framer-motion";
import { useState, useSyncExternalStore } from "react";
import CrystalHeart from "./CrystalHeart";
import GalaxyBackground from "./GalaxyBackground";
import PinKeypad from "./PinKeypad";

const SceneFallback = dynamic(() => import("../SceneFallback"), { ssr: false });
const subscribe = () => () => {};

export default function LoveVault({ onUnlock }) {
  const [success, setSuccess] = useState(false);
  const mounted = useSyncExternalStore(subscribe, () => true, () => false);

  const unlock = () => {
    setSuccess(true);
    setTimeout(onUnlock, 1450);
  };

  return (
    <section className={`love-vault ${success ? "vault-success" : ""}`}>
      <div className="vault-aurora" />
      <div className="vault-canvas">
        {!mounted ? (
          <SceneFallback title="Opening your secret universe" />
        ) : (
          <Canvas
            dpr={[1, 1.5]}
            camera={{ position: [0, 0, 6.5], fov: 45 }}
            gl={{ antialias: true, alpha: true }}
          >
            <ambientLight intensity={0.45} color="#f7d7ff" />
            <directionalLight position={[4, 5, 5]} intensity={2.2} color="#fff1fa" />
            <pointLight position={[-4, -2, 3]} intensity={3} color="#8c55ff" />
            <GalaxyBackground />
            <Float speed={1.3} rotationIntensity={0.22} floatIntensity={0.7}>
              <CrystalHeart success={success} />
            </Float>
            <Sparkles count={100} scale={[7, 5, 5]} size={2.2} speed={0.35} color="#ffc8e5" />
          </Canvas>
        )}
      </div>
      <motion.div
        className="vault-copy"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.1 }}
      >
        <span className="eyebrow">A private universe for</span>
        <h1>Welcome, <em>Divyanshi</em></h1>
        <p>Your Secret Universe Awaits</p>
      </motion.div>
      <motion.div
        className="vault-entry"
        initial={{ opacity: 0, y: 26 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.9 }}
      >
        <span>Enter your special code</span>
        <PinKeypad onSuccess={unlock} />
      </motion.div>
      <div className="vault-petals" aria-hidden="true">
        {Array.from({ length: 9 }).map((_, index) => (
          <i key={index} style={{ "--i": index }} />
        ))}
      </div>
    </section>
  );
}
