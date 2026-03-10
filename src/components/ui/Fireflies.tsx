"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

interface Firefly {
  id: number;
  x: number;
  y: number;
  size: number;
  duration: number;
  delay: number;
}

export const Fireflies = () => {
  const [fireflies, setFireflies] = useState<Firefly[]>([]);

  useEffect(() => {
    // Generate fireflies only on client side
    const generateFireflies = () => {
      const newFireflies: Firefly[] = Array.from({ length: 40 }).map((_, i) => ({
        id: i,
        x: Math.random() * 100, // percentage string
        y: Math.random() * 100,
        size: Math.random() * 3 + 1, // 1px to 4px
        duration: Math.random() * 5 + 5, // 5s to 10s
        delay: Math.random() * 5, // 0s to 5s
      }));
      setFireflies(newFireflies);
    };

    generateFireflies();
  }, []);

  if (fireflies.length === 0) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-10 overflow-hidden mix-blend-screen">
      {fireflies.map((firefly) => (
        <motion.div
          key={firefly.id}
          className="absolute rounded-full bg-gold-300 shadow-[0_0_8px_2px_rgba(241,213,86,0.6)]"
          style={{
            left: `${firefly.x}%`,
            top: `${firefly.y}%`,
            width: firefly.size,
            height: firefly.size,
          }}
          animate={{
            y: [0, -Math.random() * 100 - 50, 0],
            x: [0, Math.random() * 50 - 25, 0],
            opacity: [0, 1, 0.8, 0],
            scale: [0, 1, 1.5, 0],
          }}
          transition={{
            duration: firefly.duration,
            repeat: Infinity,
            delay: firefly.delay,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
};
