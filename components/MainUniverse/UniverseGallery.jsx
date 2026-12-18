"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { divyanshiPhotos } from "../../lib/content";

export default function UniverseGallery() {
  return (
    <section id="universe" className="universe-gallery section-shell">
      <div className="section-heading">
        <span>02 — Your constellation</span>
        <h2>My <em>Universe</em></h2>
        <p>Every version of you is a star I would follow forever.</p>
      </div>
      <div className="constellation">
        {divyanshiPhotos.map((photo, index) => (
          <motion.figure
            key={photo.src}
            className={`star-photo star-${index + 1}`}
            initial={{ opacity: 0, scale: 0.7 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.35 }}
          >
            <Image
              src={photo.src}
              alt={photo.alt}
              width={800}
              height={900}
              loading="lazy"
              unoptimized
            />
            <figcaption>{photo.caption}</figcaption>
          </motion.figure>
        ))}
      </div>
    </section>
  );
}
