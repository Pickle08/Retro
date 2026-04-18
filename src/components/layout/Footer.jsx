import React from 'react';

const Footer = () => {
  const footerLinks = {
    pages: ["All Products", "Studio", "Clients", "Pricing", "Blog"],
    socials: ["Facebook", "Instagram", "Twitter", "LinkedIn"],
    legal: ["Privacy Policy", "Terms of Service", "Cookie Policy"],
    register: ["Sign Up", "Login", "Forgot Password"]
  };

  return (
    <footer className="bg-black text-white pt-24 pb-12 px-4 border-t border-zinc-900">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-20">
          
          {/* Logo & Copyright Area */}
          <div className="md:col-span-4">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
                <span className="text-black font-black text-xl">T</span>
              </div>
              <span className="text-xl font-bold tracking-tighter">Klipper</span>
            </div>
            <p className="text-zinc-500 text-sm max-w-xs leading-relaxed">
              © copyright Klipper All rights reserved. Indonesia #1 Content Distribution Platform.
            </p>
          </div>

          {/* Links Area */}
          <div className="md:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-8">
            <div>
              <h4 className="font-bold mb-6 text-sm uppercase tracking-widest text-zinc-300">Pages</h4>
              <ul className="space-y-4">
                {footerLinks.pages.map((link) => (
                  <li key={link}><a href="#" className="text-zinc-500 hover:text-white transition-colors text-sm">{link}</a></li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-6 text-sm uppercase tracking-widest text-zinc-300">Socials</h4>
              <ul className="space-y-4">
                {footerLinks.socials.map((link) => (
                  <li key={link}><a href="#" className="text-zinc-500 hover:text-white transition-colors text-sm">{link}</a></li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-6 text-sm uppercase tracking-widest text-zinc-300">Legal</h4>
              <ul className="space-y-4">
                {footerLinks.legal.map((link) => (
                  <li key={link}><a href="#" className="text-zinc-500 hover:text-white transition-colors text-sm">{link}</a></li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-6 text-sm uppercase tracking-widest text-zinc-300">Register</h4>
              <ul className="space-y-4">
                {footerLinks.register.map((link) => (
                  <li key={link}><a href="#" className="text-zinc-500 hover:text-white transition-colors text-sm">{link}</a></li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Big Background Text ala DevStudio */}
        <div className="relative overflow-hidden pt-10">
          <h2 className="text-[15vw] font-black text-zinc-900 leading-none select-none tracking-tighter">
            Klipper
          </h2>
        </div>
      </div>
    </footer>
  );
};

export default Footer;