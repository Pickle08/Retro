import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from "./components/layout/Navbar";
import FloatingCardsContainer from "./components/ui/FloatingCardsContainer";
import Marquee from "./components/ui/Marquee";
import CollaboratorsPlatform from "./components/sections/CollaboratorsPlatform";
import BentoFeatures from "./components/sections/BentoFeatures";
import Footer from "./components/layout/Footer";
import About from "./pages/About";
import Client from './pages/Client';
import ContactUs from './pages/ContactUs';
import ScrollToTop from './components/utils/ScrollToTop';

// Kita buat komponen Home agar App.jsx tetap bersih
const Home = () => (
  <>
    <main className="relative min-h-screen w-full flex flex-col items-center justify-center px-4">
      <div className="absolute inset-0 z-10 w-full h-full">
        <FloatingCardsContainer />
      </div>
      <div className="relative z-20 text-center max-w-5xl flex flex-col items-center pointer-events-none">
        <p className="text-zinc-500 text-sm md:text-base font-medium mb-4 tracking-wide">
          Indonesia #1 Content Distribution Platform
        </p>
        <h1 className="text-4xl md:text-6xl lg:text-8xl font-bold tracking-tighter max-w-4xl mb-6 leading-[0.9]">
          Rp. 1 Miliar Distribusi/Bulan Ke Creator
        </h1>
        <p className="text-zinc-400 text-center max-w-2xl text-base md:text-lg mb-10 mx-auto">
          Hubungkan kreativitasmu dengan Brand ternama. Bayaran transparan berbasis performa views.
        </p>
        <button className="pointer-events-auto bg-white text-black px-10 py-4 rounded-full text-base font-extrabold hover:scale-105 transition-all">
          Join.
        </button>
      </div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-zinc-700/20 via-black to-black -z-10" />
    </main>
    <Marquee />
    <CollaboratorsPlatform />
    <BentoFeatures />
  </>
);

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-black text-white selection:bg-zinc-500 relative overflow-x-hidden font-sans">
        <Navbar />
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/client" element={<Client />} />
          <Route path="/ContactUs" element={<ContactUs/>} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;