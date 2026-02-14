"use client";

import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import ProductCard from "@/components/ProductCard";
import Magnetic from "@/components/Magnetic";
import { motion } from "framer-motion";
import { MessageCircle, Instagram } from "lucide-react";
import { ProductService, Product } from "@/lib/services/productService";

export default function Home() {
  const [featuredProducts, setFeaturedProducts] = React.useState<Product[]>([]);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    const fetchProducts = async () => {
      const products = await ProductService.getFeaturedProducts();
      // If no products in DB yet, we can use some defaults or show empty
      setFeaturedProducts(products);
      setLoading(false);
    };
    fetchProducts();
  }, []);

  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />

      {/* Featured Collection */}
      <section id="collection" className="py-20 md:py-32 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 md:mb-24 px-4">
            <span className="text-pink font-cormorant text-xl md:text-2xl italic mb-4 block">Hand-picked curation</span>
            <h2 className="text-4xl md:text-6xl font-bold font-playfair mb-6 tracking-tight">The Floral Collection</h2>
            <div className="w-24 h-1 bg-pink/20 mx-auto" />
          </div>

          {loading ? (
            <div className="flex flex-col items-center justify-center py-20 grayscale opacity-50">
              <div className="w-10 h-10 border-2 border-lavender border-t-transparent rounded-full animate-spin mb-4" />
              <p className="text-[10px] font-bold tracking-[0.3em] text-charcoal/30 uppercase">Whispering to the vault...</p>
            </div>
          ) : featuredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-8">
              {featuredProducts.map((product) => (
                <ProductCard key={product.id} {...product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16 md:py-24 bg-cream/30 rounded-[3rem] border border-dashed border-pink/20 px-6">
              <p className="font-playfair text-2xl md:text-3xl text-charcoal/40 italic mb-6">"Wait for the next bloom..."</p>
              <p className="text-[10px] font-bold tracking-[0.3em] text-charcoal/30 uppercase max-w-sm mx-auto leading-relaxed">We are currently curating the next collection. Please check back later or visit our studio.</p>
            </div>
          )}
        </div>
      </section>

      {/* Story Section */}
      <section id="story" className="py-20 md:py-32 px-6 bg-cream/30 overflow-hidden relative">
        <div className="absolute top-0 right-0 w-64 h-64 bg-pink/5 rounded-full blur-3xl -z-10" />
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24 items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative px-2 md:px-0"
          >
            <div className="aspect-[4/5] rounded-[2.5rem] md:rounded-[4.5rem] overflow-hidden shadow-[0_30px_60px_-15px_rgba(255,202,212,0.4)] group border-8 border-white bg-white">
              <img
                src="/images/brand/meraki_story.jpg"
                alt="Crafting Process"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[2s]"
              />
              <div className="absolute inset-0 bg-lavender/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
            </div>
            <motion.div
              animate={{ y: [0, 20, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-10 -left-10 w-56 h-56 bg-lavender/10 rounded-full -z-10 blur-3xl"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-center md:text-left pt-8 md:pt-0"
          >
            <span className="text-pink font-cormorant text-2xl md:text-3xl italic mb-4 block">Handmade with heart</span>
            <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold font-playfair mb-8 leading-[1.1] tracking-tight">Handcrafted with Soul, <br className="hidden md:block" /> Worn with Magic</h2>
            <p className="text-charcoal/70 font-noto leading-relaxed mb-10 text-base md:text-xl px-2 md:px-0">
              Inspired by the slow, dreamy pacing of Studio Ghibli films, Beaded Meraki was born from a desire to create jewellery that carries a piece of the maker's soul.
              <br className="hidden md:block" /><br />
              We believe in the concept of 'Meraki'—leaving a piece of yourself in your work. Each bead is chosen for its unique character.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Meet the Artist Section */}
      <section className="py-20 md:py-32 px-6 bg-white overflow-hidden relative">
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-lavender/5 rounded-full blur-[100px] -z-10" />
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row-reverse gap-16 md:gap-24 items-center">
          <motion.div
            initial={{ opacity: 0, x: 100, rotate: 10 }}
            whileInView={{ opacity: 1, x: 0, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="w-full md:w-1/2 px-2 md:px-0"
          >
            <div className="relative aspect-[3/4] max-w-sm md:max-w-md mx-auto rounded-[3.5rem] md:rounded-[5rem] overflow-hidden shadow-2xl shadow-pink/10 group border-8 border-cream/50">
              <img
                src="/images/brand/author.png"
                alt="The Jewelry Maker"
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-lavender/30 via-transparent to-transparent" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full md:w-1/2 text-center md:text-left"
          >
            <span className="text-accent font-cormorant text-2xl md:text-3xl italic mb-4 block">The Soul behind Beaded Meraki</span>
            <h2 className="text-4xl md:text-6xl font-bold font-playfair mb-8 leading-[1.1] tracking-tight text-charcoal">Meet the Artist</h2>
            <p className="text-charcoal/70 font-noto leading-loose mb-12 text-base md:text-xl italic px-4 md:px-0 opacity-80">
              "I started Beaded Meraki as a sanctuary for my creativity. For me, beads are not just accessories; they are tiny capsules of emotion. Every piece I create is a conversation between my hands and my heart."
            </p>
            <div className="flex items-center justify-center md:justify-start gap-6">
              <div className="w-16 h-16 md:w-20 md:h-20 rounded-full overflow-hidden border-2 border-pink/30 shrink-0 shadow-lg p-1 bg-white">
                <img src="/images/brand/author.png" alt="Profile" className="w-full h-full object-cover rounded-full" />
              </div>
              <div className="text-left">
                <span className="block font-playfair text-xl md:text-2xl font-bold text-charcoal">Dream Weaver</span>
                <span className="block text-[9px] md:text-[10px] font-bold tracking-[0.4em] uppercase text-pink mt-1">Founder & Artist</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Limited Drop Section */}
      <section id="limited" className="py-24 md:py-40 px-6 bg-charcoal text-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_70%_30%,rgba(200,182,255,0.1),transparent)] pointer-events-none" />
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <span className="text-pink font-bold tracking-[0.4em] uppercase text-[10px] md:text-xs mb-6 block">Current Event</span>
          <h2 className="text-4xl md:text-8xl font-bold font-playfair mb-8 italic tracking-tight">Moonlight Sakura Drop</h2>
          <p className="text-white/50 font-noto mb-16 max-w-xl mx-auto text-sm md:text-lg px-6 leading-relaxed">
            A celebration of the ephemeral beauty of cherry blossoms under the silver moon.
            Only 20 sets created. Once they fly away, they are gone forever.
          </p>

          {/* Countdown Simulation */}
          <div className="flex justify-center gap-6 md:gap-16 mb-20 px-4">
            {[
              { label: "DAYS", val: "02" },
              { label: "HRS", val: "14" },
              { label: "MINS", val: "45" },
            ].map((item, i) => (
              <div key={i} className="text-center group">
                <div className="text-5xl md:text-[7rem] font-playfair font-bold text-lavender group-hover:scale-110 group-hover:text-white transition-all duration-500 cursor-default leading-none">
                  {item.val}
                </div>
                <div className="text-[8px] md:text-[10px] tracking-[0.5em] font-bold mt-6 opacity-30 uppercase">{item.label}</div>
              </div>
            ))}
          </div>

          <motion.button
            whileHover={{ scale: 1.05, y: -5 }}
            whileTap={{ scale: 0.95 }}
            className="px-14 md:px-20 py-5 md:py-7 bg-lavender text-charcoal rounded-full font-bold tracking-[0.3em] text-[10px] md:text-xs shadow-[0_20px_50px_rgba(200,182,255,0.3)] transition-all uppercase"
          >
            SECURE YOUR PIECE
          </motion.button>
        </div>
      </section>

      {/* Social Garden Section */}
      <section className="py-24 md:py-40 px-6 bg-cream/10 overflow-hidden relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 md:mb-28 px-4">
            <span className="text-accent font-cormorant text-2xl md:text-3xl italic mb-4 block tracking-widest uppercase">Our Social Garden</span>
            <h2 className="text-4xl md:text-7xl font-bold font-playfair mb-8 leading-tight tracking-tight">Follow the Magic</h2>
            <a
              href="https://www.instagram.com/beaded_meraki/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-pink font-bold tracking-[0.3em] text-[10px] md:text-xs hover:text-lavender transition-all inline-flex items-center gap-2 border-b-2 border-pink/10 pb-2 px-4"
            >
              <Instagram size={14} /> @BEADED_MERAKI
            </a>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 md:gap-6 px-2 md:px-0">
            {[
              "/images/brand/magic-1.png",
              "/images/brand/magic-2.png",
              "/images/brand/magic-3.png",
              "/images/brand/magic-4.png",
              "/images/brand/magic-5.png",
              "/images/brand/magic-6.png"
            ].map((src, i) => (
              <motion.a
                key={i}
                href="https://www.instagram.com/beaded_meraki/"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05, y: -8, rotate: i % 2 === 0 ? 1 : -1 }}
                className="aspect-square rounded-[1.5rem] md:rounded-[2.5rem] overflow-hidden bg-white shadow-2xl shadow-pink/5 block relative group border-2 border-transparent hover:border-pink/10 transition-all duration-500"
              >
                <img
                  src={src}
                  alt="Social preview"
                  className="w-full h-full object-cover group-hover:scale-110 transition-all duration-1000"
                />
                <div className="absolute inset-0 bg-lavender/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-[4px]">
                  <div className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-white/20 flex items-center justify-center border border-white/40">
                    <Instagram className="text-white drop-shadow-lg" size={32} />
                  </div>
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 md:py-48 px-6 text-center bg-white relative overflow-hidden">
        <motion.div
          animate={{ rotate: 360, scale: [1, 1.1, 1] }}
          transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
          className="absolute -top-40 -right-40 w-96 h-96 border-2 border-dashed border-pink/10 rounded-full"
        />
        <div className="max-w-4xl mx-auto relative z-10 px-4">
          <h2 className="text-5xl md:text-[6rem] font-bold font-playfair mb-12 leading-[1] tracking-tight text-charcoal">Ready to wear <br /> your magic?</h2>
          <p className="text-charcoal/60 mb-16 text-lg md:text-2xl leading-relaxed max-w-2xl mx-auto">
            Connect with us on WhatsApp for custom orders or to inquire about our latest pieces. Every dream deserves a bead.
          </p>
          <div className="flex justify-center">
            <Magnetic>
              <a
                href="https://wa.me/919999999999"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-6 px-12 md:px-20 py-6 md:py-8 bg-[#25D366] text-white rounded-full font-bold tracking-[0.3em] text-[10px] md:text-xl shadow-[0_30px_60px_-10px_rgba(37,211,102,0.4)] hover:shadow-[0_40px_80px_-10px_rgba(37,211,102,0.5)] transition-all glow-button relative overflow-hidden group"
              >
                <div className="absolute inset-0 bg-white/20 -translate-x-full group-hover:translate-x-0 transition-transform duration-700" />
                <MessageCircle size={32} className="relative z-10" />
                <span className="relative z-10">ORDER ON WHATSAPP</span>
              </a>
            </Magnetic>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
