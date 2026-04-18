import React from 'react';
import { motion } from 'framer-motion';

const FloatingCard = ({ image, name, views, className }) => {
  // Parsing rotasi awal dari className (misal: "rotate-[-10deg]" jadi -10)
  const rotationMatch = className.match(/rotate-\[(-?\d+)deg\]/);
  const initialRotation = rotationMatch ? parseInt(rotationMatch[1]) : 0;

  return (
    <motion.div
      // Tambahkan z-30 agar berada di atas background tapi di bawah Navbar
      className={`absolute rounded-3xl overflow-hidden shadow-2xl border border-white/10 bg-zinc-950 pointer-events-auto z-30 ${className}`}
      
      initial={{ opacity: 0, y: 20, rotate: initialRotation }}
      animate={{ opacity: 1, y: 0, rotate: initialRotation }}
      transition={{ type: "spring", stiffness: 50, damping: 20 }}

      // EFEK HOVER - Kita paksa pakai !important lewat style jika perlu
      whileHover={{ 
        scale: 1.1, 
        rotate: 0, // Kartu jadi lurus saat di-hover biar enak dibaca
        zIndex: 100, // Naik ke paling depan saat disentuh
        boxShadow: "0 0 40px rgba(255,255,255,0.15)"
      }}
    >
      <img src={image} alt={name} className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity" />
      
      <div className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-black via-black/80 to-transparent">
        <p className="text-lg font-bold text-white">{name}</p>
        <p className="text-sm text-zinc-400">{views}</p>
      </div>
    </motion.div>
  );
};

export default FloatingCard;