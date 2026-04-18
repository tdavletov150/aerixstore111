import { motion } from 'framer-motion';
import { Send } from 'lucide-react';
import { INSTAGRAM_URL } from '../context/CartContext';

export default function DirectFloatingButton() {
  return (
    <motion.a
      href={INSTAGRAM_URL}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 30, scale: 0.8 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay: 1.2, duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
      className="fixed bottom-6 left-6 z-40 group flex items-center gap-3 pl-3 pr-5 py-3 rounded-full bg-white text-black hover:bg-white/90 transition-all duration-500 shadow-[0_0_30px_rgba(255,255,255,0.15)] hover:shadow-[0_0_45px_rgba(255,255,255,0.3)] hover:scale-105"
      aria-label="Написать в Instagram Direct"
    >
      {/* Icon with subtle pulse */}
      <span className="relative flex items-center justify-center">
        <span className="absolute inset-0 rounded-full bg-black/10 animate-ping opacity-50"></span>
        <span className="relative w-8 h-8 rounded-full bg-black flex items-center justify-center">
          <Send className="w-3.5 h-3.5 text-white" strokeWidth={2} />
        </span>
      </span>

      {/* Text */}
      <span className="flex flex-col leading-tight">
        <span className="text-[9px] uppercase tracking-[0.25em] text-black/50 font-medium">
          Instagram
        </span>
        <span className="text-[11px] uppercase tracking-[0.2em] font-semibold">
          Написать в Direct
        </span>
      </span>
    </motion.a>
  );
}
