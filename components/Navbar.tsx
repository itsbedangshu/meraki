"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Instagram, Menu, X } from "lucide-react";

const Navbar: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const menuItems = [
        { label: "Collection", href: "/products" },
        { label: "Our Story", href: "/#story" },
        { label: "Limited Drop", href: "/#limited" },
        { label: "Admin", href: "/admin", small: true }
    ];

    return (
        <nav
            className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-700 ${scrolled ? "bg-white/80 backdrop-blur-xl py-3 shadow-lg shadow-black/[0.03]" : "bg-transparent py-6"
                }`}
        >
            <div className="max-w-[1800px] mx-auto px-6 md:px-12 flex justify-between items-center text-charcoal">
                {/* Mobile Menu Button - Left Aligned on Mobile */}
                <button
                    className="lg:hidden relative z-50 p-2 -ml-2 hover:scale-110 transition-transform"
                    onClick={() => setIsOpen(!isOpen)}
                    aria-label="Toggle Menu"
                >
                    <div className="w-6 flex flex-col gap-1.5">
                        <motion.span
                            animate={{ rotate: isOpen ? 45 : 0, y: isOpen ? 8 : 0 }}
                            className="w-full h-0.5 bg-charcoal rounded-full origin-center transition-all"
                        />
                        <motion.span
                            animate={{ opacity: isOpen ? 0 : 1 }}
                            className="w-full h-0.5 bg-charcoal rounded-full transition-all"
                        />
                        <motion.span
                            animate={{ rotate: isOpen ? -45 : 0, y: isOpen ? -8 : 0 }}
                            className="w-full h-0.5 bg-charcoal rounded-full origin-center transition-all"
                        />
                    </div>
                </button>

                {/* Logo - Center on Mobile, Left on Desktop */}
                <Link
                    href="/"
                    className={`absolute left-1/2 -translate-x-1/2 lg:static lg:translate-x-0 group transition-all duration-700 ${!scrolled ? "opacity-0 -translate-y-4 pointer-events-none" : "opacity-100 translate-y-0"
                        }`}
                >
                    <div className="flex flex-col items-center lg:items-start text-charcoal">
                        <span className="text-lg lg:text-2xl font-bold tracking-[0.2em] font-playfair group-hover:text-pink transition-colors duration-500">
                            BEADED MERAKI
                        </span>
                        <span className="text-[6px] lg:text-[8px] uppercase tracking-[0.4em] text-accent font-medium -mt-1 opacity-60">
                            Spirit of the Bead
                        </span>
                    </div>
                </Link>

                {/* Desktop Navigation */}
                <div className="hidden lg:flex items-center space-x-12 text-[10px] font-bold tracking-[0.3em]">
                    {menuItems.filter(i => !i.small).map((item) => (
                        <Link
                            key={item.label}
                            href={item.href}
                            className="relative group py-2"
                        >
                            <span className="hover:text-pink transition-colors">{item.label.toUpperCase()}</span>
                            <span className="absolute bottom-0 left-0 w-0 h-px bg-pink transition-all duration-500 group-hover:w-full" />
                        </Link>
                    ))}
                    <Link href="/admin" className="px-6 py-2 border border-charcoal/10 rounded-full hover:bg-charcoal hover:text-white transition-all">
                        ACCOUNT
                    </Link>
                </div>

                {/* Social/Cart - Right Aligned */}
                <div className="flex items-center gap-6">
                    <a
                        href="https://www.instagram.com/beaded_meraki/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hidden sm:block hover:text-pink transition-all hover:scale-110"
                    >
                        <Instagram size={18} />
                    </a>
                </div>
            </div>

            {/* Premium Full-screen Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-white z-[90] lg:hidden"
                    >
                        <div className="absolute inset-0 bg-cream/30 backdrop-blur-3xl" />

                        <div className="relative h-full flex flex-col items-center justify-center p-12">
                            <div className="flex flex-col items-center space-y-8">
                                {menuItems.map((item, i) => (
                                    <motion.div
                                        key={item.label}
                                        initial={{ y: 30, opacity: 0 }}
                                        animate={{ y: 0, opacity: 1 }}
                                        transition={{ delay: 0.1 * i + 0.2, ease: [0.19, 1, 0.22, 1] }}
                                    >
                                        <Link
                                            href={item.href}
                                            onClick={() => setIsOpen(false)}
                                            className={`${item.small ? "text-xs tracking-[0.4em] text-accent mt-8" : "text-4xl font-playfair font-bold text-charcoal hover:text-pink"} transition-colors block`}
                                        >
                                            {item.label}
                                        </Link>
                                    </motion.div>
                                ))}
                            </div>

                            {/* Mobile Social Links */}
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.8 }}
                                className="absolute bottom-20 flex gap-10 text-charcoal/40"
                            >
                                <Instagram size={24} />
                                <span className="text-[10px] font-bold tracking-widest self-center text-accent">@BEADED_MERAKI</span>
                            </motion.div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
