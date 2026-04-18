import { ShoppingBag, Search, Menu, User, MapPin, X, Send } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { useCart } from '../context/CartContext';

const INSTAGRAM_URL =
  'https://www.instagram.com/aerixstore.kz?igsh=MWtpd2Vwb25ybXRrMw%3D%3D&utm_source=qr';

const NAV_LINKS = ['Магазин', 'Коллекции', 'Лукбук', 'О нас', 'Контакты'];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { totalItems, openCart } = useCart();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lock body scroll when menu open
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  // Close menu on Escape
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
        className={`sticky top-0 z-50 w-full transition-all duration-500 ${
          scrolled
            ? 'bg-black/75 backdrop-blur-2xl backdrop-saturate-150 border-b border-white/5'
            : 'bg-gradient-to-b from-black/90 to-transparent border-b border-transparent'
        }`}
      >
        {/* Top Banner */}
        <div className="w-full bg-white text-black py-1.5 overflow-hidden flex items-center justify-center text-[10px] font-medium tracking-[0.3em] uppercase">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            Бесплатная доставка по Казахстану от 50 000 ₸
          </motion.p>
        </div>

        <div className="container mx-auto px-4 sm:px-6 h-20 flex items-center justify-between">
          {/* Mobile Menu Button — Left */}
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            className="lg:hidden p-2 -ml-2 text-white/80 hover:text-white transition-all duration-300 active:scale-90 relative z-[60]"
            aria-label={menuOpen ? 'Закрыть меню' : 'Открыть меню'}
            aria-expanded={menuOpen}
          >
            <AnimatePresence mode="wait" initial={false}>
              {menuOpen ? (
                <motion.span
                  key="close"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="block"
                >
                  <X className="w-6 h-6" strokeWidth={1.5} />
                </motion.span>
              ) : (
                <motion.span
                  key="menu"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="block"
                >
                  <Menu className="w-6 h-6" strokeWidth={1.5} />
                </motion.span>
              )}
            </AnimatePresence>
          </button>

          {/* Navigation - Left (desktop) */}
          <nav className="hidden lg:flex items-center space-x-10">
            {['Магазин', 'Коллекции', 'О нас'].map((item, idx) => (
              <motion.a
                key={item}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + idx * 0.1, duration: 0.6 }}
                href="#"
                className="text-[11px] font-medium tracking-[0.25em] uppercase text-white/70 hover:text-white transition-all duration-300 relative group"
              >
                {item}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-white transition-all duration-500 group-hover:w-full"></span>
              </motion.a>
            ))}
          </nav>

          {/* Logo - Center */}
          <div className="flex-1 lg:flex-none flex justify-center">
            <a href="/" className="flex items-center group">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
                className="relative h-14 flex items-center justify-center transition-all duration-500 group-hover:scale-105"
              >
                <img
                  src="https://i.ibb.co/yFwBqqxh/IMG-5486.png"
                  alt="Aerix Store"
                  className="h-full w-auto object-contain drop-shadow-[0_0_20px_rgba(255,255,255,0.15)] group-hover:drop-shadow-[0_0_30px_rgba(255,255,255,0.3)] transition-all duration-500"
                />
              </motion.div>
            </a>
          </div>

          {/* Actions - Right */}
          <div className="flex items-center space-x-2 sm:space-x-4">
            <div className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/10 mr-2">
              <MapPin className="w-3 h-3 text-white/60" strokeWidth={1.5} />
              <span className="text-[10px] tracking-widest uppercase text-white/60">Алматы</span>
            </div>
            <button className="p-2 text-white/70 hover:text-white transition-all duration-300 hover:scale-110 active:scale-90 hidden sm:block">
              <Search className="w-5 h-5" strokeWidth={1.5} />
            </button>
            <button className="p-2 text-white/70 hover:text-white transition-all duration-300 hover:scale-110 active:scale-90 hidden sm:block">
              <User className="w-5 h-5" strokeWidth={1.5} />
            </button>
            <button
              onClick={openCart}
              className="p-2 text-white/70 hover:text-white transition-all duration-300 hover:scale-110 active:scale-90 relative"
              aria-label="Открыть корзину"
            >
              <ShoppingBag className="w-5 h-5" strokeWidth={1.5} />
              <AnimatePresence>
                {totalItems > 0 && (
                  <motion.span
                    key={totalItems}
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0, opacity: 0 }}
                    transition={{ duration: 0.4, ease: [0.34, 1.56, 0.64, 1] }}
                    className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 bg-white text-black rounded-full text-[10px] font-bold flex items-center justify-center tabular-nums shadow-lg"
                  >
                    {totalItems}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu Overlay & Panel */}
      <AnimatePresence>
        {menuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={() => setMenuOpen(false)}
              className="lg:hidden fixed inset-0 z-[55] bg-black/60 backdrop-blur-md"
              aria-hidden="true"
            />

            {/* Panel */}
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 34 }}
              className="lg:hidden fixed top-0 left-0 bottom-0 z-[58] w-[85%] max-w-sm bg-black border-r border-white/10 flex flex-col overflow-y-auto"
            >
              {/* Header inside panel */}
              <div className="flex items-center justify-between px-6 h-20 border-b border-white/5">
                <img
                  src="https://i.ibb.co/yFwBqqxh/IMG-5486.png"
                  alt="Aerix Store"
                  className="h-12 w-auto object-contain"
                />
                <button
                  onClick={() => setMenuOpen(false)}
                  className="p-2 text-white/70 hover:text-white transition-all duration-300 active:scale-90"
                  aria-label="Закрыть меню"
                >
                  <X className="w-6 h-6" strokeWidth={1.5} />
                </button>
              </div>

              {/* Location */}
              <div className="px-6 py-4 border-b border-white/5">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/10 bg-white/5">
                  <MapPin className="w-3.5 h-3.5 text-white/60" strokeWidth={1.5} />
                  <span className="text-[10px] tracking-[0.25em] uppercase text-white/70">
                    Казахстан · Алматы
                  </span>
                </div>
              </div>

              {/* Nav Links */}
              <nav className="flex flex-col px-2 py-4 flex-1">
                {NAV_LINKS.map((item, idx) => (
                  <motion.a
                    key={item}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 + idx * 0.05, duration: 0.4 }}
                    href="#"
                    onClick={() => setMenuOpen(false)}
                    className="group flex items-center justify-between px-4 py-4 rounded-2xl text-white/80 hover:text-white hover:bg-white/5 transition-all duration-300"
                  >
                    <span className="text-sm tracking-[0.2em] uppercase font-medium">{item}</span>
                    <span className="text-white/30 group-hover:text-white group-hover:translate-x-1 transition-all duration-300">
                      →
                    </span>
                  </motion.a>
                ))}
              </nav>

              {/* CTA — Direct */}
              <div className="px-6 pb-8 pt-4 border-t border-white/5 space-y-3">
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center justify-center gap-2 w-full py-4 bg-white text-black rounded-2xl font-semibold tracking-wider text-xs uppercase transition-all duration-300 hover:bg-white/90 active:scale-[0.98]"
                >
                  <Send className="w-4 h-4" strokeWidth={2} />
                  Написать в Direct
                </a>
                <a
                  href="tel:+77079273872"
                  className="block text-center text-white/50 hover:text-white text-xs tracking-widest uppercase py-2 transition-colors"
                >
                  +7 707 927 38 72
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
