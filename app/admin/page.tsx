"use client";

import React, { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ProductService, Product } from "@/lib/services/productService";
import { CategoryService, Category } from "@/lib/services/categoryService";
import { motion, AnimatePresence } from "framer-motion";
import { Trash2, Plus, Package, Star, Clock, Zap, ExternalLink, RefreshCw, Layers, TrendingUp, AlertCircle, CheckCircle2, Instagram } from "lucide-react";
import Image from "next/image";

export default function AdminPage() {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [password, setPassword] = useState("");
    const [products, setProducts] = useState<Product[]>([]);
    const [categories, setCategories] = useState<Category[]>([]);
    const [newCategoryName, setNewCategoryName] = useState("");
    const [showCategoryManager, setShowCategoryManager] = useState(false);
    const [loading, setLoading] = useState(true);
    const [showAddForm, setShowAddForm] = useState(false);
    const [formData, setFormData] = useState({
        name: "",
        price: 0,
        image: "",
        description: "",
        category: "necklaces",
        stock: 10,
        isLimited: false,
        isFeatured: true,
        materials: "",
        time: ""
    });
    const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
    const [errorMsg, setErrorMsg] = useState("");

    useEffect(() => {
        if (isAuthenticated) {
            fetchProducts();
        }
    }, [isAuthenticated]);

    const fetchProducts = async () => {
        setLoading(true);
        try {
            const data = await ProductService.getAllProducts();
            setProducts(data);
        } catch (e) {
            console.error("Failed to fetch products", e);
        }
        setLoading(false);
    };

    const fetchCategories = async () => {
        try {
            const cats = await CategoryService.getAllCategories();
            if (cats.length === 0) {
                await CategoryService.seedCategories();
                const seeded = await CategoryService.getAllCategories();
                setCategories(seeded);
            } else {
                setCategories(cats);
            }
        } catch (e) {
            console.error("Failed to fetch categories", e);
        }
    };

    useEffect(() => {
        if (isAuthenticated) {
            fetchCategories();
        }
    }, [isAuthenticated]);

    const handleAddCategory = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!newCategoryName.trim()) return;

        try {
            const added = await CategoryService.addCategory(newCategoryName);
            setCategories([...categories, added]);
            setNewCategoryName("");
            alert("New magic category created!");
        } catch (error) {
            alert("Failed to create category");
        }
    };

    const handleDeleteCategory = async (id: string) => {
        if (confirm("Are you sure? Products in this category might get lost in the void.")) {
            try {
                await CategoryService.deleteCategory(id);
                setCategories(categories.filter(c => c.id !== id));
            } catch (error) {
                alert("Failed to delete category");
            }
        }
    };

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        if (password === "meraki123") {
            setIsAuthenticated(true);
        } else {
            alert("Wrong magic words.");
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus("loading");
        setErrorMsg("");
        try {
            await ProductService.addProduct({
                ...formData,
                images: [formData.image]
            } as any);
            setStatus("success");
            setFormData({
                name: "",
                price: 0,
                image: "",
                description: "",
                category: "necklaces",
                stock: 10,
                isLimited: false,
                isFeatured: true,
                materials: "",
                time: ""
            });
            setShowAddForm(false);
            fetchProducts();
            setTimeout(() => setStatus("idle"), 3000);
        } catch (error: any) {
            console.error(error);
            setStatus("error");
            setErrorMsg(error.message || "Failed to weave magic.");
            setTimeout(() => setStatus("idle"), 5000);
        }
    };

    const handleDelete = async (id: string) => {
        if (confirm("Are you sure you want to banish this magic permanently?")) {
            try {
                await ProductService.deleteProduct(id);
                setProducts(prev => prev.filter(p => p.id !== id));
            } catch (error: any) {
                alert("Failed to delete product: " + error.message);
            }
        }
    }

    const stats = {
        total: products.length,
        featured: products.filter(p => p.isFeatured).length,
        limited: products.filter(p => p.isLimited).length,
        lowStock: products.filter(p => p.stock < 5).length
    };

    if (!isAuthenticated) {
        return (
            <main className="min-h-screen bg-cream flex items-center justify-center px-6">
                <Navbar />
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="max-w-md w-full bg-white p-12 rounded-[3.5rem] shadow-2xl text-center border-4 border-pink/5"
                >
                    <div className="w-20 h-20 bg-pink/10 rounded-full flex items-center justify-center mx-auto mb-8">
                        <Zap className="text-pink" size={32} />
                    </div>
                    <h1 className="text-3xl font-playfair font-bold mb-4">Garden Entrance</h1>
                    <p className="text-charcoal/50 font-noto mb-10 text-sm italic">"Only those who know the magic words may enter."</p>
                    <form onSubmit={handleLogin} className="space-y-6">
                        <input
                            type="password"
                            placeholder="Unlock the magic..."
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full p-5 bg-cream rounded-2xl outline-none focus:ring-2 ring-pink/20 transition-all text-center tracking-[0.3em]"
                        />
                        <button className="w-full py-4 bg-charcoal text-white rounded-full font-bold tracking-widest text-xs shadow-xl hover:bg-lavender transition-all">
                            ENTER STUDIO
                        </button>
                    </form>
                </motion.div>
            </main>
        );
    }

    return (
        <main className="min-h-screen bg-[#FDFBF9]">
            <Navbar />

            <section className="pt-32 pb-20 px-6">
                <div className="max-w-7xl mx-auto">
                    {/* Header */}
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
                        <div>
                            <span className="text-pink font-bold tracking-[0.3em] text-[10px] uppercase mb-2 block">Control Center</span>
                            <h1 className="text-4xl md:text-5xl font-bold font-playfair text-charcoal mb-2">Studio Dashboard</h1>
                            <p className="text-charcoal/50 font-noto italic">Manage your handcrafted magic and inventory.</p>
                        </div>
                        <div className="flex flex-wrap gap-4">
                            <button
                                onClick={() => setShowCategoryManager(!showCategoryManager)}
                                className="flex items-center gap-2 px-6 py-4 bg-white text-charcoal rounded-2xl font-bold tracking-widest text-xs shadow-md border border-pink/10 hover:bg-pink/5 transition-all"
                            >
                                <Layers size={16} /> MANAGE CATEGORIES
                            </button>
                            <button
                                onClick={() => setShowAddForm(!showAddForm)}
                                className="flex items-center gap-2 px-8 py-4 bg-charcoal text-white rounded-2xl font-bold tracking-widest text-xs shadow-xl hover:bg-lavender transition-all"
                            >
                                <Plus size={16} /> ADD NEW PIECE
                            </button>
                            <button
                                onClick={async () => {
                                    if (confirm("This will fetch magic from Instagram scrolls... well, from our database seeds. Continue?")) {
                                        try {
                                            setStatus("loading");
                                            // Ensure categories exist first
                                            await CategoryService.seedCategories();
                                            await fetchCategories();

                                            await ProductService.seedInstagramProducts();
                                            await fetchProducts();
                                            setStatus("idle");
                                            alert("Instagram magic synced!");
                                        } catch (e: any) {
                                            console.error(e);
                                            alert("Sync failed: " + (e.message || "Unknown error"));
                                            setStatus("idle");
                                        }
                                    }
                                }}
                                className="flex items-center gap-2 px-6 py-4 border-2 border-purple-500/30 text-purple-600 text-[10px] font-bold tracking-widest uppercase rounded-2xl hover:bg-purple-50 transition-all"
                            >
                                <Instagram size={14} className={status === "loading" ? "animate-spin" : ""} /> Sync Insta
                            </button>
                            <button
                                onClick={async () => {
                                    if (confirm("This will add sample products to your database. Continue?")) {
                                        try {
                                            setStatus("loading");
                                            await ProductService.seedProducts();
                                            await fetchProducts();
                                            setStatus("idle");
                                            alert("Magic seeded successfully!");
                                        } catch (e: any) {
                                            console.error(e);
                                            alert("Seeding failed: " + (e.message || "Unknown error"));
                                            setStatus("idle");
                                        }
                                    }
                                }}
                                className="flex items-center gap-2 px-6 py-4 border-2 border-pink/30 text-pink text-[10px] font-bold tracking-widest uppercase rounded-2xl hover:bg-pink/5 transition-all"
                            >
                                <RefreshCw size={14} className={status === "loading" ? "animate-spin" : ""} /> Seed Data
                            </button>
                        </div>
                    </div>

                    {/* Stats Grid */}
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-12">
                        {[
                            { label: "Total Pieces", val: stats.total, icon: Package, color: "text-blue-500", bg: "bg-blue-50" },
                            { label: "Featured", val: stats.featured, icon: Star, color: "text-yellow-500", bg: "bg-yellow-50" },
                            { label: "Limited Drops", val: stats.limited, icon: Clock, color: "text-pink", bg: "bg-pink/5" },
                            { label: "Low Stock", val: stats.lowStock, icon: AlertCircle, color: "text-orange-500", bg: "bg-orange-50" },
                        ].map((stat, i) => (
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.1 }}
                                key={stat.label}
                                className="bg-white p-6 md:p-8 rounded-[2.5rem] border border-pink/5 shadow-sm flex items-center gap-5"
                            >
                                <div className={`w-12 h-12 md:w-16 md:h-16 ${stat.bg} ${stat.color} rounded-3xl flex items-center justify-center shrink-0`}>
                                    <stat.icon size={28} />
                                </div>
                                <div>
                                    <span className="block text-[10px] md:text-xs font-bold text-charcoal/30 uppercase tracking-widest mb-1">{stat.label}</span>
                                    <span className="block text-2xl md:text-3xl font-playfair font-bold text-charcoal">{stat.val}</span>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    <AnimatePresence>
                        {showCategoryManager && (
                            <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: "auto" }}
                                exit={{ opacity: 0, height: 0 }}
                                className="mb-12 overflow-hidden"
                            >
                                <div className="bg-white p-8 md:p-12 rounded-[3.5rem] shadow-xl border-2 border-pink/10 relative">
                                    <h2 className="text-2xl font-bold font-playfair text-charcoal mb-6">Manage Categories</h2>

                                    <div className="flex flex-col md:flex-row gap-8">
                                        <form onSubmit={handleAddCategory} className="flex-1 flex gap-4">
                                            <input
                                                type="text"
                                                value={newCategoryName}
                                                onChange={(e) => setNewCategoryName(e.target.value)}
                                                placeholder="New Category Name..."
                                                className="flex-1 p-5 bg-cream/40 rounded-2xl outline-none focus:ring-2 ring-pink/10 text-charcoal font-noto"
                                            />
                                            <button
                                                type="submit"
                                                className="px-8 py-5 bg-charcoal text-white rounded-2xl font-bold tracking-widest text-xs hover:bg-lavender transition-all"
                                            >
                                                ADD
                                            </button>
                                        </form>

                                        <div className="flex-1">
                                            <h3 className="text-xs font-bold uppercase tracking-widest text-charcoal/40 mb-4">Existing Categories</h3>
                                            <div className="flex flex-wrap gap-3">
                                                {categories.map(cat => (
                                                    <div key={cat.id} className="flex items-center gap-2 px-4 py-2 bg-cream/30 rounded-xl border border-pink/5">
                                                        <span className="text-sm font-noto text-charcoal">{cat.name}</span>
                                                        <button
                                                            onClick={() => handleDeleteCategory(cat.id!)}
                                                            className="text-charcoal/20 hover:text-red-500 transition-colors"
                                                        >
                                                            <Trash2 size={14} />
                                                        </button>
                                                    </div>
                                                ))}
                                                {categories.length === 0 && (
                                                    <p className="text-sm text-charcoal/30 italic">No categories found.</p>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    <AnimatePresence>
                        {showAddForm && (
                            <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: "auto" }}
                                exit={{ opacity: 0, height: 0 }}
                                className="mb-12 overflow-hidden"
                            >
                                <div className="bg-white p-8 md:p-12 rounded-[3.5rem] shadow-2xl border-4 border-pink/5 relative">
                                    <button
                                        onClick={() => setShowAddForm(false)}
                                        className="absolute top-8 right-8 text-charcoal/20 hover:text-pink transition-colors"
                                    >
                                        <Plus className="rotate-45" size={32} />
                                    </button>
                                    <div className="flex items-center gap-4 mb-10">
                                        <div className="w-12 h-12 bg-pink/10 rounded-2xl flex items-center justify-center text-pink">
                                            <Layers size={24} />
                                        </div>
                                        <h2 className="text-3xl font-bold font-playfair text-charcoal">Weave a New Piece</h2>
                                    </div>

                                    <form onSubmit={handleSubmit} className="space-y-8 font-noto">
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                            <div className="space-y-2">
                                                <label className="block text-[10px] font-bold uppercase tracking-[0.3em] text-charcoal/40 px-2">Piece Name</label>
                                                <input
                                                    type="text"
                                                    required
                                                    value={formData.name}
                                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                                    className="w-full p-5 bg-cream/40 rounded-[1.5rem] outline-none focus:ring-4 ring-pink/5 transition-all text-charcoal border border-transparent focus:border-pink/10"
                                                    placeholder="e.g. Moonlight Sakura Earrings"
                                                />
                                            </div>
                                            <div className="space-y-2">
                                                <label className="block text-[10px] font-bold uppercase tracking-[0.3em] text-charcoal/40 px-2">Featured Image URL</label>
                                                <input
                                                    type="text"
                                                    required
                                                    value={formData.image}
                                                    onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                                                    className="w-full p-5 bg-cream/40 rounded-[1.5rem] outline-none focus:ring-4 ring-pink/5 transition-all text-charcoal border border-transparent focus:border-pink/10"
                                                    placeholder="Unsplash URL prefers"
                                                />
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                                            <div className="space-y-2">
                                                <label className="block text-[10px] font-bold uppercase tracking-[0.3em] text-charcoal/40 px-2">Price (₹)</label>
                                                <input
                                                    type="number"
                                                    required
                                                    value={formData.price}
                                                    onChange={(e) => setFormData({ ...formData, price: Number(e.target.value) })}
                                                    className="w-full p-5 bg-cream/40 rounded-[1.5rem] outline-none focus:ring-4 ring-pink/5 transition-all text-charcoal border border-transparent focus:border-pink/10"
                                                />
                                            </div>
                                            <div className="space-y-2">
                                                <label className="block text-[10px] font-bold uppercase tracking-[0.3em] text-charcoal/40 px-2">Initial Stock</label>
                                                <input
                                                    type="number"
                                                    required
                                                    value={formData.stock}
                                                    onChange={(e) => setFormData({ ...formData, stock: Number(e.target.value) })}
                                                    className="w-full p-5 bg-cream/40 rounded-[1.5rem] outline-none focus:ring-4 ring-pink/5 transition-all text-charcoal border border-transparent focus:border-pink/10"
                                                />
                                            </div>
                                            <div className="space-y-2">
                                                <label className="block text-[10px] font-bold uppercase tracking-[0.3em] text-charcoal/40 px-2">Category</label>
                                                <select
                                                    value={formData.category}
                                                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                                                    className="w-full p-5 bg-cream/40 rounded-[1.5rem] outline-none focus:ring-4 ring-pink/5 transition-all text-charcoal border border-transparent focus:border-pink/10 appearance-none bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9Im5vbmUiIHZpZXdCb3g9IjAgMCAyNCAyNCIgc3Ryb2tlPSJjdXJyZW50Q29sb3IiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIj48cGF0aCBkPSJtNiA5IDYgNiA2LTYiLz48L3N2Zz4=')] bg-[length:20px] bg-[right_1.25rem_center] bg-no-repeat"
                                                >
                                                    <option value="" disabled>Select a category</option>
                                                    {categories.map(cat => (
                                                        <option key={cat.id} value={cat.slug}>{cat.name}</option>
                                                    ))}
                                                </select>
                                            </div>
                                            <div className="flex flex-col justify-center items-start pt-4 gap-3 px-2">
                                                <label className="flex items-center gap-3 cursor-pointer group">
                                                    <input
                                                        type="checkbox"
                                                        checked={formData.isFeatured}
                                                        onChange={(e) => setFormData({ ...formData, isFeatured: e.target.checked })}
                                                        className="w-5 h-5 accent-pink rounded-lg"
                                                    />
                                                    <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-charcoal/40 group-hover:text-pink transition-colors">Featured Piece</span>
                                                </label>
                                                <label className="flex items-center gap-3 cursor-pointer group">
                                                    <input
                                                        type="checkbox"
                                                        checked={formData.isLimited}
                                                        onChange={(e) => setFormData({ ...formData, isLimited: e.target.checked })}
                                                        className="w-5 h-5 accent-pink rounded-lg"
                                                    />
                                                    <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-charcoal/40 group-hover:text-pink transition-colors">Limited Drop</span>
                                                </label>
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                            <div className="space-y-2">
                                                <label className="block text-[10px] font-bold uppercase tracking-[0.3em] text-charcoal/40 px-2">Materials (Comma separated)</label>
                                                <input
                                                    type="text"
                                                    value={formData.materials}
                                                    onChange={(e) => setFormData({ ...formData, materials: e.target.value })}
                                                    className="w-full p-5 bg-cream/40 rounded-[1.5rem] outline-none focus:ring-4 ring-pink/5 transition-all text-charcoal border border-transparent focus:border-pink/10"
                                                    placeholder="e.g. Glass beads, silk thread"
                                                />
                                            </div>
                                            <div className="space-y-2">
                                                <label className="block text-[10px] font-bold uppercase tracking-[0.3em] text-charcoal/40 px-2">Crafting Timeframe</label>
                                                <input
                                                    type="text"
                                                    value={formData.time}
                                                    onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                                                    className="w-full p-5 bg-cream/40 rounded-[1.5rem] outline-none focus:ring-4 ring-pink/5 transition-all text-charcoal border border-transparent focus:border-pink/10"
                                                    placeholder="e.g. 5-7 days"
                                                />
                                            </div>
                                        </div>

                                        <div className="space-y-2">
                                            <label className="block text-[10px] font-bold uppercase tracking-[0.3em] text-charcoal/40 px-2">The Piece's Story</label>
                                            <textarea
                                                required
                                                value={formData.description}
                                                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                                className="w-full p-6 bg-cream/40 rounded-[2rem] outline-none focus:ring-4 ring-pink/5 transition-all text-charcoal h-40 resize-none border border-transparent focus:border-pink/10"
                                                placeholder="Tell the magical story behind this creation..."
                                            />
                                        </div>

                                        <div className="flex flex-col md:flex-row gap-4 pt-4">
                                            <button
                                                type="submit"
                                                disabled={status === "loading"}
                                                className={`flex-1 py-5 rounded-2xl font-bold tracking-[0.3em] text-xs text-white transition-all shadow-2xl relative overflow-hidden group ${status === "loading" ? "bg-charcoal/50" :
                                                    status === "success" ? "bg-green-500" :
                                                        status === "error" ? "bg-red-500" : "bg-charcoal hover:bg-lavender"
                                                    }`}
                                            >
                                                <span className="relative z-10">
                                                    {status === "loading" ? "WEAVING MAGIC..." :
                                                        status === "success" ? "MAGIC ADDED!" :
                                                            status === "error" ? "SPELL FAILED" : "COMPLETE CREATION"}
                                                </span>
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() => setShowAddForm(false)}
                                                className="px-10 py-5 bg-cream text-charcoal/50 rounded-2xl font-bold text-xs tracking-widest hover:bg-pink/10 hover:text-pink transition-all"
                                            >
                                                ABANDON
                                            </button>
                                        </div>
                                        {status === "error" && errorMsg && (
                                            <p className="text-center text-red-500 text-xs font-bold tracking-widest animate-shake">{errorMsg}</p>
                                        )}
                                    </form>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {/* Products List / Inventory */}
                    <div className="bg-white rounded-[3.5rem] shadow-[0_30px_60px_-15px_rgba(0,0,0,0.05)] overflow-hidden border border-pink/5">
                        <div className="p-10 border-b border-cream/50 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 bg-pink/10 rounded-2xl flex items-center justify-center text-pink">
                                    <Package size={24} />
                                </div>
                                <div>
                                    <h2 className="text-2xl font-bold font-playfair text-charcoal">Vault Inventory</h2>
                                    <p className="text-xs text-charcoal/30 flex items-center gap-2 mt-1">
                                        <TrendingUp size={12} /> {products.length} Items currently under your care
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-center gap-4 w-full md:w-auto">
                                <div className="relative flex-1 md:w-64">
                                    <input
                                        type="text"
                                        placeholder="Search by name..."
                                        className="w-full py-3 px-6 bg-cream/50 rounded-full text-xs font-noto outline-none focus:ring-2 ring-pink/10 border border-transparent"
                                    />
                                </div>
                            </div>
                        </div>

                        {loading ? (
                            <div className="flex flex-col items-center justify-center py-32 grayscale opacity-50">
                                <div className="w-12 h-12 border-2 border-lavender border-t-transparent rounded-full animate-spin mb-6" />
                                <p className="text-[10px] font-bold tracking-[0.4em] text-charcoal/30 uppercase">Opening the vault...</p>
                            </div>
                        ) : products.length > 0 ? (
                            <div className="overflow-x-auto">
                                <table className="w-full text-left font-noto">
                                    <thead>
                                        <tr className="bg-cream/10 text-[10px] uppercase tracking-[0.3em] text-charcoal/40">
                                            <th className="px-10 py-6">The Piece</th>
                                            <th className="px-6 py-6">Category</th>
                                            <th className="px-6 py-6">Price</th>
                                            <th className="px-6 py-6 text-center">In Stock</th>
                                            <th className="px-6 py-6">Status</th>
                                            <th className="px-10 py-6 text-right">Magic Refinement</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-cream/50">
                                        {products.map((product) => (
                                            <motion.tr
                                                layout
                                                key={product.id}
                                                className="group hover:bg-cream/5 transition-all duration-300"
                                            >
                                                <td className="px-10 py-8">
                                                    <div className="flex items-center gap-6">
                                                        <div className="w-16 h-20 rounded-[1.25rem] overflow-hidden bg-cream relative shadow-sm group-hover:scale-110 group-hover:shadow-xl transition-all duration-500">
                                                            <Image
                                                                src={product.image}
                                                                alt={product.name}
                                                                fill
                                                                className="object-cover"
                                                                unoptimized
                                                            />
                                                        </div>
                                                        <div className="max-w-[15rem]">
                                                            <span className="block font-bold text-charcoal text-lg group-hover:text-pink transition-colors truncate">{product.name}</span>
                                                            <span className="text-[9px] font-bold text-charcoal/20 tracking-widest uppercase mt-1 block">ID: {product.id}</span>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-8">
                                                    <span className="text-[10px] font-bold uppercase tracking-widest text-charcoal/50 bg-[#F5F5F7] px-4 py-1.5 rounded-lg">
                                                        {product.category}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-8">
                                                    <span className="text-sm font-bold text-pink tabular-nums">₹{product.price.toLocaleString()}</span>
                                                </td>
                                                <td className="px-6 py-8 text-center">
                                                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-green-50">
                                                        <div className={`w-1.5 h-1.5 rounded-full ${product.stock > 5 ? 'bg-green-500' : 'bg-orange-500'}`} />
                                                        <span className="text-[11px] font-bold text-charcoal/70 tabular-nums">{product.stock}</span>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-8">
                                                    <div className="flex gap-3">
                                                        {product.isFeatured &&
                                                            <div className="w-8 h-8 rounded-xl bg-yellow-50 flex items-center justify-center text-yellow-500" title="Featured">
                                                                <Star size={16} className="fill-yellow-500" />
                                                            </div>
                                                        }
                                                        {product.isLimited &&
                                                            <div className="w-8 h-8 rounded-xl bg-pink/5 flex items-center justify-center text-pink" title="Limited Drop">
                                                                <Zap size={16} />
                                                            </div>
                                                        }
                                                    </div>
                                                </td>
                                                <td className="px-10 py-8 text-right">
                                                    <div className="flex justify-end gap-2 translate-x-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
                                                        <a
                                                            href={`/products/${product.id}`}
                                                            target="_blank"
                                                            className="w-10 h-10 rounded-xl bg-cream flex items-center justify-center text-charcoal/40 hover:bg-lavender hover:text-white transition-all shadow-sm"
                                                            title="View Piece"
                                                        >
                                                            <ExternalLink size={18} />
                                                        </a>
                                                        <button
                                                            onClick={() => handleDelete(product.id!)}
                                                            className="w-10 h-10 rounded-xl bg-cream flex items-center justify-center text-charcoal/40 hover:bg-red-500 hover:text-white transition-all shadow-sm"
                                                            title="Delete Piece"
                                                        >
                                                            <Trash2 size={18} />
                                                        </button>
                                                    </div>
                                                </td>
                                            </motion.tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        ) : (
                            <div className="text-center py-32 px-6">
                                <div className="w-24 h-24 bg-cream/50 rounded-full flex items-center justify-center mx-auto mb-8 text-charcoal/10">
                                    <Package size={40} />
                                </div>
                                <h3 className="text-2xl font-playfair font-bold text-charcoal/40 mb-3">The Vault is Waiting</h3>
                                <p className="text-sm text-charcoal/30 font-noto max-w-sm mx-auto mb-10 leading-relaxed">No magical pieces found in your collection yet. Start adding your handcrafted treasures to show them to the world.</p>
                                <button
                                    onClick={() => setShowAddForm(true)}
                                    className="px-10 py-5 bg-charcoal text-white rounded-[2rem] font-bold tracking-[0.3em] text-[10px] hover:bg-lavender transition-all shadow-2xl hover:shadow-lavender/40"
                                >
                                    WEAVE FIRST PIECE
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </section>

            <Footer />
        </main >
    );
}
