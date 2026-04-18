import React from 'react';
import { motion } from 'framer-motion';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import LineWaves from '../components/ui/LineWaves';

const About = () => {
  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden relative">
      <Navbar />
      
      {/* 1. HERO ABOUT DENGAN LINEWAVES */}
      <section className="relative pt-40 pb-20 px-4 min-h-[90vh] flex items-center">
        {/* Background Animation - Menggunakan props sesuai spesifikasi ReactBits */}
        <div className="absolute inset-0 z-0 h-full w-full">
          <LineWaves
            speed={0.3}
            innerLineCount={32}
            outerLineCount={36}
            warpIntensity={1}
            rotation={-45}
            edgeFadeWidth={0}
            colorCycleSpeed={1}
            brightness={0.2}
            color1="#ffffff"
            color2="#ffffff"
            color3="#ffffff"
            enableMouseInteraction={true}
            mouseInfluence={2}
          />
        </div>

        {/* Content - Diberi z-10 agar berada di atas canvas */}
        <div className="max-w-7xl mx-auto relative z-10 w-full">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-[12vw] md:text-[8vw] font-black leading-[0.8] tracking-tighter mb-12"
          >
            WE ARE THE <br /> 
            <span className="text-zinc-700">DISTRIBUTION</span> <br /> 
            REVOLUTION.
          </motion.h1>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-end">
            <p className="text-xl md:text-2xl text-zinc-400 leading-relaxed max-w-xl">
              klipper lahir dari keresahan kreator yang sulit menjangkau pasar lebih luas. 
              Kami bukan sekadar agensi, kami adalah mesin pertumbuhan bagi konten Anda.
            </p>
            <div className="flex items-center gap-4 justify-end flex-grow">
              <div className="h-px bg-zinc-800 flex-grow max-w-[200px]"></div>
              <p className="text-sm text-zinc-500 uppercase tracking-widest">Since 2024</p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. STATS SECTION */}
      <section className="relative z-10 py-24 border-y border-zinc-900 bg-black">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
          <div>
            <h2 className="text-5xl font-bold mb-2">1M+</h2>
            <p className="text-zinc-500 text-sm uppercase tracking-widest">Daily Views</p>
          </div>
          <div>
            <h2 className="text-5xl font-bold mb-2">500+</h2>
            <p className="text-zinc-500 text-sm uppercase tracking-widest">Active Creators</p>
          </div>
          <div>
            <h2 className="text-5xl font-bold mb-2">Rp 1B+</h2>
            <p className="text-zinc-500 text-sm uppercase tracking-widest">Paid to Creators</p>
          </div>
          <div>
            <h2 className="text-5xl font-bold mb-2">50+</h2>
            <p className="text-zinc-500 text-sm uppercase tracking-widest">Partner Brands</p>
          </div>
        </div>
      </section>

      {/* 3. OUR STORY */}
      <section className="relative z-10 py-32 px-4 bg-black">
        <div className="max-w-5xl mx-auto">
          <h3 className="text-3xl font-bold mb-12 tracking-tight">Our Mission</h3>
          <p className="text-3xl md:text-5xl font-medium leading-tight text-zinc-300">
            "Memberdayakan kreativitas lokal melalui teknologi distribusi yang transparan dan berbasis data."
          </p>
        </div>
      </section>
    </div>
  );
};

export default About;