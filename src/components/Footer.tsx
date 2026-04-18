import { MapPin, Phone, Mail, Send, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { INSTAGRAM_URL } from '../context/CartContext';

export default function Footer() {
  return (
    <footer className="relative bg-black border-t border-white/5 pt-24 pb-10 text-white/60 overflow-hidden">
      {/* Soft top glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[1px] bg-gradient-to-r from-transparent via-white/30 to-transparent"></div>
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[300px] h-32 bg-white/5 blur-3xl rounded-full"></div>

      {/* Direct CTA Block */}
      <div className="container mx-auto px-4 mb-20 relative z-10">
        <motion.a
          href={INSTAGRAM_URL}
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.9, ease: [0.4, 0, 0.2, 1] }}
          className="group block max-w-4xl mx-auto rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.04] via-white/[0.02] to-transparent backdrop-blur-sm p-8 md:p-12 hover:border-white/30 transition-all duration-700 relative overflow-hidden"
        >
          {/* Hover glow */}
          <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/5 to-white/0 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
          <div className="absolute -top-1/2 -right-1/4 w-96 h-96 bg-white/5 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>

          <div className="relative flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex items-start gap-5">
              <div className="relative shrink-0">
                <div className="w-14 h-14 rounded-2xl bg-white text-black flex items-center justify-center shadow-[0_0_30px_rgba(255,255,255,0.2)] group-hover:scale-110 transition-transform duration-500">
                  <Send className="w-5 h-5" strokeWidth={2} />
                </div>
                <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-green-400 ring-2 ring-black animate-pulse"></span>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-[0.4em] text-white/50 mb-2 font-medium">
                  Прямая связь
                </p>
                <h3 className="text-2xl md:text-3xl font-display uppercase tracking-tight text-white leading-tight mb-2">
                  Написать в Direct
                </h3>
                <p className="text-sm text-white/60 font-light max-w-md leading-relaxed">
                  Есть вопрос по товару, размеру или хотите оформить заказ?
                  Напишите нам в Instagram — отвечаем быстро.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 px-6 py-3.5 bg-white text-black rounded-full font-medium uppercase tracking-[0.2em] text-xs whitespace-nowrap group-hover:gap-5 transition-all duration-500 shrink-0">
              @aerixstore.kz
              <ArrowRight className="w-4 h-4 transition-transform duration-500 group-hover:translate-x-1" strokeWidth={2} />
            </div>
          </div>
        </motion.a>
      </div>

      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16 relative z-10">
        {/* Brand Column */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="space-y-6"
        >
          <a href="/" className="inline-block group">
            <img
              src="https://i.ibb.co/yFwBqqxh/IMG-5486.png"
              alt="Aerix Store"
              className="h-20 w-auto object-contain mb-3 drop-shadow-[0_0_20px_rgba(255,255,255,0.1)] group-hover:drop-shadow-[0_0_30px_rgba(255,255,255,0.25)] transition-all duration-500"
            />
          </a>
          <p className="text-sm leading-relaxed max-w-xs font-light text-white/50">
            Премиальный streetwear и аксессуары. Drip style, Chrome Hearts и эксклюзивные находки для модных рестлеров.
          </p>
        </motion.div>

        {/* Links Column 1 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1 }}
        >
          <h4 className="text-white font-medium uppercase tracking-[0.3em] text-xs mb-6 font-display">
            Поддержка
          </h4>
          <ul className="space-y-3 text-sm font-light">
            {['Доставка', 'Возврат', 'Отслеживание заказа', 'Размерная сетка'].map((item) => (
              <li key={item}>
                <a
                  href="#"
                  className="hover:text-white transition-all duration-300 inline-flex items-center gap-2 group"
                >
                  <span className="w-0 h-px bg-white transition-all duration-300 group-hover:w-3"></span>
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Links Column 2 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h4 className="text-white font-medium uppercase tracking-[0.3em] text-xs mb-6 font-display">
            Компания
          </h4>
          <ul className="space-y-3 text-sm font-light">
            {['О Aerix', 'Карьера', 'Условия', 'Конфиденциальность'].map((item) => (
              <li key={item}>
                <a
                  href="#"
                  className="hover:text-white transition-all duration-300 inline-flex items-center gap-2 group"
                >
                  <span className="w-0 h-px bg-white transition-all duration-300 group-hover:w-3"></span>
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Contact Column */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <h4 className="text-white font-medium uppercase tracking-[0.3em] text-xs mb-6 font-display">
            Контакты
          </h4>
          <ul className="space-y-4 text-sm font-light">
            <li className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-white/70 shrink-0 mt-0.5" strokeWidth={1.5} />
              <span>
                Казахстан, Алматы
                <span className="block text-xs text-white/40 mt-1 font-light">
                  Доставка по всему миру
                </span>
              </span>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="w-4 h-4 text-white/70 shrink-0" strokeWidth={1.5} />
              <a
                href="tel:+77079273872"
                className="hover:text-white transition-colors tracking-wide"
              >
                +7 707 927 3872
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="w-4 h-4 text-white/70 shrink-0" strokeWidth={1.5} />
              <a
                href="mailto:support@aerixstore.kz"
                className="hover:text-white transition-colors"
              >
                support@aerixstore.kz
              </a>
            </li>
          </ul>

          <div className="flex items-center gap-3 mt-8">
            {[
              { label: 'IG', href: INSTAGRAM_URL, external: true },
              { label: 'TG', href: '#', external: false },
              { label: 'WA', href: 'https://wa.me/77079273872', external: true },
            ].map(({ label, href, external }) => (
              <a
                key={label}
                href={href}
                target={external ? '_blank' : undefined}
                rel={external ? 'noopener noreferrer' : undefined}
                className="w-10 h-10 border border-white/10 rounded-full flex items-center justify-center hover:bg-white hover:text-black hover:border-white transition-all duration-400 hover:scale-110 text-[10px] font-medium tracking-widest"
              >
                {label}
              </a>
            ))}
          </div>
        </motion.div>
      </div>

      <div className="container mx-auto px-4 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between text-[10px] uppercase tracking-[0.3em] text-white/40 font-light gap-3">
        <p>&copy; {new Date().getFullYear()} Aerix Store · All rights reserved</p>
        <p className="flex items-center gap-3">
          <span>KZT ₸</span>
          <span className="w-1 h-1 rounded-full bg-white/30"></span>
          <span>Made with care in Almaty</span>
        </p>
      </div>
    </footer>
  );
}
