import { motion } from 'framer-motion';
import { ArrowDown, MapPin, Sparkles } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black noise">
      {/* Animated background gradient */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.08)_0%,transparent_60%)]"></div>
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-white/5 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-white/5 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
      </div>

      {/* Grid overlay */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: 'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
        backgroundSize: '80px 80px'
      }}></div>

      {/* Main Content */}
      <div className="container mx-auto px-4 z-10 flex flex-col items-center text-center pt-20 pb-32">
        {/* Logo display */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.4, 0, 0.2, 1] }}
          className="mb-8 animate-glow"
        >
          <img
            src="https://i.ibb.co/yFwBqqxh/IMG-5486.png"
            alt="Aerix Store"
            className="h-40 md:h-56 w-auto object-contain animate-float"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 1, ease: 'easeOut' }}
          className="max-w-4xl"
        >
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="inline-flex items-center gap-2 py-1.5 px-4 mb-8 border border-white/15 rounded-full text-[10px] font-medium tracking-[0.4em] uppercase glass"
          >
            <Sparkles className="w-3 h-3" strokeWidth={1.5} />
            Premium Streetwear
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 1 }}
            className="text-6xl md:text-8xl lg:text-[10rem] font-display uppercase tracking-tight leading-[0.85] mb-6"
          >
            <span className="block text-gradient-silver">AERIX</span>
            <span className="block mt-1 text-white/95 font-light">STORE</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 1 }}
            className="text-base md:text-lg text-white/60 max-w-2xl mx-auto mb-2 font-light leading-relaxed"
          >
            Эксклюзивная одежда и аксессуары в стиле Chrome Hearts, drip и street fashion.
          </motion.p>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.1, duration: 1 }}
            className="font-serif italic text-xl md:text-2xl text-white/80 mb-10 tracking-wide"
          >
            Curated for the modern rebel.
          </motion.p>

          {/* Location Info */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.3, duration: 1 }}
            className="flex items-center justify-center gap-2 mb-12 text-white/40"
          >
            <MapPin className="w-4 h-4" strokeWidth={1.5} />
            <span className="text-xs uppercase tracking-[0.3em] font-light">Казахстан · Алматы</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.5, duration: 1 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <button className="btn-glow group w-full sm:w-auto px-10 py-4 bg-white text-black font-medium uppercase tracking-[0.25em] text-xs hover:bg-white/90 transition-all duration-500 rounded-full">
              Смотреть коллекцию
            </button>
            <button className="btn-glow group w-full sm:w-auto px-10 py-4 bg-transparent text-white font-medium uppercase tracking-[0.25em] text-xs border border-white/20 hover:border-white/60 hover:bg-white/5 transition-all duration-500 rounded-full">
              Новинки
            </button>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
      >
        <span className="text-[10px] uppercase tracking-[0.4em] text-white/30 font-light">Scroll</span>
        <ArrowDown className="w-3 h-3 text-white/40 animate-bounce" strokeWidth={1.5} />
      </motion.div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black to-transparent pointer-events-none"></div>
    </section>
  );
}
