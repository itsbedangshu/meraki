"use client";

import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, ArrowLeft, Heart, ShieldCheck, Clock, Award } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { ProductService, Product } from "@/lib/services/productService";

export default function ProductDetail() {
    const params = useParams();
    const router = useRouter();
    const id = params.id as string;

    const [product, setProduct] = useState<Product | null>(null);
    const [loading, setLoading] = useState(true);
    const [activeImg, setActiveImg] = useState(0);

    React.useEffect(() => {
        const fetchProduct = async () => {
            if (!id) return;
            const data = await ProductService.getProductById(id);
            if (data) {
                setProduct(data);
            } else {
                // If product not found, maybe redirect to 404
                // but let's just leave it for now
            }
            setLoading(false);
        };
        fetchProduct();
    }, [id]);

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-cream">
                <div className="w-12 h-12 border-4 border-lavender border-t-transparent rounded-full animate-spin" />
            </div>
        );
    }

    if (!product) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center bg-cream text-center px-6">
                <h1 className="text-4xl font-playfair font-bold text-charcoal mb-4">Magic not found</h1>
                <p className="text-charcoal/50 mb-8">This piece seems to have vanished into thin air.</p>
                <Link href="/products" className="px-8 py-4 bg-charcoal text-white rounded-full font-bold tracking-widest text-sm translate-y-0 active:scale-95 transition-all">
                    BACK TO COLLECTION
                </Link>
            </div>
        );
    }

    const whatsappMessage = encodeURIComponent(`Hi, I want to order ${product.name} from Beaded Meraki 🌸`);
    const whatsappUrl = `https://wa.me/919999999999?text=${whatsappMessage}`; // Example number

    return (
        <main className="min-h-screen bg-white">
            <Navbar />

            <div className="pt-32 pb-20 px-6 max-w-7xl mx-auto">
                <Link href="/products" className="inline-flex items-center gap-2 text-charcoal/40 hover:text-pink mb-12 transition-colors group">
                    <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
                    <span className="text-xs font-bold tracking-widest uppercase">Back to Collection</span>
                </Link>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                    {/* Image Gallery */}
                    <div className="space-y-6">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="relative aspect-[4/5] rounded-[3rem] overflow-hidden sakura-shadow shadow-pink/10"
                        >
                            <Image
                                src={(product.images && product.images.length > 0) ? product.images[activeImg] : product.image}
                                alt={product.name}
                                fill
                                className="object-cover"
                            />
                            {product.isLimited && (
                                <span className="absolute top-8 left-8 bg-charcoal text-white text-xs px-6 py-2 rounded-full font-bold tracking-[0.2em] uppercase">
                                    Limited Drop
                                </span>
                            )}
                        </motion.div>

                        <div className="grid grid-cols-4 gap-4">
                            {(product.images || [product.image]).map((img: string, idx: number) => (
                                <button
                                    key={idx}
                                    onClick={() => setActiveImg(idx)}
                                    className={`relative aspect-square rounded-2xl overflow-hidden border-2 transition-all ${activeImg === idx ? "border-pink shadow-lg" : "border-transparent opacity-60"
                                        }`}
                                >
                                    <Image src={img} alt={`Preview ${idx}`} fill className="object-cover" />
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Product Info */}
                    <div className="flex flex-col">
                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.2 }}
                        >
                            <span className="text-pink font-cormorant text-2xl italic mb-2 block uppercase tracking-wider">
                                Handcrafted Jewelry
                            </span>
                            <h1 className="text-5xl md:text-6xl font-bold font-playfair mb-6 text-charcoal">{product.name}</h1>
                            <div className="text-3xl font-bold text-accent mb-8">₹{product.price.toLocaleString()}</div>

                            <div className="p-6 bg-cream rounded-3xl mb-12 border border-pink/10">
                                <p className="text-charcoal/70 font-noto leading-loose">
                                    {product.description}
                                </p>
                            </div>

                            {/* Specs */}
                            <div className="grid grid-cols-2 gap-8 mb-12">
                                <div>
                                    <h4 className="flex items-center gap-2 text-[10px] font-bold tracking-[0.2em] uppercase text-charcoal/40 mb-3">
                                        <ShieldCheck size={14} /> Materials
                                    </h4>
                                    <p className="text-sm font-noto text-charcoal/70">{product.materials || "High-quality beads, sterling silver"}</p>
                                </div>
                                <div>
                                    <h4 className="flex items-center gap-2 text-[10px] font-bold tracking-[0.2em] uppercase text-charcoal/40 mb-3">
                                        <Clock size={14} /> Crafting Time
                                    </h4>
                                    <p className="text-sm font-noto text-charcoal/70">{product.time || "2-4 business days"}</p>
                                </div>
                            </div>

                            {/* Stock status */}
                            <div className="mb-8 flex items-center gap-4">
                                <div className={`w-3 h-3 rounded-full ${product.stock > 0 ? "bg-green-400" : "bg-red-400"} animate-pulse`} />
                                <span className="text-xs font-bold tracking-widest uppercase text-charcoal/60">
                                    {product.stock > 0 ? `In Stock (${product.stock} available)` : "Out of Stock"}
                                </span>
                            </div>

                            {/* Actions */}
                            <div className="flex gap-4">
                                <a
                                    href={whatsappUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex-1 flex items-center justify-center gap-3 py-5 bg-[#25D366] text-white rounded-2xl font-bold tracking-widest text-lg shadow-xl hover:shadow-[#25D366]/30 transition-all glow-button"
                                >
                                    <MessageCircle size={24} />
                                    ORDER ON WHATSAPP
                                </a>
                                <button className="p-5 border-2 border-pink/20 rounded-2xl text-pink hover:bg-pink hover:text-white transition-all duration-300">
                                    <Heart size={24} />
                                </button>
                            </div>
                        </motion.div>

                        {/* Why Us? */}
                        <div className="mt-auto pt-16 grid grid-cols-2 gap-8 border-t border-charcoal/5">
                            <div className="flex items-start gap-4">
                                <div className="w-10 h-10 rounded-full bg-lavender/10 flex items-center justify-center text-lavender shrink-0">
                                    <Award size={20} />
                                </div>
                                <div>
                                    <h5 className="font-bold text-xs tracking-widest uppercase mb-1">Authentic</h5>
                                    <p className="text-[10px] text-charcoal/40">100% handmade unique pieces.</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <div className="w-10 h-10 rounded-full bg-pink/10 flex items-center justify-center text-pink shrink-0">
                                    <ShieldCheck size={20} />
                                </div>
                                <div>
                                    <h5 className="font-bold text-xs tracking-widest uppercase mb-1">Secure</h5>
                                    <p className="text-[10px] text-charcoal/40">Direct communication via WhatsApp.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Suggested Products */}
                <section className="mt-32 pt-24 border-t border-pink/10">
                    <h3 className="text-3xl font-playfair font-bold mb-12 text-center">Matching Magic</h3>
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
                        {/* Simulation of suggested products */}
                        {[
                            { id: "ethereal-pearl", name: "Ethereal Pearl Choker", price: 2499, image: "/images/brand/hero_product.jpg" },
                            { id: "starry-night", name: "Starry Night Studs", price: 699, image: "/images/brand/hero_product.jpg" }
                        ].map((p) => (
                            <Link key={p.id} href={`/products/${p.id}`} className="group">
                                <div className="aspect-[4/5] rounded-[2rem] overflow-hidden mb-4 sakura-shadow">
                                    <img src={p.image} alt={p.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                                </div>
                                <h4 className="font-playfair font-bold text-charcoal group-hover:text-pink transition-colors">{p.name}</h4>
                                <p className="text-sm text-pink font-bold mt-1">₹{p.price}</p>
                            </Link>
                        ))}
                    </div>
                </section>
            </div>

            <Footer />
        </main>
    );
}
