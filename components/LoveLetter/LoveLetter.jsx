"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { loveContent } from "../../lib/content";

export default function LoveLetter() {
  const [opened, setOpened] = useState(false);
  const [typed, setTyped] = useState("");

  useEffect(() => {
    if (!opened) return;
    let index = 0;
    const timer = setInterval(() => {
      index += 1;
      setTyped(loveContent.letter.slice(0, index));
      if (index >= loveContent.letter.length) clearInterval(timer);
    }, 28);
    return () => clearInterval(timer);
  }, [opened]);

  return (
    <section id="palace" className="love-palace section-shell">
      <div className="section-heading">
        <span>04 — The Love Palace</span>
        <h2>A letter written <em>for you</em></h2>
        <p>Some words become more beautiful when they are opened slowly.</p>
      </div>
      <div className={`letter-stage ${opened ? "letter-open" : ""}`}>
        <button
          type="button"
          className="envelope"
          aria-label={opened ? "Love letter opened" : "Open the love letter"}
          onClick={() => setOpened(true)}
        >
          <span className="envelope-back" />
          <span className="envelope-letter">
            <span className="letter-copy">{typed}</span>
          </span>
          <span className="envelope-flap" />
          <span className="envelope-front" />
          <span className="wax-seal">D</span>
        </button>
        {!opened && <p className="letter-instruction">Touch the seal to open</p>}
      </div>
      {opened && (
        <motion.p
          className="letter-signature"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.2 }}
        >
          Always yours, with all my heart.
        </motion.p>
      )}
    </section>
  );
}
