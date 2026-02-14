"use client";

import React, { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import Magnetic from "./Magnetic";
import SakuraCanvas from "./SakuraCanvas";

const Hero: React.FC = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollY } = useScroll();

    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    const y = useTransform(scrollY, [0, 800], [0, 200]);
    const opacity = useTransform(scrollY, [0, 800], [1, 0]);

    if (!mounted) return <div className="min-h-screen bg-cream" />;

    return (
        <section
            ref={containerRef}
            className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-cream px-6 py-12 lg:py-20"
        >
            {/* Sakura Petals - Top layer magic */}
            <SakuraCanvas count={20} zIndex={100} className="absolute inset-0" />

            <motion.div
                style={{ y, opacity }}
                className="relative z-10 w-full max-w-[1800px] mx-auto flex flex-col items-center"
            >
                {/* 1. Header Typography - BOLD Editorial Overlap */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1.5, ease: [0.19, 1, 0.22, 1] }}
                    className="relative z-30 text-center mb-[-60px] lg:mb-[-150px] pointer-events-none"
                >
                    <h1 className="flex flex-col gap-0 leading-none">
                        <span className="text-[15vw] lg:text-[12rem] font-bold font-playfair tracking-tight text-charcoal">
                            Beaded
                        </span>
                        <span className="text-[18vw] lg:text-[14rem] font-cormorant italic font-light text-pink -mt-6 lg:-mt-16 lg:-ml-12 leading-none">
                            Meraki
                        </span>
                    </h1>
                </motion.div>

                {/* 2. Massive Content Frame - WIDER & Cinematic */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1.8, delay: 0.2 }}
                    className="relative w-full max-w-[95vw] lg:max-w-[85%] aspect-[4/5] lg:aspect-[21/9] rounded-[2.5rem] lg:rounded-[5rem] overflow-hidden shadow-[0_50px_120px_-30px_rgba(46,46,46,0.3)] border-4 lg:border-[16px] border-white bg-white z-20 group"
                >
                    <Image
                        src="/images/brand/hero_product.jpg"
                        alt="Signature Piece"
                        fill
                        priority
                        unoptimized
                        className="object-cover transition-transform duration-[10s] group-hover:scale-105"
                        sizes="95vw"
                    />
                    <div className="absolute inset-0 bg-charcoal/5 group-hover:bg-transparent transition-colors duration-1000" />
                </motion.div>

                {/* 3. Simple Hovering CTA - Replaced cluttered text with just the button */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1, duration: 1.5 }}
                    className="relative z-50 w-full flex flex-col items-center mt-[-30px] lg:mt-[-80px]"
                >
                    <Magnetic>
                        <Link href="/products" className="relative group block">
                            <div className="absolute -inset-6 lg:-inset-10 bg-pink/20 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-all duration-700" />
                            <button className="relative px-16 lg:px-28 py-6 lg:py-10 bg-charcoal text-white rounded-full font-bold tracking-[0.4em] text-[10px] lg:text-base uppercase transition-all hover:bg-lavender shadow-[0_30px_60px_-10px_rgba(46,46,46,0.4)] active:scale-95">
                                Shop the Magic
                            </button>
                        </Link>
                    </Magnetic>
                </motion.div>
            </motion.div>
        </section>
    );
};

export default Hero;
