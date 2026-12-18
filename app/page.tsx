"use client";

import { useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import LoveVault from "../components/LoveVault/LoveVault";
import MainUniverse from "../components/MainUniverse/MainUniverse";
import MemoryGarden from "../components/MainUniverse/MemoryGarden";
import UniverseGallery from "../components/MainUniverse/UniverseGallery";
import PhotoGallery from "../components/PhotoGallery/PhotoGallery";
import LoveLetter from "../components/LoveLetter/LoveLetter";
import TreasureRoom from "../components/TreasureRoom/TreasureRoom";
import MusicPlayer from "../components/MusicPlayer/MusicPlayer";
import FinalSurprise from "../components/FinalSurprise/FinalSurprise";

export default function Home() {
  const [phase, setPhase] = useState("vault");
  const [loading, setLoading] = useState(true);
  const [selectedMemory, setSelectedMemory] = useState<{
    src: string;
    alt: string;
    caption: string;
  } | null>(null);
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1450);
    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
      touchMultiplier: 1.1,
      autoRaf: true,
    });
    lenisRef.current = lenis;
    return () => {
      clearTimeout(timer);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (phase !== "universe") return;
    const timer = setTimeout(() => lenisRef.current?.resize(), 900);
    return () => clearTimeout(timer);
  }, [phase]);

  return (
    <>
      <AnimatePresence>
        {loading && (
          <motion.div className="loading-screen" exit={{ opacity: 0 }} transition={{ duration: 0.55 }}>
            <span className="loading-heart">♥</span>
            <p>Creating your universe</p>
          </motion.div>
        )}
      </AnimatePresence>
      <AnimatePresence mode="wait">
        {phase === "vault" ? (
          <motion.div key="vault" exit={{ opacity: 0, scale: 1.08 }} transition={{ duration: 0.8 }}>
            <LoveVault onUnlock={() => setPhase("universe")} />
          </motion.div>
        ) : (
          <motion.div key="universe" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <MainUniverse>
              <MemoryGarden onOpen={setSelectedMemory} />
              <UniverseGallery />
              <PhotoGallery />
              <LoveLetter />
              <TreasureRoom />
              <FinalSurprise />
            </MainUniverse>
            <MusicPlayer />
          </motion.div>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {selectedMemory && (
          <motion.div
            className="lightbox"
            role="dialog"
            aria-modal="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedMemory(null)}
          >
            <motion.figure
              initial={{ scale: 0.86 }}
              animate={{ scale: 1 }}
              onClick={(event) => event.stopPropagation()}
            >
              <button type="button" aria-label="Close" onClick={() => setSelectedMemory(null)}><X /></button>
              <Image
                src={selectedMemory.src}
                alt={selectedMemory.alt}
                width={800}
                height={1000}
                unoptimized={selectedMemory.src.endsWith(".svg")}
              />
              <figcaption>{selectedMemory.caption}</figcaption>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
