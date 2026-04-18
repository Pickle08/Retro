import React, { useState } from 'react'; // 1. Tambahkan useState
import { motion, AnimatePresence } from 'framer-motion'; // Tambahkan AnimatePresence untuk animasi halus
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import Threads from '../components/ui/Threads';
import { FiPhone, FiMapPin, FiMail, FiUsers, FiInstagram } from 'react-icons/fi';

const ContactUs = () => {
  // State untuk melacak FAQ mana yang terbuka
  const [openFaq, setOpenFaq] = useState(null);

  const contactCards = [
    { icon: <FiPhone />, title: "Chat to support", desc: "We're here to help", info: "+62 817 004 1635 / +62 812 9802 2202" },
    { icon: <FiMapPin />, title: "Visit us", desc: "Visit our office", info: "PT Media Klip Nusantara" },
    { icon: <FiMail />, title: "Email us", desc: "Send your email", info: "klipper@gmail.com"},
    { icon: <FiUsers />, title: "Our community", desc: "Join our discord", info: "Click to Join" },
    { icon: <FiInstagram />, title: "Our social media", desc: "Follow us", info: "klipper"}
  ];

  // Data FAQ dengan Jawaban
  const faqs = [
    { 
      q: "Apa itu klipper?", 
      a: "Klipper adalah individu yang membantu mendistribusikan konten kreator ke berbagai platform media sosial untuk meningkatkan jangkauan dan engagement secara organik." 
    },
    { 
      q: "Apa itu CPM?", 
      a: "CPM (Cost Per Mille) adalah metrik yang menunjukkan biaya yang harus dibayar untuk setiap 1.000 penayangan konten." 
    },
    { 
      q: "Bagaimana cara kerja klipper?", 
      a: "Kami mengambil konten long-form, memprosesnya menjadi short-form yang menarik, dan mendistribusikannya melalui jaringan akun distribusi kami." 
    },
    { 
      q: "Apa itu ROI (return on investment) yang akan Brand dan Influencer dapatkan?", 
      a: "Brand mendapatkan peningkatan awareness dan konversi yang terukur, sementara Influencer mendapatkan jangkauan audiens baru tanpa kerja tambahan." 
    }
  ];

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden relative font-sans">
      <Navbar />

      {/* BACKGROUND ANIMATION - THREADS */}
      <div className="fixed inset-0 z-0 opacity-40">
        <Threads amplitude={1} distance={0} enableMouseInteraction={true} />
      </div>

      <main className="relative z-10 pt-32 pb-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          
          {/* SECTION: CONTACT CARDS */}
          <div className="mb-32">
            <h4 className="text-xl font-medium mb-4">klipper</h4>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">Ingin Tahu Lebih Lanjut?</h1>
            <p className="text-zinc-400 mb-16 text-lg">Kasih Tau Kami Apa Yang Bisa Kami Bantu.</p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {contactCards.map((card, idx) => (
                <motion.div 
                  key={idx}
                  whileHover={{ y: -5 }}
                  className="bg-zinc-900/30 backdrop-blur-md border border-zinc-800 p-8 rounded-3xl text-left flex flex-col items-start min-h-[280px]"
                >
                  <div className="p-3 bg-zinc-800/50 rounded-xl mb-6 text-xl border border-zinc-700">
                    {card.icon}
                  </div>
                  <h3 className="font-bold text-lg mb-2">{card.title}</h3>
                  <p className="text-zinc-500 text-sm mb-4">{card.desc}</p>
                  <p className="text-white font-medium text-sm mt-auto leading-relaxed">{card.info}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* SECTION: FAQ (FIXED ACCORDION) */}
          <div className="max-w-5xl mx-auto text-left mb-32">
            <h2 className="text-4xl font-bold mb-10">Got Question?</h2>
            <div className="space-y-4">
              {faqs.map((faq, i) => (
                <div 
                  key={i} 
                  className={`border border-zinc-800 bg-zinc-900/20 backdrop-blur-sm rounded-2xl overflow-hidden transition-all duration-300 ${openFaq === i ? 'border-zinc-500 bg-zinc-900/40' : ''}`}
                >
                  <div 
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    className="p-6 flex justify-between items-center cursor-pointer hover:bg-zinc-800/30 transition-all"
                  >
                    <span className={`font-bold text-lg ${openFaq === i ? 'text-white' : 'text-zinc-300'}`}>{faq.q}</span>
                    <span className={`text-zinc-500 transition-transform duration-300 ${openFaq === i ? 'rotate-180 text-white' : ''}`}>▼</span>
                  </div>
                  
                  {/* Animasi tinggi jawaban */}
                  <div className={`transition-all duration-300 ease-in-out ${openFaq === i ? 'max-h-40 opacity-100 p-6 pt-0' : 'max-h-0 opacity-0 overflow-hidden'}`}>
                    <p className="text-zinc-400 text-lg leading-relaxed border-t border-zinc-800/50 pt-4">
                      {faq.a}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* SECTION: CALL TO ACTION */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative p-16 md:p-24 rounded-[3rem] overflow-hidden bg-gradient-to-b from-zinc-800/40 to-black border border-zinc-800"
          >
            <div className="relative z-10">
              <h2 className="text-5xl md:text-7xl font-bold mb-8 tracking-tighter leading-none">
                GET STARTED WITH <br /> klipper.
              </h2>
              <p className="text-xl text-zinc-400 mb-12 max-w-2xl mx-auto">
                Ubah Satu Video Panjang Menjadi Puluhan Konten Viral Dalam Hitungan Menit.
              </p>
              <button className="bg-white text-black font-bold px-10 py-4 rounded-full text-lg hover:bg-zinc-200 transition-colors shadow-[0_0_20px_rgba(255,255,255,0.3)]">
                Join Sekarang
              </button>
            </div>
          </motion.div>

        </div>
      </main>
      
      {/* Jangan lupa Footer-nya dipasang */}
      <Footer />
    </div>
  );
};

export default ContactUs;