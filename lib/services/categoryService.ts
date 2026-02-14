import {
    collection,
    addDoc,
    deleteDoc,
    doc,
    getDocs,
    query,
    orderBy
} from "firebase/firestore";
import { db } from "../firebase";

export interface Category {
    id?: string;
    name: string;
    slug: string;
}

const COLLECTION_NAME = "categories";

export const CategoryService = {
    async getAllCategories() {
        if (!db) return [];
        try {
            const q = query(collection(db, COLLECTION_NAME), orderBy("name"));
            const querySnapshot = await getDocs(q);
            return querySnapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            })) as Category[];
        } catch (error) {
            console.error("Error fetching categories:", error);
            // Return defaults if fetch fails or empty (for seamless transition)
            return [];
        }
    },

    async addCategory(name: string) {
        if (!db) throw new Error("Database not initialized");
        try {
            const slug = name.toLowerCase().trim().replace(/[^\w\s-]/g, '').replace(/[\s_-]+/g, '-');
            const docRef = await addDoc(collection(db, COLLECTION_NAME), {
                name: name.trim(),
                slug
            });
            return { id: docRef.id, name: name.trim(), slug };
        } catch (error) {
            console.error("Error adding category:", error);
            throw error;
        }
    },

    async deleteCategory(id: string) {
        if (!db) throw new Error("Database not initialized");
        try {
            await deleteDoc(doc(db, COLLECTION_NAME, id));
            return true;
        } catch (error) {
            console.error(`Error deleting category ${id}:`, error);
            throw error;
        }
    },

    async seedCategories() {
        if (!db) return;
        const current = await this.getAllCategories();
        if (current.length > 0) return;

        const defaults = ["Necklaces", "Earrings", "Bracelets", "Phone Charms", "Keychains", "Other"];
        for (const name of defaults) {
            await this.addCategory(name);
        }
    }
};
