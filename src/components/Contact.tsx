import { motion } from "motion/react";
import { Mail, Instagram, Twitter, MapPin } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="py-32 px-6 bg-black text-white">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          <span className="text-[10px] uppercase tracking-[0.5em] text-white/40 mb-6 block">Get in Touch</span>
          <h2 className="text-4xl md:text-6xl font-bold tracking-tighter leading-tight mb-10">
            LET'S <br />
            <span className="text-white/40">CONNECT</span>
          </h2>
          <p className="text-sm md:text-lg text-white/50 font-light leading-relaxed tracking-wide mb-12 max-w-md">
            For inquiries regarding high-resolution prints, commercial licensing, or event coverage, please reach out via the form or social channels.
          </p>
          <div className="space-y-8">
            <div className="flex items-center gap-6 group cursor-pointer">
              <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all duration-300">
                <Mail size={20} />
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-[10px] uppercase tracking-widest text-white/40">Email</span>
                <span className="text-lg font-bold tracking-tight">contact@mikepasque.com</span>
              </div>
            </div>
            <div className="flex items-center gap-6 group cursor-pointer">
              <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all duration-300">
                <MapPin size={20} />
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-[10px] uppercase tracking-widest text-white/40">Location</span>
                <span className="text-lg font-bold tracking-tight">United Kingdom</span>
              </div>
            </div>
            <div className="flex items-center gap-6 group cursor-pointer">
              <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all duration-300">
                <Instagram size={20} />
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-[10px] uppercase tracking-widest text-white/40">Social</span>
                <span className="text-lg font-bold tracking-tight">@mikepasque_aviation</span>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.2 }}
          className="bg-white/5 p-10 rounded-3xl border border-white/10 backdrop-blur-sm"
          onSubmit={(e) => e.preventDefault()}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            <div className="flex flex-col gap-2">
              <label className="text-[10px] uppercase tracking-widest text-white/40">Name</label>
              <input
                type="text"
                placeholder="John Doe"
                className="bg-transparent border-b border-white/20 py-3 text-white focus:border-white outline-none transition-colors"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-[10px] uppercase tracking-widest text-white/40">Email</label>
              <input
                type="email"
                placeholder="john@example.com"
                className="bg-transparent border-b border-white/20 py-3 text-white focus:border-white outline-none transition-colors"
              />
            </div>
          </div>
          <div className="flex flex-col gap-2 mb-12">
            <label className="text-[10px] uppercase tracking-widest text-white/40">Message</label>
            <textarea
              placeholder="How can I help you?"
              rows={4}
              className="bg-transparent border-b border-white/20 py-3 text-white focus:border-white outline-none transition-colors resize-none"
            />
          </div>
          <button className="w-full py-5 bg-white text-black text-xs uppercase tracking-widest font-bold rounded-full hover:bg-white/90 transition-all">
            Send Message
          </button>
        </motion.form>
      </div>
    </section>
  );
}
