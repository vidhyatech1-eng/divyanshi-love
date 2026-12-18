"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { X } from "lucide-react";
import { divyanshiPhotos, memories, memoryVideos } from "../../lib/content";

function MemoryVideo({ item, controls = false, autoPlay = false }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return <span className="video-fallback">This video cannot be played by this browser.</span>;
  }

  return (
    <video
      aria-label={item.alt}
      muted
      loop
      controls={controls}
      autoPlay={autoPlay}
      playsInline
      preload="metadata"
      onError={() => setFailed(true)}
      onMouseEnter={(event) => {
        if (controls) return;
        event.currentTarget.play().catch(() => setFailed(true));
      }}
      onMouseLeave={(event) => {
        if (!controls) event.currentTarget.pause();
      }}
    >
      <source src={item.webmSrc} type='video/webm; codecs="vp8"' />
      <source src={item.src} type='video/mp4; codecs="avc1.42E01E"' />
    </video>
  );
}

export default function PhotoGallery() {
  const [selected, setSelected] = useState(null);
  const mediaItems = [...memories, ...divyanshiPhotos, ...memoryVideos];

  return (
    <section id="museum" className="photo-gallery section-shell">
      <div className="section-heading editorial">
        <span>03 — The archive</span>
        <h2>Our Memory <em>Museum</em></h2>
        <p>Move through the moments that made us, one frame at a time.</p>
      </div>
      <div className="gallery-masonry">
        {mediaItems.map((photo, index) => (
          <motion.button
            type="button"
            key={photo.src}
            className={`gallery-item item-${index % 4}`}
            onClick={() => setSelected(photo)}
            whileHover={{ scale: 1.025 }}
          >
            {photo.type === "video" ? (
              <MemoryVideo item={photo} />
            ) : (
              <Image
                src={photo.src}
                alt={photo.alt}
                width={800}
                height={1000}
                loading="lazy"
                unoptimized
              />
            )}
            <span>{photo.caption}</span>
          </motion.button>
        ))}
      </div>
      <AnimatePresence>
        {selected && (
          <motion.div
            className="lightbox"
            role="dialog"
            aria-modal="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
          >
            <motion.figure
              initial={{ scale: 0.86, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.86, y: 30 }}
              onClick={(event) => event.stopPropagation()}
            >
              <button type="button" aria-label="Close" onClick={() => setSelected(null)}>
                <X />
              </button>
              {selected.type === "video" ? (
                <MemoryVideo key={selected.src} item={selected} controls autoPlay />
              ) : (
                <Image
                  src={selected.src}
                  alt={selected.alt}
                  width={800}
                  height={1000}
                  unoptimized
                />
              )}
              <figcaption>{selected.caption}</figcaption>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
