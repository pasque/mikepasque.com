import { Menu, X, Instagram, Twitter, Mail } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import Logo from "./Logo";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Portfolio", href: "#portfolio" },
    { name: "About", href: "#about" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-black/80 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <a href="/" className="flex items-center gap-4 group">
          <Logo size={40} className="text-white group-hover:scale-110 transition-transform duration-300" />
          <div className="flex flex-col">
            <span className="text-xl font-bold tracking-tighter text-white uppercase leading-none">Mike Pasque</span>
            <span className="text-[10px] tracking-[0.3em] text-white/50 uppercase mt-1">Aviation Photography</span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-xs uppercase tracking-widest text-white/70 hover:text-white transition-colors"
            >
              {link.name}
            </a>
          ))}
          <div className="h-4 w-[1px] bg-white/20 mx-2" />
          <div className="flex items-center gap-4">
            <a href="https://instagram.com/mpasque" className="text-white/50 hover:text-white transition-colors"><Instagram size={16} /></a>
            <a href="https://x.com/mikepasque" className="text-white/50 hover:text-white transition-colors"><Twitter size={16} /></a>
          </div>
        </nav>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-white"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-20 left-0 w-full bg-black border-b border-white/10 md:hidden"
          >
            <nav className="flex flex-col p-6 gap-6">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="text-sm uppercase tracking-widest text-white/70 hover:text-white"
                >
                  {link.name}
                </a>
              ))}
              <div className="flex items-center gap-6 pt-4 border-t border-white/10">
                <a href="#" className="text-white/50 hover:text-white"><Instagram size={20} /></a>
                <a href="#" className="text-white/50 hover:text-white"><Twitter size={20} /></a>
                <a href="mailto:mike@mikepasque.com" className="text-white/50 hover:text-white"><Mail size={20} /></a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
