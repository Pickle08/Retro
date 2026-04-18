import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import LineWaves from '../components/ui/LineWaves';

// --- DATA MOCK ---
const clientsData = [
  {
    id: 1,
    name: "Samuel Christ",
    role: "Influencer",
    views: "75.850.000",
    videos: "2.460",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=1000&auto=format&fit=crop", 
  },
  {
    id: 2,
    name: "Ello MG",
    role: "Content Creator",
    views: "16.139.526",
    videos: "1.323",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1000&auto=format&fit=crop",
  },
  {
    id: 3,
    name: "Aidan Mirza",
    role: "Content Creator",
    views: "13.010.769",
    videos: "185",
    image: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=1000&auto=format&fit=crop",
  }
];

const marqueeInfluencers = [
  { name: "Aidan Mirza", role: "Content Creator", img: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=400" },
  { name: "Hindia", role: "Penyanyi", img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400" },
  { name: "Yura Yunita", role: "Penyanyi", img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=400" },
  { name: "David Noah", role: "Pengusaha", img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=400" },
];

const brands = [
  { name: "RUCAS", img: "/images/brand/RUCAS.jpg" },
  { name: "MD Pictures", img: "/images/brand/MD.webp" },
  { name: "Wispie", img: "/images/brand/wispie.webp" },
  { name: "voila.id", img: "/images/brand/voila.webp" },
  { name: "Noice", img: "/images/brand/noice.jpg" },
  { name: "AQUA", img: "/images/brand/aqua.webp" },
  { name: "Believe", img: "/images/brand/believe.webp" }
];

// Data Baru untuk Section 5 & 6
const musicData = [
  { id: 1, img: "/images/music/YURA.webp", title: "Yura Yunita" },
  { id: 2, img: "/images/music/JUDIKA.webp", title: "Judika" },
  { id: 3, img: "/images/music/HINDIA.webp", title: "Hindia" },
  { id: 4, img: "/images/music/Gangga.webp", title: "Gangga" },
  { id: 5, img: "/images/music/LombaSihir.webp", title: "Lomba Sihir" },
  { id: 6, img: "/images/music/Idgitaf.webp", title: "Idgitaf" },
  { id: 7, img: "/images/music/RAN.webp", title: "RAN" },
  { id: 8, img: "/images/music/Teddy.webp", title: "Teddy Adhitya" },
];

const filmData = [
  { id: 1, img: "/images/film/MARYAM.webp", title: "Maryam" },
  { id: 2, img: "/images/film/PELANGIDIMARS.webp", title: "Pelangi di Mars" },
  { id: 3, img: "/images/film/RESTAREA.webp", title: "Rest Area" },
  { id: 4, img: "/images/film/LATAHZAN.webp", title: "La Tahzan" },
];

const Client = () => {
  const [activeClient, setActiveClient] = useState(clientsData[0]);

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden relative font-sans">
      <Navbar />
      
      {/* SECTION 1: HERO DENGAN LINEWAVES */}
      <section className="relative h-screen flex flex-col items-center justify-center px-4">
        <div className="absolute inset-0 z-0">
          <LineWaves
            speed={0.4}
            innerLineCount={30}
            outerLineCount={40}
            warpIntensity={1.5}
            rotation={-45}
            brightness={0.15}
            color1="#ffffff" color2="#ffffff" color3="#ffffff"
            enableMouseInteraction={true}
          />
        </div>
        <div className="relative z-10 text-center max-w-4xl mx-auto">
          <p className="text-lg md:text-xl mb-4 text-zinc-400">Indonesia #1 Content Distribution Platform.</p>
          <h1 className="text-5xl md:text-7xl font-bold mb-8 tracking-tighter">Our Client Collaboration</h1>
          <p className="text-zinc-500 text-lg mb-10 max-w-2xl mx-auto italic">
            Hubungkan kreativitasmu dengan Brand ternama. Bayaran transparan berbasis performa views.
          </p>
          <button className="bg-white text-black px-10 py-4 rounded-full font-bold text-lg hover:bg-zinc-200 transition-colors">
            Join TERNAK KLIP.
          </button>
        </div>
      </section>

      {/* SECTION 2: INTERACTIVE DISPLAY */}
      <section className="relative z-10 py-32 px-4 bg-black border-t border-zinc-900">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-12">
          <div className="flex-1 relative min-h-[600px] bg-zinc-950 rounded-3xl overflow-hidden p-12 border border-zinc-800">
            <AnimatePresence mode="wait">
              <motion.div key={activeClient.id} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} className="relative z-10 flex flex-col h-full justify-between">
                <div>
                  <h2 className="text-5xl font-bold mb-2">{activeClient.name}</h2>
                  <p className="text-zinc-500 uppercase tracking-widest text-sm mb-12">{activeClient.role}</p>
                  <div className="space-y-8">
                    <div>
                      <p className="text-zinc-500 text-sm uppercase">Total views</p>
                      <p className="text-6xl font-black">{activeClient.views}</p>
                    </div>
                    <div>
                      <p className="text-zinc-500 text-sm uppercase">Total videos</p>
                      <p className="text-6xl font-black">{activeClient.videos}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
            <motion.img key={`img-${activeClient.id}`} src={activeClient.image} animate={{ opacity: 0.4 }} className="absolute right-0 top-0 h-full w-2/3 object-cover grayscale" />
            <div className="absolute inset-0 bg-gradient-to-r from-black via-black/20 to-transparent z-0" />
          </div>
          <div className="w-full lg:w-80 space-y-4">
            {clientsData.map((client) => (
              <button key={client.id} onClick={() => setActiveClient(client)} className={`w-full flex items-center gap-4 p-4 rounded-2xl border transition-all ${activeClient.id === client.id ? 'bg-white text-black border-white' : 'bg-zinc-900 border-zinc-800 hover:border-zinc-700'}`}>
                <img src={client.image} alt={client.name} className="w-12 h-12 rounded-full object-cover" />
                <div className="text-left font-bold text-sm">
                  <p>{client.name}</p>
                  <p className="text-xs opacity-60 font-normal">{client.role}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: INFLUENCERS */}
        <section className="py-24 bg-black overflow-hidden border-t border-zinc-900">
        <div className="max-w-7xl mx-auto px-4 mb-16">
            <h2 className="text-5xl font-bold tracking-tighter">Influencers</h2>
        </div>
        
        <div className="flex relative">
            <motion.div 
                className="flex gap-16 whitespace-nowrap"
                // KUNCI: Animasi bergerak dari 0 ke -50% dari total panjang konten
                animate={{ x: ["0%", "-50%"] }} 
                transition={{ 
                    repeat: Infinity, 
                    duration: 30, 
                    ease: "linear" 
                }}
                >
            {/* Duplikasi array marqueeInfluencers sebanyak 4x atau lebih 
                untuk memastikan tidak ada gap kosong saat loop */}
            {[...marqueeInfluencers, ...marqueeInfluencers, ...marqueeInfluencers, ...marqueeInfluencers].map((item, idx) => (
                <div key={idx} className="flex flex-col items-center min-w-[180px]">
                <div className="w-36 h-36 rounded-full overflow-hidden mb-4 border-2 border-zinc-800">
                    <img 
                    src={item.img} 
                    alt={item.name} 
                    className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500" 
                    />
                </div>
                <h3 className="font-bold text-lg text-white">{item.name}</h3>
                <p className="text-zinc-500 text-xs uppercase tracking-widest">{item.role}</p>
                </div>
            ))}
            </motion.div>
        </div>
        </section>

      {/* SECTION 4: BRANDS */}
      <section className="py-24 bg-black border-t border-zinc-900 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-5xl font-bold tracking-tighter mb-16">Brands</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {brands.map((brand, i) => (
              <div key={i} className="aspect-square bg-zinc-900/40 border border-zinc-800 rounded-[2rem] flex flex-col items-center justify-center p-8 transition-all hover:bg-zinc-800">
                {/* Container Logo Bulat */}
                <div className="w-24 h-24 mb-4 rounded-full overflow-hidden bg-black border border-zinc-800 flex items-center justify-center">
                  <img 
                    src={brand.img} 
                    alt={brand.name} 
                    className="w-full h-full object-cover filter grayscale hover:grayscale-0 transition-all duration-300"
                  />
                </div>
                <span className="font-bold text-zinc-400 text-sm">{brand.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: MUSIC */}
      <section className="py-24 bg-black border-t border-zinc-900 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-5xl font-bold tracking-tighter mb-16 text-white">Music</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {musicData.map((item) => (
              <motion.div key={item.id} whileHover={{ scale: 1.02 }} className="group relative aspect-square overflow-hidden rounded-2xl bg-zinc-900">
                <img src={item.img} alt={item.title} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-6 opacity-0 group-hover:opacity-100 transition-opacity">
                  <p className="font-bold text-xl">{item.title}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6: FILMS */}
      <section className="py-24 bg-black border-t border-zinc-900 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-5xl font-bold tracking-tighter mb-16 text-white">Films</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {filmData.map((item) => (
              <motion.div key={item.id} whileHover={{ y: -10 }} className="flex flex-col gap-4">
                <div className="aspect-[2/3] overflow-hidden rounded-2xl bg-zinc-900 shadow-2xl">
                  <img src={item.img} alt={item.title} className="h-full w-full object-cover" />
                </div>
                <h3 className="text-xl font-bold text-zinc-300">{item.title}</h3>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Client;