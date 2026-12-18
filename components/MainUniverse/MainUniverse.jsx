"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Camera, ChevronDown, Gem, Heart, Images, Sparkles } from "lucide-react";
import WorldScene from "./WorldScene";

const destinations = [
  { id: "garden", label: "Garden of Memories", icon: Camera },
  { id: "universe", label: "My Universe", icon: Sparkles },
  { id: "museum", label: "Memory Museum", icon: Images },
  { id: "palace", label: "Love Palace", icon: Heart },
  { id: "treasure", label: "Treasure Room", icon: Gem },
];

export default function MainUniverse({ children }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <main className="universe-shell">
      <nav className="universe-nav" aria-label="Universe destinations">
        <button type="button" className="nav-brand" onClick={() => scrollTo("world")}>
          <span>DIVYANSHI</span>
          <small>The Universe of My Love</small>
        </button>
        <button
          type="button"
          className="nav-toggle"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((value) => !value)}
        >
          Explore
        </button>
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              className="nav-menu"
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
            >
              {destinations.map(({ id, label, icon: Icon }) => (
                <button type="button" key={id} onClick={() => scrollTo(id)}>
                  <Icon size={16} /> {label}
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <section id="world" className="world-hero">
        <div className="world-canvas"><WorldScene /></div>
        <div className="world-veil" />
        <motion.div
          className="world-copy"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1 }}
        >
          <span className="eyebrow">You unlocked a private world</span>
          <h2>Every star remembers <em>you.</em></h2>
          <p>Choose a destination and wander through the pieces of our story.</p>
        </motion.div>
        <button className="scroll-cue" type="button" onClick={() => scrollTo("garden")}>
          <span>Begin the journey</span><ChevronDown size={18} />
        </button>
      </section>
      {children}
    </main>
  );
}
