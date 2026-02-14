import {
    collection,
    addDoc,
    updateDoc,
    deleteDoc,
    doc,
    getDocs,
    getDoc,
    query,
    where,
    orderBy
} from "firebase/firestore";
import { db } from "../firebase";

export interface Product {
    id?: string;
    name: string;
    price: number;
    image: string; // Featured image
    images?: string[]; // Gallery images
    description: string;
    category: string;
    stock: number;
    isLimited: boolean;
    isFeatured: boolean;
    materials?: string;
    time?: string;
    createdAt?: any;
}

const COLLECTION_NAME = "products";

export const ProductService = {
    // Get all products
    async getAllProducts() {
        if (!db) return [];
        try {
            const q = query(collection(db, COLLECTION_NAME), orderBy("createdAt", "desc"));
            const querySnapshot = await getDocs(q);
            return querySnapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            })) as Product[];
        } catch (error) {
            console.error("Error fetching products:", error);
            return [];
        }
    },

    // Get single product
    async getProductById(id: string) {
        if (!db) return null;
        try {
            const docRef = doc(db, COLLECTION_NAME, id);
            const docSnap = await getDoc(docRef);
            if (docSnap.exists()) {
                return { id: docSnap.id, ...docSnap.data() } as Product;
            }
            return null;
        } catch (error) {
            console.error("Error fetching product:", error);
            return null;
        }
    },

    // Get featured products
    async getFeaturedProducts() {
        if (!db) return [];
        try {
            const q = query(
                collection(db, COLLECTION_NAME),
                where("isFeatured", "==", true)
            );
            const querySnapshot = await getDocs(q);
            return querySnapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            })) as Product[];
        } catch (error) {
            console.error("Error fetching featured products:", error);
            return [];
        }
    },

    // Add new product (Admin)
    async addProduct(product: Omit<Product, "id">) {
        if (!db) throw new Error("Database not initialized");
        try {
            const docRef = await addDoc(collection(db, COLLECTION_NAME), {
                ...product,
                createdAt: new Date().toISOString()
            });
            return docRef.id;
        } catch (error) {
            console.error("Error adding product:", error);
            throw error;
        }
    },

    // Delete product (Admin)
    async deleteProduct(id: string) {
        if (!db) throw new Error("Database not initialized");
        try {
            await deleteDoc(doc(db, COLLECTION_NAME, id));
            return true;
        } catch (error) {
            console.error(`Error deleting product ${id}:`, error);
            throw error;
        }
    },

    // Seed initial data
    async seedProducts() {
        if (!db) throw new Error("Database not initialized");
        const initialProducts: Omit<Product, "id">[] = [
            {
                name: "Moonlight Sakura Earrings",
                price: 1299,
                image: "https://images.unsplash.com/photo-1535633302704-5021ed1d8b7a?q=80&w=1000&auto=format&fit=crop",
                images: ["https://images.unsplash.com/photo-1535633302704-5021ed1d8b7a?q=80&w=1000&auto=format&fit=crop"],
                description: "Handcrafted earrings inspired by the cherry blossoms in the moonlight. Ethereal and delicate.",
                category: "earrings",
                materials: "Seeded beads, sterling silver hooks",
                time: "3-5 business days",
                stock: 3,
                isLimited: true,
                isFeatured: true
            },
            {
                name: "Ethereal Pearl Choker",
                price: 2499,
                image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=1000&auto=format&fit=crop",
                images: ["https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=1000&auto=format&fit=crop"],
                description: "A timeless choker featuring high-grade pearls and a hint of magic.",
                category: "necklaces",
                materials: "Freshwater pearls, gold-plated clasp",
                time: "2-4 business days",
                stock: 12,
                isLimited: false,
                isFeatured: true
            },
            {
                name: "Forest Spirit Bracelet",
                price: 899,
                image: "https://images.unsplash.com/photo-1611085583191-a3b13634bb9b?q=80&w=1000&auto=format&fit=crop",
                images: ["https://images.unsplash.com/photo-1611085583191-a3b13634bb9b?q=80&w=1000&auto=format&fit=crop"],
                description: "A bracelet woven with the energy of old growth forests.",
                category: "bracelets",
                materials: "Matte finish beads, durable elastic cord",
                time: "1-2 business days",
                stock: 2,
                isLimited: true,
                isFeatured: false
            },
            {
                name: "Celestial Drop Pendant",
                price: 1899,
                image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=1000&auto=format&fit=crop",
                images: ["https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=1000&auto=format&fit=crop"],
                description: "A pendant that captures the essence of a falling star.",
                category: "necklaces",
                materials: "Glass crystals, silver chain",
                time: "3-4 business days",
                stock: 8,
                isLimited: false,
                isFeatured: true
            }
        ];

        for (const prod of initialProducts) {
            await this.addProduct(prod);
        }
    },

    // Seed Instagram Products
    async seedInstagramProducts() {
        if (!db) throw new Error("Database not initialized");

        // Check for duplicates before adding
        const existing = await this.getAllProducts();

        const instaProducts: Omit<Product, "id">[] = [
            {
                name: "Strawberry Phone Charm",
                price: 140,
                image: "https://images.unsplash.com/photo-1550955295-a82928507c91?q=80&w=600&auto=format&fit=crop", // placeholder
                images: ["https://images.unsplash.com/photo-1550955295-a82928507c91?q=80&w=600&auto=format&fit=crop"],
                description: "Sweet strawberry charm for your phone. Handcrafted with love.",
                category: "phone-charms",
                materials: "Resin, beads",
                time: "1-2 days",
                stock: 10,
                isLimited: false,
                isFeatured: true
            },
            {
                name: "Anime Character Charm",
                price: 120,
                image: "https://images.unsplash.com/photo-1578632767115-351597cf2477?q=80&w=600&auto=format&fit=crop", // placeholder (anime concept)
                images: ["https://images.unsplash.com/photo-1578632767115-351597cf2477?q=80&w=600&auto=format&fit=crop"],
                description: "Carry your favorite characters with you. Available in multiple designs including Eren, Mikasa, Maomao, Jinshi.",
                category: "phone-charms",
                materials: "Beads, charms",
                time: "2-3 days",
                stock: 20,
                isLimited: false,
                isFeatured: false
            },
            {
                name: "Starfish Initial Keychain",
                price: 180,
                image: "https://images.unsplash.com/photo-1596464716127-f2a82984de30?q=80&w=600&auto=format&fit=crop", // placeholder (seashells)
                images: ["https://images.unsplash.com/photo-1596464716127-f2a82984de30?q=80&w=600&auto=format&fit=crop"],
                description: "Custom initial keychain with a cute starfish charm. Perfect for beach lovers.",
                category: "keychains",
                materials: "Acyclic beads, alloy",
                time: "1-2 days",
                stock: 15,
                isLimited: false,
                isFeatured: true
            },
            {
                name: "Gothic Cross Chain",
                price: 250,
                image: "https://images.unsplash.com/photo-1599643477877-537ef527ba4d?q=80&w=600&auto=format&fit=crop", // placeholder (gothic jewelry)
                images: ["https://images.unsplash.com/photo-1599643477877-537ef527ba4d?q=80&w=600&auto=format&fit=crop"],
                description: "Stainless steel chain with a gothic metal cross pendant.",
                category: "necklaces",
                materials: "Stainless steel",
                time: "Ready to ship",
                stock: 0, // Sold out
                isLimited: true,
                isFeatured: false
            },
            {
                name: "Stellar Bracelet",
                price: 100,
                image: "https://images.unsplash.com/photo-1611085583191-a3b13634bb9b?q=80&w=600&auto=format&fit=crop", // placeholder (bracelet)
                images: ["https://images.unsplash.com/photo-1611085583191-a3b13634bb9b?q=80&w=600&auto=format&fit=crop"],
                description: "Delicate silver bracelet with stellar vibes.",
                category: "bracelets",
                materials: "Seed beads, silver accents",
                time: "1 day",
                stock: 25,
                isLimited: false,
                isFeatured: false
            },
            {
                name: "Flower Phone Charm (Pink/Blue)",
                price: 180,
                image: "https://images.unsplash.com/photo-1598532163257-ae3c6b2524b6?q=80&w=600&auto=format&fit=crop", // placeholder (floral)
                images: ["https://images.unsplash.com/photo-1598532163257-ae3c6b2524b6?q=80&w=600&auto=format&fit=crop"],
                description: "Cute flower phone charm available in Pink and Blue variants.",
                category: "phone-charms",
                materials: "Acrylic beads",
                time: "1-2 days",
                stock: 12,
                isLimited: false,
                isFeatured: true
            }
        ];

        for (const prod of instaProducts) {
            // Avoid duplicates by name
            if (!existing.some(e => e.name === prod.name)) {
                await this.addProduct(prod);
            }
        }
    }
};
