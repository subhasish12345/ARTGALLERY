
"use client";

import { useEffect, useState } from 'react';

export function RainEffect() {
  const [raindrops, setRaindrops] = useState<JSX.Element[]>([]);

  useEffect(() => {
    // Generate raindrops on the client side to avoid hydration errors
    const generateRaindrops = () => {
        const drops: JSX.Element[] = [];
        const numDrops = 100;

        for (let i = 0; i < numDrops; i++) {
            const left = Math.random() * 100;
            const animationDuration = `${0.5 + Math.random() * 0.5}s`;
            const animationDelay = `${Math.random() * 5}s`;

            drops.push(
                <div
                    key={i}
                    className="raindrop"
                    style={{
                        left: `${left}%`,
                        animationDuration: animationDuration,
                        animationDelay: animationDelay,
                    }}
                />
            );
        }
        setRaindrops(drops);
    };

    generateRaindrops();
  }, []);

  return <div className="rain-effect">{raindrops}</div>;
}
