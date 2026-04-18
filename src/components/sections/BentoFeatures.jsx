import React from 'react';
import { motion } from 'framer-motion';

const BentoFeatures = () => {
  return (
    <section className="py-24 bg-black px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="mb-16">
          <h2 className="text-4xl md:text-6xl font-extrabold tracking-tighter text-white mb-4">
            Maximize your potential.
          </h2>
          <p className="text-zinc-500 text-lg md:text-xl max-w-2xl">
            Sistem distribusi konten yang dirancang untuk membantu kreator tumbuh lebih cepat dan efisien.
          </p>
        </div>

        {/* Grid Container */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[300px] md:auto-rows-[250px]">
          
          {/* Card 1: Large (Kiri) */}
          <motion.div 
            whileHover={{ y: -5 }}
            className="md:col-span-2 md:row-span-2 bg-zinc-900/40 border border-white/5 rounded-[2.5rem] p-10 flex flex-col justify-between relative overflow-hidden group"
          >
            <div>
              <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">High-Performance Dashboard</h3>
              <p className="text-zinc-400 text-lg max-w-md">Pantau performa setiap konten, views, dan estimasi pendapatan secara real-time dengan akurasi tinggi.</p>
            </div>
            <div className="bg-white/10 w-fit px-6 py-2 rounded-full text-white font-bold backdrop-blur-sm">
              Live Tracker Active
            </div>
            {/* Dekorasi Cahaya */}
            <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-white/5 rounded-full blur-[100px] group-hover:bg-white/10 transition-all duration-700" />
          </motion.div>

          {/* Card 2: Medium (Kanan Atas) */}
          <motion.div 
            whileHover={{ y: -5 }}
            className="bg-zinc-900/40 border border-white/5 rounded-[2.5rem] p-8 flex flex-col justify-center gap-4 text-center hover:bg-zinc-800/50 transition-colors"
          >
            <div className="text-5xl">💸</div>
            <h3 className="text-2xl font-bold text-white leading-tight">Fast & Secure Payout</h3>
            <p className="text-zinc-500 text-sm">Pembayaran transparan langsung ke rekeningmu.</p>
          </motion.div>

          {/* Card 3: Medium (Kanan Bawah) */}
          <motion.div 
            whileHover={{ y: -5 }}
            className="bg-white rounded-[2.5rem] p-8 flex flex-col justify-between group cursor-pointer"
          >
            <p className="text-black text-xl font-black leading-none tracking-tighter">JOIN 10,000+ CREATORS ACROSS INDONESIA.</p>
            <div className="flex items-center justify-between">
              <span className="text-black font-bold border-b-2 border-black">Get Started</span>
              <div className="w-10 h-10 bg-black rounded-full flex items-center justify-center text-white group-hover:translate-x-2 transition-transform">
                →
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default BentoFeatures;