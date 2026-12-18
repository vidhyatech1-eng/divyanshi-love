"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { gifts } from "../../lib/content";

const particlePositions = Array.from({ length: 26 }, (_, index) => ({
  x: Math.sin(index * 2.17) * (90 + (index % 5) * 18),
  y: Math.cos(index * 1.73) * (65 + (index % 4) * 22),
  rotate: (index % 2 ? 1 : -1) * (35 + (index % 7) * 16),
  delay: (index % 6) * 0.035,
}));

function GiftBurst({ giftIndex }) {
  return (
    <div className={`gift-burst gift-burst-${giftIndex + 1}`} aria-hidden="true">
      {particlePositions.map((particle, index) => (
        <motion.span
          key={index}
          initial={{ opacity: 0, x: 0, y: 0, scale: 0.25, rotate: 0 }}
          animate={{
            opacity: [0, 1, 1, 0],
            x: particle.x,
            y: particle.y,
            scale: [0.25, 1.15, 0.9, 0],
            rotate: particle.rotate,
          }}
          transition={{
            duration: 1.25,
            delay: particle.delay,
            ease: [0.16, 1, 0.3, 1],
          }}
        >
          {index % 4 === 0 ? "✦" : "♥"}
        </motion.span>
      ))}
    </div>
  );
}

export default function TreasureRoom() {
  const [openGift, setOpenGift] = useState(null);
  const [burstId, setBurstId] = useState(0);

  const open = (index) => {
    setOpenGift(index);
    setBurstId((value) => value + 1);
  };

  return (
    <section id="treasure" className="treasure-room section-shell">
      <div className="section-heading">
        <span>05 — The Treasure Room</span>
        <h2>Three little <em>surprises</em></h2>
        <p>Each box keeps a piece of my heart. Choose one to discover it.</p>
      </div>
      <div className="gift-grid">
        {gifts.map((gift, index) => (
          <button
            type="button"
            className={`gift-box gift-${index + 1} ${openGift === index ? "gift-open" : ""}`}
            key={gift.title}
            onClick={() => open(index)}
          >
            <span className="gift-lid"><i /></span>
            <span className="gift-body"><i /></span>
            <span className="gift-glow" />
            <span className="gift-number">0{index + 1}</span>
          </button>
        ))}
      </div>
      {openGift !== null && <GiftBurst key={burstId} giftIndex={openGift} />}
      <AnimatePresence mode="wait">
        {openGift !== null && (
          <motion.article
            className="gift-reveal"
            key={openGift}
            initial={{ opacity: 0, y: 24, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12 }}
          >
            <span>{gifts[openGift].label}</span>
            <h3>{gifts[openGift].title}</h3>
            {gifts[openGift].kind === "letter" && (
              <div className="gift-letter">
                <b>♥</b>
                <p>{gifts[openGift].message}</p>
              </div>
            )}
            {gifts[openGift].kind === "photo" && (
              <div className="gift-photo">
                <Image
                  src={gifts[openGift].image}
                  alt="A treasured memory"
                  width={800}
                  height={1000}
                  unoptimized
                />
                <p>{gifts[openGift].message}</p>
              </div>
            )}
            {gifts[openGift].kind === "promise" && (
              <div className="gift-promise">
                <div className="promise-orbit"><span>∞</span></div>
                <p>{gifts[openGift].message}</p>
                <strong>Forever &amp; Always</strong>
              </div>
            )}
          </motion.article>
        )}
      </AnimatePresence>
    </section>
  );
}
