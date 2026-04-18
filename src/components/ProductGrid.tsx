import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Heart, Eye, Sparkles, Check, Send } from 'lucide-react';
import { useState } from 'react';
import { useCart, INSTAGRAM_URL } from '../context/CartContext';

interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  originalPrice?: number;
  status: string;
  colors: string[];
  comingColors?: string[];
  images: string[];
  description: string;
}

export default function ProductGrid() {
  const [isHovered, setIsHovered] = useState(false);
  const [liked, setLiked] = useState(false);
  const [activeImage, setActiveImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState<string>('Черный');
  const [justAdded, setJustAdded] = useState(false);
  const { addItem } = useCart();

  const products: Product[] = [
    {
      id: 1,
      name: 'Chrome Hearts Glasses',
      category: 'Аксессуары · Очки',
      price: 9990,
      status: 'В наличии',
      colors: ['Черный'],
      comingColors: ['Прозрачный'],
      images: [
        'https://i.ibb.co/mCPWMns0/4-E65-D650-39-D6-42-AA-9-FFC-33-B6-E47-D27-B3.jpg',
        'https://i.ibb.co/84gkJLSF/BC7-DA949-B9-B9-4-BB9-9215-A84-FF10-D2479.jpg',
        'https://i.ibb.co/vx3YFT2n/4-A4-B8-F0-C-4752-44-EC-945-C-ADEE53-B0-AF0-E.jpg',
        'https://i.ibb.co/m55tTPjM/0-F2-D208-B-5-BAC-4-A25-93-DC-20-C33252-B01-B.jpg',
      ],
      description:
        'Премиальные очки в стиле Chrome Hearts с серебряными крестами на дужках. Изысканный дизайн для тех, кто ценит детали.',
    },
  ];

  const formatPrice = (price: number) =>
    new Intl.NumberFormat('ru-KZ').format(price);

  return (
    <section id="shop" className="relative py-32 bg-black overflow-hidden">
      {/* Background ambience */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.04)_0%,transparent_50%)]"></div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 1, ease: [0.4, 0, 0.2, 1] }}
          className="text-center mb-20"
        >
          <span className="inline-flex items-center gap-2 py-1.5 px-4 mb-6 border border-white/15 rounded-full text-[10px] font-medium tracking-[0.4em] uppercase glass">
            <Sparkles className="w-3 h-3" strokeWidth={1.5} />
            New Arrival
          </span>
          <h2 className="text-5xl md:text-7xl font-display uppercase tracking-tight mb-4 text-gradient">
            Каталог
          </h2>
          <p className="font-serif italic text-lg text-white/50 max-w-xl mx-auto">
            Тщательно отобранные вещи для вашего стиля
          </p>
          <div className="h-px w-16 bg-white/20 mx-auto mt-8"></div>
        </motion.div>

        {/* Products Grid */}
        <div className="max-w-5xl mx-auto">
          {products.map((product) => (
            <motion.article
              key={product.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 1, ease: [0.4, 0, 0.2, 1] }}
              className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16 items-center"
            >
              {/* Image Side */}
              <div
                className="relative group"
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
              >
                <div className="relative aspect-square overflow-hidden rounded-2xl border border-white/5 bg-zinc-950">
                  {/* Soft glow behind */}
                  <div className="absolute -inset-4 bg-white/5 rounded-3xl blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>

                  {/* Image with smooth crossfade */}
                  <motion.img
                    key={activeImage}
                    src={product.images[activeImage]}
                    alt={product.name}
                    initial={{ opacity: 0, scale: 1.02 }}
                    animate={{ opacity: 1, scale: isHovered ? 1.05 : 1 }}
                    transition={{
                      opacity: { duration: 0.7, ease: [0.4, 0, 0.2, 1] },
                      scale: { duration: 1.2, ease: [0.4, 0, 0.2, 1] },
                    }}
                    className="relative w-full h-full object-cover"
                  />

                  {/* Soft top gradient */}
                  <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/40 pointer-events-none"></div>

                  {/* Status Badge */}
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="absolute top-5 left-5 z-20"
                  >
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white/95 backdrop-blur-md text-black text-[10px] font-semibold uppercase tracking-[0.2em] rounded-full">
                      <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span>
                      {product.status}
                    </span>
                  </motion.div>

                  {/* Quick Actions */}
                  <div
                    className={`absolute top-5 right-5 z-20 flex flex-col gap-2 transition-all duration-500 ${
                      isHovered ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-4'
                    }`}
                  >
                    <button
                      onClick={() => setLiked(!liked)}
                      className="w-11 h-11 glass rounded-full flex items-center justify-center hover:bg-white hover:text-black transition-all duration-400"
                    >
                      <Heart
                        className="w-4 h-4"
                        strokeWidth={1.5}
                        fill={liked ? 'currentColor' : 'none'}
                      />
                    </button>
                    <button className="w-11 h-11 glass rounded-full flex items-center justify-center hover:bg-white hover:text-black transition-all duration-400">
                      <Eye className="w-4 h-4" strokeWidth={1.5} />
                    </button>
                  </div>
                </div>

                {/* Thumbnails Gallery */}
                <div className="grid grid-cols-4 gap-3 mt-4">
                  {product.images.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveImage(idx)}
                      className={`relative aspect-square overflow-hidden rounded-xl border transition-all duration-500 ${
                        activeImage === idx
                          ? 'border-white/60 ring-1 ring-white/30 scale-[1.02]'
                          : 'border-white/10 hover:border-white/30 opacity-60 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={img}
                        alt={`${product.name} ${idx + 1}`}
                        className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
                      />
                      {activeImage === idx && (
                        <motion.div
                          layoutId="active-thumb"
                          className="absolute inset-0 bg-white/5"
                          transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
                        />
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Info Side */}
              <div className="space-y-6">
                <div>
                  <p className="text-[10px] font-medium uppercase tracking-[0.4em] text-white/40 mb-3">
                    {product.category}
                  </p>
                  <h3 className="text-3xl md:text-4xl font-display uppercase tracking-tight text-white mb-4">
                    {product.name}
                  </h3>
                  <p className="text-white/60 leading-relaxed font-light">
                    {product.description}
                  </p>
                </div>

                {/* Divider */}
                <div className="h-px w-full bg-gradient-to-r from-white/20 via-white/5 to-transparent"></div>

                {/* Colors */}
                <div>
                  <p className="text-[10px] uppercase tracking-[0.3em] text-white/40 mb-3 font-medium">
                    Цвета
                  </p>
                  <div className="flex flex-wrap items-center gap-2">
                    {product.colors.map((color) => {
                      const isActive = selectedColor === color;
                      return (
                        <button
                          key={color}
                          onClick={() => setSelectedColor(color)}
                          className={`inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium uppercase tracking-wider rounded-full transition-all duration-400 ${
                            isActive
                              ? 'bg-white text-black scale-105 shadow-[0_0_20px_rgba(255,255,255,0.2)]'
                              : 'bg-transparent border border-white/20 text-white/70 hover:border-white/60 hover:text-white'
                          }`}
                        >
                          {isActive && <Check className="w-3 h-3" strokeWidth={2.5} />}
                          {color}
                        </button>
                      );
                    })}
                    {product.comingColors?.map((color) => (
                      <span
                        key={color}
                        className="px-4 py-2 border border-white/15 text-white/40 text-xs font-medium uppercase tracking-wider rounded-full cursor-not-allowed"
                      >
                        {color} · скоро
                      </span>
                    ))}
                  </div>
                </div>

                {/* Price */}
                <div className="flex items-baseline gap-3 pt-2">
                  <span className="text-4xl md:text-5xl font-display text-white tracking-tight">
                    {formatPrice(product.price)}
                  </span>
                  <span className="text-xl text-white/60 font-light">₸</span>
                </div>

                {/* CTA Buttons */}
                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <button
                    onClick={() => {
                      addItem({
                        id: product.id,
                        name: product.name,
                        category: product.category,
                        price: product.price,
                        image: product.images[0],
                        color: selectedColor,
                      });
                      setJustAdded(true);
                      setTimeout(() => setJustAdded(false), 1800);
                    }}
                    className="btn-glow flex-1 py-4 bg-white text-black font-medium uppercase tracking-[0.25em] text-xs hover:bg-white/90 transition-all duration-500 rounded-full flex items-center justify-center gap-2 relative overflow-hidden"
                  >
                    <AnimatePresence mode="wait">
                      {justAdded ? (
                        <motion.span
                          key="added"
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          transition={{ duration: 0.3 }}
                          className="flex items-center gap-2"
                        >
                          <Check className="w-4 h-4" strokeWidth={2} />
                          Добавлено
                        </motion.span>
                      ) : (
                        <motion.span
                          key="add"
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          transition={{ duration: 0.3 }}
                          className="flex items-center gap-2"
                        >
                          <ShoppingBag className="w-4 h-4" strokeWidth={1.5} />
                          В корзину
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </button>
                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-glow px-6 py-4 bg-transparent text-white font-medium uppercase tracking-[0.25em] text-xs border border-white/20 hover:border-white/60 hover:bg-white/5 transition-all duration-500 rounded-full flex items-center justify-center gap-2 group"
                  >
                    <Send className="w-4 h-4 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={1.5} />
                    Купить сейчас
                  </a>
                </div>

                {/* Extra info */}
                <div className="grid grid-cols-2 gap-4 pt-4 text-xs text-white/40">
                  <div className="flex items-center gap-2">
                    <span className="w-1 h-1 rounded-full bg-white/40"></span>
                    Доставка по Алматы
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-1 h-1 rounded-full bg-white/40"></span>
                    Гарантия качества
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Coming Soon section */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.3 }}
          className="mt-32 text-center"
        >
          <div className="inline-flex flex-col items-center gap-4 px-12 py-10 rounded-2xl border border-white/5 glass">
            <div className="relative">
              <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white/60" strokeWidth={1.5} />
              </div>
              <div className="absolute inset-0 rounded-full border border-white/5 animate-ping"></div>
            </div>
            <div>
              <p className="text-white/80 text-sm uppercase tracking-[0.3em] font-medium mb-1">
                Скоро новые поступления
              </p>
              <p className="text-white/40 text-xs font-light">
                Следите за обновлениями каталога
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
