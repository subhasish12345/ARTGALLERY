'use client';

import React, { useEffect, useRef } from 'react';

const HeroVideo: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;

    // Set attributes programmatically to be safe
    v.defaultMuted = true;
    v.muted = true;
    v.playsInline = true;
    v.loop = true;
    v.autoplay = true;

    const promise = v.play();
    if (promise !== undefined) {
      promise.catch(error => {
        // Autoplay was prevented.
        console.warn("Video autoplay was prevented:", error);
        // We can try to play again once the user interacts with the page,
        // but for a background video, being silent is often the best approach.
      });
    }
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
      crossOrigin="anonymous"
      controlsList="nodownload noplaybackrate noremoteplayback"
      disablePictureInPicture
    >
      <source
        src="https://cdn.pixabay.com/video/2024/05/27/211515_large.mp4"
        type="video/mp4"
      />
      Your browser does not support the video tag.
    </video>
  );
};

export default HeroVideo;
