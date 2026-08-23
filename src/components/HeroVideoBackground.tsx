"use client";

import { useEffect, useRef, useState } from "react";

export default function HeroVideoBackground() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const play = async () => {
      try {
        video.muted = true;
        await video.play();
        setReady(true);
      } catch {
        setReady(true);
      }
    };

    if (video.readyState >= 2) {
      void play();
    } else {
      video.addEventListener("loadeddata", play, { once: true });
    }

    return () => video.removeEventListener("loadeddata", play);
  }, []);

  return (
    <div className="hero-video-wrap" aria-hidden>
      <video
        ref={videoRef}
        className={`hero-video ${ready ? "hero-video--ready" : ""}`}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        poster="/hero/dallas-skyline-poster.jpg"
      >
        <source src="/hero/dallas-skyline.mp4" type="video/mp4" />
      </video>
      <div className="hero-video-overlay" />
    </div>
  );
}
