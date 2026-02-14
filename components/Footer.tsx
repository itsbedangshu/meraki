"use client";

import React from "react";
import Link from "next/link";
import { Instagram, Smartphone as Whatsapp, Mail, MapPin } from "lucide-react";

const Footer: React.FC = () => {
    return (
        <footer className="bg-cream border-t border-pink/20 pt-16 pb-8">
            <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                {/* Brand Section */}
                <div className="col-span-1 md:col-span-2">
                    <h3 className="text-2xl font-bold font-playfair mb-4 tracking-wider">BEADED MERAKI</h3>
                    <p className="text-charcoal/70 max-w-sm mb-6 font-noto leading-relaxed">
                        Crafting soulful, anime-inspired jewellery that bridges the gap between reality and magic.
                        Each piece is handmade with heart in our dreamy studio.
                    </p>
                    <div className="flex space-x-4">
                        <a
                            href="https://www.instagram.com/beaded_meraki/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-10 h-10 rounded-full bg-pink/20 flex items-center justify-center text-pink hover:bg-pink hover:text-white transition-all duration-300"
                        >
                            <Instagram size={18} />
                        </a>
                        <a href="#" className="w-10 h-10 rounded-full bg-pink/20 flex items-center justify-center text-pink hover:bg-pink hover:text-white transition-all duration-300">
                            <Whatsapp size={18} />
                        </a>
                    </div>
                </div>

                {/* Quick Links */}
                <div>
                    <h4 className="font-playfair text-lg font-bold mb-6">Explore</h4>
                    <ul className="space-y-4 text-sm tracking-wide">
                        <li><Link href="/products" className="hover:text-lavender transition-colors">All Collections</Link></li>
                        <li><Link href="/products?category=earrings" className="hover:text-lavender transition-colors">Earrings</Link></li>
                        <li><Link href="/products?category=necklaces" className="hover:text-lavender transition-colors">Necklaces</Link></li>
                        <li><Link href="/#limited" className="hover:text-lavender transition-colors">Limited Drops</Link></li>
                    </ul>
                </div>

                {/* Contact */}
                <div>
                    <h4 className="font-playfair text-lg font-bold mb-6">Contact</h4>
                    <ul className="space-y-4 text-sm tracking-wide text-charcoal/80">
                        <li className="flex items-center space-x-3">
                            <Mail size={16} className="text-pink" />
                            <span>hello@beadedmeraki.com</span>
                        </li>
                        <li className="flex items-center space-x-3">
                            <MapPin size={16} className="text-pink" />
                            <span>Handcrafted with love in India</span>
                        </li>
                    </ul>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-6 pt-8 border-t border-charcoal/5 text-center">
                <p className="text-[10px] uppercase tracking-[0.3em] text-charcoal/40 font-medium">
                    &copy; {new Date().getFullYear()} BEADED MERAKI. ALL RIGHTS RESERVED.
                </p>
            </div>
        </footer>
    );
};

export default Footer;
