import { Menu, X } from "lucide-react";
import { useState } from "react";
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <div className="fixed top-6 left-0 right-0 z-50 flex justify-center px-4">
      <nav className="flex items-center justify-between w-full max-w-5xl px-6 py-3 border border-white/10 bg-zinc-900/50 backdrop-blur-xl rounded-full">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 bg-white rounded-full flex items-center justify-center">
             <div className="w-4 h-4 bg-black rounded-full" /> 
          </div>
          <span className="font-bold text-white tracking-tight">Klipper</span>
        </div>

        {/* Menu Items */}
       <div className="hidden md:flex items-center gap-8">
  <Link to="/" className="text-sm font-medium text-zinc-400 hover:text-white transition-colors">Home</Link>
  <Link to="/about" className="text-sm font-medium text-zinc-400 hover:text-white transition-colors">About</Link>
  <Link to="/client" className="text-sm font-medium text-zinc-400 hover:text-white transition-colors">Client</Link>
  <Link to="/ContactUs" className="text-sm font-medium text-zinc-400 hover:text-white transition-colors">Contact us</Link>
</div>

        {/* Join Button */}
        <button className="bg-white text-black px-6 py-2 rounded-full text-sm font-bold hover:bg-zinc-200 transition-all">
          Join us
        </button>
      </nav>
    </div>
  );
};

export default Navbar;