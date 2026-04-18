import React from 'react';
import { motion } from 'framer-motion';

// Kita pakai SVG manual untuk logo medsos agar tidak error import lagi
const TikTokIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-12 h-12 md:w-16 md:h-16">
    <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
  </svg>
);

const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-12 h-12 md:w-16 md:h-16">
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const YoutubeIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-12 h-12 md:w-16 md:h-16">
    <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 2-2 68.4 68.4 0 0 1 15 0 2 2 0 0 1 2 2 24.12 24.12 0 0 1 0 10 2 2 0 0 1-2 2 68.4 68.4 0 0 1-15 0 2 2 0 0 1-2-2z" />
    <path d="m10 15 5-3-5-3z" />
  </svg>
);

const FacebookIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-12 h-12 md:w-16 md:h-16">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const creators = [
  { id: 1, name: 'Polar Melvin', role: 'Content Creator', image: '/images/collaboration/MELVIN.webp' },
  { id: 2, name: 'Ibnu Wardani', role: 'Content Creator', image: '/images/collaboration/IBNU.webp' },
  { id: 3, name: 'Gangga', role: 'Penyanyi', image: '/images/collaboration/Gangga.webp' },
  { id: 4, name: 'Idgitaf', role: 'Penyanyi', image: '/images/collaboration/Idgitaf.webp' },
  { id: 5, name: 'RAN', role: 'Penyanyi', image: '/images/collaboration/RAN.webp' },
  { id: 6, name: 'Teddy Adithya', role: 'Penyanyi', image: '/images/collaboration/Teddy.webp' },
  { id: 7, name: 'Andrew Susanto', role: 'Pengusaha', image: '/images/collaboration/ANDREW.webp' },
  { id: 8, name: 'Iben MA', role: 'Content Creator', image: '/images/collaboration/IBEN.webp' },
];

const platforms = [
  { id: 1, name: 'TikTok', icon: TikTokIcon, link: '#' },
  { id: 2, name: 'Instagram', icon: InstagramIcon, link: '#' },
  { id: 3, name: 'Facebook', icon: FacebookIcon, link: '#' },
  { id: 4, name: 'YouTube', icon: YoutubeIcon, link: '#' },
];

const CollaboratorsPlatform = () => {
  return (
    <section className="py-24 bg-black px-4 flex flex-col items-center">
      <div className="max-w-7xl w-full mb-28 text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tighter mb-16">Our Collaborators</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-8 gap-x-8 gap-y-12">
          {creators.map((creator, index) => (
            <motion.div key={creator.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.1 }} className="flex flex-col items-center">
              <div className="w-20 h-20 md:w-24 md:h-24 rounded-full overflow-hidden mb-4 border border-zinc-800">
                <img src={creator.image} alt={creator.name} className="w-full h-full object-cover" />
              </div>
              <p className="text-sm font-bold text-white">{creator.name}</p>
              <p className="text-xs text-zinc-500">{creator.role}</p>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="max-w-4xl w-full text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tighter mb-16">Platform</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {platforms.map((platform) => (
            <div key={platform.id} className="group bg-zinc-900/40 border border-white/5 rounded-3xl p-8 flex flex-col items-center gap-6 hover:bg-zinc-800 transition-all cursor-pointer">
              <div className="text-zinc-600 group-hover:text-white transition-colors duration-500">
                <platform.icon />
              </div>
              <p className="text-lg font-bold text-zinc-500 group-hover:text-white transition-colors">{platform.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CollaboratorsPlatform;