"use client";

export const dynamic = "force-dynamic";

import React, { useState, useEffect } from "react";
import { auth } from "@/lib/firebase";
import { signInWithEmailAndPassword } from "firebase/auth";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Lock, Mail, Loader2 } from "lucide-react";
import Navbar from "@/components/Navbar";

export default function AdminLogin() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const router = useRouter();

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        try {
            await signInWithEmailAndPassword(auth, email, password);
            router.push("/admin/dashboard");
        } catch (err: any) {
            setError(err.message || "Failed to login. Please check your credentials.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="min-h-screen bg-cream flex items-center justify-center px-6">
            <Navbar />

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full max-w-md bg-white p-12 rounded-[3rem] sakura-shadow"
            >
                <div className="text-center mb-10">
                    <h1 className="text-4xl font-bold font-playfair mb-2">Gate to Meraki</h1>
                    <p className="text-charcoal/40 text-xs font-bold tracking-widest uppercase italic">Admin Access Only</p>
                </div>

                {error && (
                    <div className="mb-6 p-4 bg-red-50 text-red-500 text-sm rounded-2xl border border-red-100 italic">
                        {error}
                    </div>
                )}

                <form onSubmit={handleLogin} className="space-y-6">
                    <div className="relative">
                        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-pink" size={18} />
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Admin Email"
                            className="w-full pl-12 pr-6 py-4 bg-cream rounded-2xl border border-pink/10 outline-none focus:border-pink transition-all font-noto"
                            required
                        />
                    </div>

                    <div className="relative">
                        <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-pink" size={18} />
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Secret Key"
                            className="w-full pl-12 pr-6 py-4 bg-cream rounded-2xl border border-pink/10 outline-none focus:border-pink transition-all font-noto"
                            required
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full py-5 bg-charcoal text-white rounded-2xl font-bold tracking-widest hover:bg-lavender transition-all shadow-xl flex items-center justify-center gap-3 disabled:opacity-50"
                    >
                        {loading ? <Loader2 className="animate-spin" size={20} /> : "ENTERING STUDIO"}
                    </button>
                </form>

                <p className="mt-8 text-center text-charcoal/30 text-[10px] uppercase tracking-widest font-medium">
                    Protected by Beaded Meraki Security
                </p>
            </motion.div>
        </main>
    );
}
