import { Instagram, Twitter, Mail, ArrowUp } from "lucide-react";
import { motion } from "motion/react";
import Logo from "./Logo";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="py-20 px-6 bg-black text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-12">
        <div className="flex flex-col items-center md:items-start gap-4">
          <a href="/" className="flex items-center gap-4 group">
            <Logo size={40} className="text-white group-hover:scale-110 transition-transform duration-300" />
            <div className="flex flex-col">
              <span className="text-xl font-bold tracking-tighter text-white uppercase leading-none">Mike Pasque</span>
              <span className="text-[10px] tracking-[0.3em] text-white/50 uppercase mt-1">Aviation Photography</span>
            </div>
          </a>
          <p className="text-[10px] uppercase tracking-widest text-white/30 text-center md:text-left">
            © 2026 Mike Pasque. All rights reserved. <br className="md:hidden" />
            Images may not be used without permission.
          </p>
        </div>

        <div className="flex items-center gap-8">
          <a href="https://instagram.com/mpasque" className="text-white/40 hover:text-white transition-colors"><Instagram size={20} /></a>
          <a href="https://x.com/skyfod" className="text-white/40 hover:text-white transition-colors"><Twitter size={20} /></a>
          <a href="mailto:mike@mikepasque.com" className="text-white/40 hover:text-white transition-colors"><Mail size={20} /></a>
        </div>

        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={scrollToTop}
          className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-black transition-all duration-300"
        >
          <ArrowUp size={20} />
        </motion.button>
      </div>
    </footer>
  );
}
