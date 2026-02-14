"use client";

export const dynamic = "force-dynamic";

import React, { useState, useEffect } from "react";
import { auth, db, storage } from "@/lib/firebase";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { collection, addDoc, getDocs, query, orderBy, Timestamp } from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
    BarChart3,
    Plus,
    Package,
    LogOut,
    Image as ImageIcon,
    Save,
    Loader2,
    Trash2,
    Edit2,
    AlertCircle
} from "lucide-react";

export default function AdminDashboard() {
    const [user, setUser] = useState<any>(null);
    const [loadingApp, setLoadingApp] = useState(true);
    const [products, setProducts] = useState<any[]>([]);
    const [formLoading, setFormLoading] = useState(false);
    const router = useRouter();

    // Form State
    const [formData, setFormData] = useState({
        name: "",
        price: "",
        description: "",
        category: "earrings",
        materials: "",
        stock: "",
        featured: false,
        limited: false,
    });
    const [images, setImages] = useState<FileList | null>(null);

    useEffect(() => {
        const unsub = onAuthStateChanged(auth, (u) => {
            if (!u) {
                router.push("/admin/login");
            } else {
                setUser(u);
                fetchProducts();
            }
            setLoadingApp(false);
        });
        return () => unsub();
    }, [router]);

    const fetchProducts = async () => {
        const q = query(collection(db, "products"), orderBy("createdAt", "desc"));
        const snapshot = await getDocs(q);
        const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setProducts(data);
    };

    const handleLogout = async () => {
        await signOut(auth);
        router.push("/admin/login");
    };

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files) setImages(e.target.files);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setFormLoading(true);

        try {
            const imageUrls: string[] = [];

            // Upload images
            if (images) {
                for (let i = 0; i < images.length; i++) {
                    const file = images[i];
                    const storageRef = ref(storage, `products/${Date.now()}-${file.name}`);
                    const snapshot = await uploadBytes(storageRef, file);
                    const url = await getDownloadURL(snapshot.ref);
                    imageUrls.push(url);
                }
            }

            const sku = `BM-${Math.random().toString(36).substring(2, 7).toUpperCase()}`;

            await addDoc(collection(db, "products"), {
                ...formData,
                price: Number(formData.price),
                stock: Number(formData.stock),
                images: imageUrls,
                sku,
                createdAt: Timestamp.now(),
            });

            // Reset form
            setFormData({
                name: "",
                price: "",
                description: "",
                category: "earrings",
                materials: "",
                stock: "",
                featured: false,
                limited: false,
            });
            setImages(null);
            fetchProducts();
            alert("Product added successfully! ✨");
        } catch (err: any) {
            alert("Error adding product: " + err.message);
        } finally {
            setFormLoading(false);
        }
    };

    if (loadingApp) return (
        <div className="min-h-screen bg-cream flex items-center justify-center">
            <Loader2 className="animate-spin text-pink" size={40} />
        </div>
    );

    return (
        <div className="min-h-screen bg-[#FDFCFB] flex flex-col md:flex-row">
            {/* Sidebar */}
            <aside className="w-full md:w-64 bg-white border-r border-pink/10 p-8 flex flex-col">
                <div className="mb-12">
                    <h2 className="font-playfair text-xl font-bold tracking-wider">BM ADMIN</h2>
                    <p className="text-[10px] text-accent tracking-[0.2em] uppercase font-bold">Studio Dashboard</p>
                </div>

                <nav className="flex-1 space-y-4">
                    <button className="w-full flex items-center gap-3 px-4 py-3 bg-pink/10 text-pink rounded-xl font-bold text-xs tracking-widest transition-all">
                        <Package size={18} />
                        <span>INVENTORY</span>
                    </button>
                    <button className="w-full flex items-center gap-3 px-4 py-3 text-charcoal/40 hover:text-pink transition-all font-bold text-xs tracking-widest">
                        <BarChart3 size={18} />
                        <span>ANALYTICS</span>
                    </button>
                </nav>

                <button
                    onClick={handleLogout}
                    className="mt-auto flex items-center gap-3 px-4 py-3 text-red-400 hover:text-red-500 transition-all font-bold text-xs tracking-widest"
                >
                    <LogOut size={18} />
                    <span>SIGN OUT</span>
                </button>
            </aside>

            {/* Main Content */}
            <main className="flex-1 p-8 md:p-16 overflow-y-auto">
                <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-16">
                    <div>
                        <h1 className="text-4xl font-bold font-playfair mb-2">Inventory Management</h1>
                        <p className="text-charcoal/40 font-noto">Manage your magical creations and stock levels.</p>
                    </div>
                    <div className="flex gap-4">
                        <div className="px-6 py-3 bg-white border border-pink/20 rounded-2xl flex items-center gap-4 sakura-shadow">
                            <span className="text-[10px] font-bold tracking-widest text-charcoal/30 uppercase">Total Items</span>
                            <span className="text-2xl font-bold font-playfair">{products.length}</span>
                        </div>
                    </div>
                </header>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                    {/* Add Form */}
                    <section className="lg:col-span-1">
                        <div className="bg-white p-8 rounded-[2rem] border border-pink/10 sakura-shadow sticky top-8">
                            <h3 className="text-xl font-bold font-playfair mb-8 flex items-center gap-3">
                                <Plus className="text-pink" /> New Creation
                            </h3>

                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div>
                                    <label className="text-[10px] font-bold uppercase tracking-widest text-charcoal/40 mb-2 block">Product Name</label>
                                    <input
                                        type="text"
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        className="w-full p-4 bg-cream/50 rounded-xl border border-pink/10 outline-none focus:border-pink text-sm"
                                        required
                                    />
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="text-[10px] font-bold uppercase tracking-widest text-charcoal/40 mb-2 block">Price (₹)</label>
                                        <input
                                            type="number"
                                            value={formData.price}
                                            onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                                            className="w-full p-4 bg-cream/50 rounded-xl border border-pink/10 outline-none focus:border-pink text-sm"
                                            required
                                        />
                                    </div>
                                    <div>
                                        <label className="text-[10px] font-bold uppercase tracking-widest text-charcoal/40 mb-2 block">Stock</label>
                                        <input
                                            type="number"
                                            value={formData.stock}
                                            onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
                                            className="w-full p-4 bg-cream/50 rounded-xl border border-pink/10 outline-none focus:border-pink text-sm"
                                            required
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="text-[10px] font-bold uppercase tracking-widest text-charcoal/40 mb-2 block">Description</label>
                                    <textarea
                                        value={formData.description}
                                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                        rows={4}
                                        className="w-full p-4 bg-cream/50 rounded-xl border border-pink/10 outline-none focus:border-pink text-sm resize-none"
                                        required
                                    />
                                </div>

                                <div className="flex gap-6">
                                    <label className="flex items-center gap-3 cursor-pointer">
                                        <input
                                            type="checkbox"
                                            checked={formData.featured}
                                            onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
                                            className="w-5 h-5 accent-pink"
                                        />
                                        <span className="text-xs font-bold text-charcoal/60 uppercase tracking-wider">Featured</span>
                                    </label>
                                    <label className="flex items-center gap-3 cursor-pointer">
                                        <input
                                            type="checkbox"
                                            checked={formData.limited}
                                            onChange={(e) => setFormData({ ...formData, limited: e.target.checked })}
                                            className="w-5 h-5 accent-pink"
                                        />
                                        <span className="text-xs font-bold text-charcoal/60 uppercase tracking-wider">Limited</span>
                                    </label>
                                </div>

                                <div>
                                    <label className="text-[10px] font-bold uppercase tracking-widest text-charcoal/40 mb-2 block">Upload Images</label>
                                    <div className="relative group/upload">
                                        <input
                                            type="file"
                                            multiple
                                            onChange={handleImageChange}
                                            className="absolute inset-0 opacity-0 cursor-pointer z-10"
                                        />
                                        <div className="p-8 border-2 border-dashed border-pink/20 rounded-xl flex flex-col items-center justify-center text-charcoal/30 group-hover/upload:border-pink group-hover/upload:text-pink transition-all">
                                            <ImageIcon size={32} className="mb-2" />
                                            <span className="text-[10px] font-bold tracking-widest uppercase">Click or Drag images</span>
                                            {images && <span className="mt-2 text-xs text-pink font-bold">{images.length} files selected</span>}
                                        </div>
                                    </div>
                                </div>

                                <button
                                    type="submit"
                                    disabled={formLoading}
                                    className="w-full py-5 bg-charcoal text-white rounded-2xl font-bold tracking-widest hover:bg-lavender transition-all flex items-center justify-center gap-3 disabled:opacity-50"
                                >
                                    {formLoading ? <Loader2 className="animate-spin" size={18} /> : (
                                        <>
                                            <Save size={18} />
                                            <span>SAVE TO STUDIO</span>
                                        </>
                                    )}
                                </button>
                            </form>
                        </div>
                    </section>

                    {/* List Section */}
                    <section className="lg:col-span-2">
                        <div className="bg-white rounded-[2rem] border border-pink/10 sakura-shadow overflow-hidden">
                            <div className="p-8 border-b border-pink/5 flex justify-between items-center">
                                <h3 className="font-playfair text-xl font-bold">In-Stock Magic</h3>
                                {products.some(p => p.stock < 5) && (
                                    <div className="flex items-center gap-2 text-red-400 text-[10px] font-bold tracking-widest uppercase bg-red-50 px-3 py-1 rounded-full">
                                        <AlertCircle size={14} /> Low stock detected
                                    </div>
                                )}
                            </div>

                            <div className="overflow-x-auto">
                                <table className="w-full text-left">
                                    <thead>
                                        <tr className="bg-cream/50">
                                            <th className="p-6 text-[10px] font-bold tracking-widest uppercase text-charcoal/40">Product</th>
                                            <th className="p-6 text-[10px] font-bold tracking-widest uppercase text-charcoal/40">Details</th>
                                            <th className="p-6 text-[10px] font-bold tracking-widest uppercase text-charcoal/40">Stock</th>
                                            <th className="p-6 text-[10px] font-bold tracking-widest uppercase text-charcoal/40 text-right">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-pink/5">
                                        {products.map((p) => (
                                            <tr key={p.id} className="hover:bg-cream/30 transition-colors">
                                                <td className="p-6">
                                                    <div className="flex items-center gap-4">
                                                        <div className="w-12 h-16 rounded-lg overflow-hidden shrink-0">
                                                            <img src={p.images?.[0]} alt="" className="w-full h-full object-cover" />
                                                        </div>
                                                        <div>
                                                            <div className="font-bold font-playfair">{p.name}</div>
                                                            <div className="text-[10px] text-accent tracking-widest uppercase">{p.sku}</div>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="p-6">
                                                    <div className="text-sm font-bold text-charcoal/80">₹{p.price}</div>
                                                    <div className="text-xs text-charcoal/40 capitalize">{p.category}</div>
                                                </td>
                                                <td className="p-6">
                                                    <div className={`text-sm font-bold ${p.stock < 5 ? "text-red-400" : "text-green-500"}`}>
                                                        {p.stock} units
                                                    </div>
                                                </td>
                                                <td className="p-6 text-right">
                                                    <div className="flex justify-end gap-2">
                                                        <button className="p-2 text-charcoal/40 hover:text-pink transition-colors">
                                                            <Edit2 size={16} />
                                                        </button>
                                                        <button className="p-2 text-charcoal/40 hover:text-red-400 transition-colors">
                                                            <Trash2 size={16} />
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                        {products.length === 0 && (
                                            <tr>
                                                <td colSpan={4} className="p-20 text-center">
                                                    <p className="text-charcoal/30 italic font-playfair text-lg">No creations yet. Start crafting!</p>
                                                </td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </section>
                </div>
            </main>
        </div>
    );
}
