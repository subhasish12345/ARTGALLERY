'use client';

import React, { useEffect, useRef } from 'react';

const HeroVideo: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;

    const tryPlay = () => {
      v.defaultMuted = true;
      v.muted = true;
      v.playsInline = true;
      const p = v.play();
      if (p && typeof p.catch === 'function') {
        p.catch(() => {
          // Retry once on canplay in case autoplay was blocked until metadata loaded
          const onCanPlay = () => {
            v.play().catch(() => {});
            v.removeEventListener('canplay', onCanPlay);
          };
          v.addEventListener('canplay', onCanPlay, { once: true });
        });
      }
    };

    tryPlay();

    return () => {
      // pause to free resources if component unmounts
      try {
        v.pause();
      } catch {}
    };
  }, []);

  return (
    <video
      ref={videoRef}
      loop
      muted
      playsInline
      autoPlay
      preload="auto"
      aria-hidden
      className="w-full h-full object-cover brightness-50 pointer-events-none select-none [transform:translateZ(0)]"
      poster="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw=="
    >
      <source
        src="https://assets.mixkit.co/videos/preview/mixkit-abstract-liquid-painting-34591-large.mp4"
        type="video/mp4"
      />
      Your browser does not support the video tag.
    </video>
  );
};

export default HeroVideo;
