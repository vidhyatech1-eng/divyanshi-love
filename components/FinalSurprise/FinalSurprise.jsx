"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { loveContent, memories } from "../../lib/content";

export default function FinalSurprise() {
  return (
    <section className="final-surprise">
      <div className="final-orbit" aria-hidden="true" />
      <div className="final-stars" aria-hidden="true">
        {Array.from({ length: 28 }).map((_, index) => <i key={index} />)}
      </div>
      <motion.figure
        className="final-photo"
        initial={{ opacity: 0, scale: 0.82 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.4 }}
      >
        <Image
          src={memories[1].src}
          alt="Our favourite couple memory"
          width={800}
          height={800}
          unoptimized
        />
        <span>Our favourite memory</span>
      </motion.figure>
      <motion.div
        className="final-copy"
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
      >
        <span className="eyebrow">The end of this universe</span>
        <h2>{loveContent.finalLine}</h2>
        <p>Forever &amp; Always <b>♥</b></p>
      </motion.div>
      <div className="falling-petals" aria-hidden="true">
        {Array.from({ length: 18 }).map((_, index) => <i key={index} />)}
      </div>
    </section>
  );
}
