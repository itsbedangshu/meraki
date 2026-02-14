"use client";

import React, { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

interface Petal {
    id: number;
    x: number;
    y: number;
    size: number;
    rotation: number;
    duration: number;
    delay: number;
    type: number;
    sway: number;
}

interface SakuraCanvasProps {
    count?: number;
    zIndex?: number;
    className?: string;
}

const SakuraCanvas: React.FC<SakuraCanvasProps> = ({
    count = 25,
    zIndex = 1,
    className = "fixed inset-0"
}) => {
    const [petals, setPetals] = useState<Petal[]>([]);
    const shouldReduceMotion = useReducedMotion();

    useEffect(() => {
        if (shouldReduceMotion) return;

        const newPetals: Petal[] = Array.from({ length: count }).map((_, i) => ({
            id: i,
            x: Math.random() * 100, // percentage
            y: -20 - Math.random() * 20, // start above screen
            size: 8 + Math.random() * 12,
            rotation: Math.random() * 360,
            duration: 8 + Math.random() * 12,
            delay: Math.random() * 10,
            type: Math.floor(Math.random() * 3),
            sway: Math.random() * 20 - 10, // horizontal drift
        }));

        setPetals(newPetals);
    }, [shouldReduceMotion, count]);

    if (shouldReduceMotion) return null;

    return (
        <div className={`${className} pointer-events-none overflow-hidden`} style={{ zIndex }}>
            {petals.map((petal) => (
                <motion.div
                    key={petal.id}
                    initial={{
                        x: `${petal.x}vw`,
                        y: `${petal.y}vh`,
                        rotate: petal.rotation,
                        opacity: 0,
                    }}
                    animate={{
                        x: [`${petal.x}vw`, `${petal.x + petal.sway}vw`],
                        y: ["-10vh", "110vh"],
                        rotate: petal.rotation + 720,
                        opacity: [0, 0.8, 0.8, 0],
                    }}
                    transition={{
                        duration: petal.duration,
                        repeat: Infinity,
                        delay: petal.delay,
                        ease: "linear",
                    }}
                    className="absolute"
                    style={{ width: petal.size, height: petal.size, willChange: "transform" }}
                >
                    <svg
                        viewBox="0 0 40 40"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        style={{ width: "100%", height: "100%" }}
                    >
                        <path
                            d="M20 38C20 38 36 29 36 18C36 7 28 2 20 2C12 2 4 7 4 18C4 29 20 38 20 38Z"
                            fill={petal.type === 0 ? "#FFCAD4" : petal.type === 1 ? "#F7D1D1" : "#FFE5EC"}
                            fillOpacity="0.8"
                        />
                        <path
                            d="M20 38C20 38 28 32 28 24C28 16 24 10 20 10C16 10 12 16 12 24C12 32 20 38 20 38Z"
                            fill="white"
                            fillOpacity="0.3"
                        />
                    </svg>
                </motion.div>
            ))}
        </div>
    );
};

export default SakuraCanvas;
