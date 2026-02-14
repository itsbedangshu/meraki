"use client";

import React, { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import { motion } from "framer-motion";
import { Filter, Search } from "lucide-react";

import { ProductService, Product } from "@/lib/services/productService";

export default function ProductsPage() {
    const [allProducts, setAllProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState("all");
    const [search, setSearch] = useState("");

    useEffect(() => {
        const fetchProducts = async () => {
            const products = await ProductService.getAllProducts();
            setAllProducts(products);
            setLoading(false);
        };
        fetchProducts();
    }, []);

    const filteredProducts = allProducts.filter(p => {
        const matchesCategory = filter === "all" || p.category === filter;
        const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    return (
        <main className="min-h-screen bg-cream">
            <Navbar />

            {/* Header */}
            <section className="pt-40 pb-20 px-6 text-center">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8 }}
                >
                    <h1 className="text-5xl md:text-7xl font-bold font-playfair mb-6">Our Collection</h1>
                    <p className="text-charcoal/60 font-noto max-w-xl mx-auto italic">
                        "Every piece is a whisper of a story, a fragment of a dream."
                    </p>
                </motion.div>
            </section>

            {/* Filters */}
            <section className="px-6 mb-16">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
                    <div className="flex flex-wrap justify-center gap-4">
                        {["all", "earrings", "necklaces", "bracelets", "phone-charms", "keychains"].map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setFilter(cat)}
                                className={`px-6 py-2 rounded-full text-xs font-bold tracking-widest uppercase transition-all ${filter === cat
                                    ? "bg-charcoal text-white shadow-lg"
                                    : "bg-white text-charcoal/50 border border-charcoal/10 hover:border-pink"
                                    }`}
                            >
                                {cat.replace("-", " ")}
                            </button>
                        ))}
                    </div>

                    <div className="relative w-full md:w-80">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-charcoal/30" size={18} />
                        <input
                            type="text"
                            placeholder="Search magic..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="w-full pl-12 pr-6 py-3 bg-white rounded-2xl border border-charcoal/5 focus:border-pink outline-none transition-all font-noto text-sm"
                        />
                    </div>
                </div>
            </section>

            {/* Grid */}
            <section className="px-6 pb-24">
                <div className="max-w-7xl mx-auto">
                    {filteredProducts.length > 0 ? (
                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                            {filteredProducts.map((product) => (
                                <ProductCard key={product.id} {...product} />
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-20">
                            <p className="text-xl font-playfair text-charcoal/40 tracking-wider">No magic found for this selection.</p>
                        </div>
                    )}
                </div>
            </section>

            <Footer />
        </main>
    );
}
