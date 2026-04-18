import React from 'react';
import FloatingCard from './FloatingCard';

// Gunakan gambar dummy yang lebih stabil
const getDummyImage = (text) => `https://placehold.co/400x600/09090b/a1a1aa?text=${text}`;

const cardsData = [
  // SISI KIRI
{ 
  id: 1, 
  image: "/images/card/vnd.webp", 
  name: 'VND Clipper', 
  views: '15.5M',
  className: "top-[10%] -left-[10%] rotate-[-12deg] w-64 h-80" 
},
{ 
  id: 2, 
  image: "/images/card/suli.webp", 
  name: 'Suli.ai', 
  views: '213.4K',
  className: "top-[50%] -left-[5月] rotate-[8deg] w-72 h-96" 
},
{ 
  id: 3, 
  image: "/images/card/timothy.webp", 
  name: 'Timothy R.', 
  views: '8.3M',
  className: "bottom-[-10%] left-[15%] rotate-[-5deg] w-60 h-80" 
},

// SISI KANAN
{ 
  id: 4, 
  image: "/images/card/kreator.webp", 
  name: 'Kreator Tech', 
  views: '172.9K',
  className: "top-[5%] -right-[12%] rotate-[15deg] w-64 h-80" 
},
{ 
  id: 5, 
  image: "/images/card/views.webp", 
  name: 'Panen Views', 
  views: '900K',
  className: "top-[45%] -right-[8%] rotate-[-10deg] w-72 h-96" 
},
{ 
  id: 6, 
  image: "/images/card/kreator.webp", // Atau pakai gambar brand jika ada file khusus brand
  name: 'Brand Deal', 
  views: '38.9M',
  className: "bottom-[-5%] right-[10%] rotate-[12deg] w-60 h-80" 
},
];

const FloatingCardsContainer = () => {
  return (
    // Container kartu wajib full selebar parent, inset-0, dan relative
    // pointer-events-none agar tidak menghalangi klik pada teks
    <div className="absolute inset-0 w-full h-full pointer-events-none overflow-visible">
      {cardsData.map((card) => (
        <FloatingCard
          key={card.id}
          image={card.image}
          name={card.name}
          views={card.views}
          // Kita besarkan ukuran kartu di sini (w-60 md:w-72)
          className={`absolute w-60 h-[320px] md:w-72 md:h-[400px] ${card.className}`}
        />
      ))}
    </div>
  );
};

export default FloatingCardsContainer;