"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

interface ProductCardProps {
    id?: string;
    name: string;
    price: number;
    image: string;
    stock: number;
    isFeatured?: boolean;
    isLimited?: boolean;
}

const ProductCard: React.FC<ProductCardProps> = ({
    id,
    name,
    price,
    image,
    stock,
    isFeatured,
    isLimited,
}) => {
    const [imgSrc, setImgSrc] = React.useState(image);

    React.useEffect(() => {
        setImgSrc(image);
    }, [image]);

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="group relative bg-white rounded-3xl overflow-hidden sakura-shadow hover:shadow-2xl transition-all duration-500"
        >
            {/* Labels */}
            <div className="absolute top-4 left-4 z-10 flex flex-col gap-2">
                {isLimited && (
                    <span className="bg-charcoal text-white text-[10px] px-3 py-1 rounded-full font-bold tracking-widest uppercase">
                        Limited Drop
                    </span>
                )}
                {stock < 5 && stock > 0 && (
                    <span className="bg-pink text-white text-[10px] px-3 py-1 rounded-full font-bold tracking-widest uppercase">
                        Only {stock} Left
                    </span>
                )}
            </div>

            <Link href={`/products/${id || "#"}`} className="block relative aspect-[4/5] overflow-hidden">
                <Image
                    src={imgSrc}
                    onError={() => setImgSrc("/images/brand/hero_product.jpg")}
                    alt={name}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-1000 ease-out"
                />
                <motion.div
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                    className="absolute inset-0 bg-gradient-to-t from-lavender/40 to-transparent flex items-end justify-center pb-8"
                >
                    <span className="bg-white/90 backdrop-blur-md px-6 py-2 rounded-full text-[10px] font-bold tracking-[0.2em] text-charcoal shadow-lg">
                        DISCOVER MAGIC
                    </span>
                </motion.div>
            </Link>

            <div className="p-6 text-center">
                <Link href={`/products/${id || "#"}`}>
                    <h3 className="font-playfair text-xl font-bold text-charcoal mb-2 group-hover:text-pink transition-colors duration-300">
                        {name}
                    </h3>
                </Link>
                <div className="text-pink font-bold tracking-widest text-sm">
                    ₹{price.toLocaleString()}
                </div>
            </div>
        </motion.div>
    );
};

export default ProductCard;
