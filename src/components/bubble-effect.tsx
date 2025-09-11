
"use client";

import { useEffect, useState } from 'react';

export function BubbleEffect() {
  const [bubbles, setBubbles] = useState<JSX.Element[]>([]);

  useEffect(() => {
    // Generate bubbles on the client side to avoid hydration errors
    const generateBubbles = () => {
        const bubbleArray: JSX.Element[] = [];
        const bubbleCount = 25; // Number of bubbles

        for (let i = 0; i < bubbleCount; i++) {
            const size = `${Math.random() * 60 + 20}px`;
            const left = `${Math.random() * 100}%`;
            const animationDuration = `${Math.random() * 10 + 5}s`;
            const animationDelay = `${Math.random() * 15}s`;

            bubbleArray.push(
                <div
                    key={i}
                    className="bubble"
                    style={{
                        width: size,
                        height: size,
                        left: left,
                        animationDuration: animationDuration,
                        animationDelay: animationDelay,
                    }}
                />
            );
        }
        setBubbles(bubbleArray);
    };

    generateBubbles();
  }, []);

  return <div className="bubble-effect">{bubbles}</div>;
}
