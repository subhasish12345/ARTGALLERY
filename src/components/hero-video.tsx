
'use client';

import React, { useEffect, useRef } from 'react';

const HeroVideo: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    // Ensure the video plays on mount, especially for modern browsers with autoplay policies
    if (videoRef.current) {
      videoRef.current.defaultMuted = true;
      videoRef.current.playsInline = true;
      videoRef.current.muted = true;
      const playPromise = videoRef.current.play();
      if (playPromise !== undefined) {
        playPromise.catch((error) => {
          // Autoplay was prevented.
          console.warn('Autoplay prevented:', error);
        });
      }
    }
  }, []);

  return (
    <video
      ref={videoRef}
      loop
      muted
      playsInline
      autoPlay
      className="w-full h-full object-cover brightness-50"
    >
        <source src="https://assets.mixkit.co/videos/preview/mixkit-abstract-liquid-painting-34591-large.mp4" type="video/mp4" />
        Your browser does not support the video tag.
    </video>
  );
};

export default HeroVideo;
