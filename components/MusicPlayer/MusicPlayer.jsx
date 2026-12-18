"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";

export default function MusicPlayer() {
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [volume, setVolume] = useState(0.35);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = volume;
    audio.muted = muted;
  }, [volume, muted]);

  useEffect(() => {
    const startMusic = () => {
      const audio = audioRef.current;
      if (!audio || playing) return;
      audio.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
      window.removeEventListener("pointerdown", startMusic);
      window.removeEventListener("keydown", startMusic);
    };
    window.addEventListener("pointerdown", startMusic, { once: true });
    window.addEventListener("keydown", startMusic, { once: true });
    return () => {
      window.removeEventListener("pointerdown", startMusic);
      window.removeEventListener("keydown", startMusic);
    };
  }, [playing]);

  const toggle = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) {
      audio.pause();
      setPlaying(false);
    } else {
      try {
        await audio.play();
        setPlaying(true);
      } catch {
        setPlaying(false);
      }
    }
  };

  return (
    <aside className="music-player" aria-label="Music player">
      <audio ref={audioRef} loop preload="none" src="/music/romantic-theme.wav" />
      <button type="button" onClick={toggle} aria-label={playing ? "Pause music" : "Play music"}>
        {playing ? <Pause size={16} /> : <Play size={16} />}
      </button>
      <button type="button" onClick={() => setMuted((value) => !value)} aria-label="Mute music">
        {muted ? <VolumeX size={16} /> : <Volume2 size={16} />}
      </button>
      <input
        type="range"
        min="0"
        max="1"
        step="0.05"
        value={volume}
        aria-label="Music volume"
        onChange={(event) => setVolume(Number(event.target.value))}
      />
    </aside>
  );
}
