import React from 'react';
import { motion } from 'framer-motion';

const brands = [
  "Timothy Ronald", "Suli.ai", "VND Clipper", "Akademi Crypto", 
  "Brand X", "Creator Y", "Digital Agency", "Tech StartUp"
];

const Marquee = () => {
  return (
    <div className="py-24 bg-black overflow-hidden flex flex-col gap-12">
      <p className="text-zinc-500 text-center text-xs md:text-sm font-semibold tracking-[0.3em] uppercase">
        Trusted by world-class creators & brands
      </p>

      {/* Container dengan efek MASKING (Fade di kiri-kanan) */}
      <div className="relative flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_20%,black_80%,transparent)]">
        <motion.div 
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="flex flex-nowrap gap-16 whitespace-nowrap min-w-full items-center"
        >
          {[...brands, ...brands].map((brand, index) => (
            <div key={index} className="flex items-center">
              <span className="text-3xl md:text-5xl font-extrabold text-zinc-800 hover:text-white transition-all duration-500 cursor-default tracking-tighter italic">
                {brand}
              </span>
            </div>
          ))}
        </motion.div>
      </div>

      <div className="max-w-6xl mx-auto w-full border-b border-zinc-900/50" />
    </div>
  );
};

export default Marquee;