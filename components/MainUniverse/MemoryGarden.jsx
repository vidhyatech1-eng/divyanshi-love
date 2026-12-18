"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { memories } from "../../lib/content";

export default function MemoryGarden({ onOpen }) {
  return (
    <section id="garden" className="memory-garden section-shell">
      <div className="section-heading">
        <span>01 — The garden</span>
        <h2>Garden of <em>Memories</em></h2>
        <p>Every photograph is a flower we planted together.</p>
      </div>
      <div className="garden-grid">
        {memories.map((memory, index) => (
          <motion.button
            type="button"
            className={`memory-frame frame-${index + 1}`}
            key={memory.src}
            onClick={() => onOpen(memory)}
            whileHover={{ y: -10, rotate: index % 2 ? 2 : -2 }}
            transition={{ type: "spring", stiffness: 180 }}
          >
            <Image
              src={memory.src}
              alt={memory.alt}
              width={800}
              height={1000}
              loading="lazy"
              unoptimized
            />
            <span>{memory.caption}</span>
          </motion.button>
        ))}
      </div>
    </section>
  );
}
