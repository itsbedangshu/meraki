"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Magnetic from "@/components/Magnetic";

export default function NotFound() {
    return (
        <main className="min-h-screen bg-cream flex flex-col">
            <Navbar />

            <div className="flex-1 flex items-center justify-center px-6 relative overflow-hidden">
                {/* Decorative background elements specific to 404 */}
                <motion.div
                    animate={{
                        scale: [1, 1.2, 1],
                        rotate: [0, 45, 0]
                    }}
                    transition={{ duration: 10, repeat: Infinity }}
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-pink/5 rounded-full blur-[100px] -z-10"
                />

                <div className="text-center relative z-10">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, ease: "backOut" }}
                    >
                        <h1 className="text-[12rem] md:text-[20rem] font-bold font-playfair text-lavender/20 leading-none select-none">
                            404
                        </h1>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                        className="-mt-12 md:-mt-32"
                    >
                        <h2 className="text-3xl md:text-5xl font-playfair font-bold text-charcoal mb-6">The magic drifted away...</h2>
                        <p className="text-charcoal/50 font-noto mb-12 max-w-md mx-auto leading-relaxed">
                            It seems the piece you're looking for was carried off by a gentle breeze.
                            Let's guide you back to the collection.
                        </p>

                        <div className="flex justify-center">
                            <Magnetic>
                                <Link href="/">
                                    <motion.button
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                        className="px-12 py-5 bg-charcoal text-white rounded-full font-bold tracking-[0.2em] text-sm shadow-xl hover:bg-lavender transition-all"
                                    >
                                        RETURN TO STUDIO
                                    </motion.button>
                                </Link>
                            </Magnetic>
                        </div>
                    </motion.div>
                </div>
            </div>

            <Footer />
        </main>
    );
}
