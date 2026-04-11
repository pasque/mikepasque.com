import { motion } from "motion/react";

export default function About() {
  return (
    <section id="about" className="py-32 px-6 bg-white text-black">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-black/5"
        >
          <img
            src="https://picsum.photos/seed/mike-pasque/800/1000"
            alt="Mike Pasque"
            className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <span className="text-[10px] uppercase tracking-[0.5em] text-black/40 mb-6 block">The Photographer</span>
          <h2 className="text-4xl md:text-6xl font-bold tracking-tighter leading-tight mb-10">
            MIKE PASQUE
          </h2>
          <div className="space-y-6 text-sm md:text-lg text-black/70 font-light leading-relaxed tracking-wide">
            <p>
              Based in the United Kingdom, Mike Pasque is an aviation photographer dedicated to capturing the raw power and intricate beauty of flight. With over a decade of experience, Mike has traveled to airshows, tactical ranges, and remote airfields to document the world's most iconic aircraft.
            </p>
            <p>
              His work focuses on the technical precision of modern military jets, the nostalgic charm of vintage warbirds, and the sheer scale of commercial aviation. Every photograph is a tribute to the engineers who built these machines and the pilots who fly them.
            </p>
            <p>
              Mike's photography has been featured in leading aviation publications and is sought after by collectors and enthusiasts worldwide.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
