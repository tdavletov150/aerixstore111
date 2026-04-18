import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Minus, ShoppingBag, Trash2, Send, ArrowRight } from 'lucide-react';
import { useCart, INSTAGRAM_URL } from '../context/CartContext';
import { useEffect } from 'react';

export default function CartDrawer() {
  const {
    items,
    isOpen,
    closeCart,
    removeItem,
    updateQuantity,
    totalItems,
    totalPrice,
    clearCart,
  } = useCart();

  const formatPrice = (price: number) =>
    new Intl.NumberFormat('ru-KZ').format(price);

  // Block body scroll when open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const handleCheckout = () => {
    window.open(INSTAGRAM_URL, '_blank', 'noopener,noreferrer');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
            onClick={closeCart}
            className="fixed inset-0 bg-black/70 backdrop-blur-md z-[100]"
          />

          {/* Drawer */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.5, ease: [0.32, 0.72, 0, 1] }}
            className="fixed top-0 right-0 h-full w-full sm:max-w-md bg-zinc-950 border-l border-white/10 z-[101] flex flex-col shadow-[0_0_60px_rgba(0,0,0,0.8)]"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-white/10">
              <div className="flex items-center gap-3">
                <ShoppingBag className="w-5 h-5 text-white/80" strokeWidth={1.5} />
                <h2 className="text-sm uppercase tracking-[0.3em] font-medium font-display">
                  Корзина
                </h2>
                {totalItems > 0 && (
                  <span className="text-[10px] bg-white text-black px-2 py-0.5 rounded-full font-semibold">
                    {totalItems}
                  </span>
                )}
              </div>
              <button
                onClick={closeCart}
                className="p-2 -mr-2 text-white/60 hover:text-white transition-all duration-300 hover:rotate-90"
                aria-label="Закрыть"
              >
                <X className="w-5 h-5" strokeWidth={1.5} />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6 py-6 custom-scroll">
              {items.length === 0 ? (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="h-full flex flex-col items-center justify-center text-center"
                >
                  <div className="w-20 h-20 rounded-full border border-white/10 flex items-center justify-center mb-6">
                    <ShoppingBag className="w-8 h-8 text-white/30" strokeWidth={1} />
                  </div>
                  <p className="text-white/80 text-sm uppercase tracking-[0.25em] font-display mb-2">
                    Корзина пуста
                  </p>
                  <p className="text-white/40 text-xs font-light max-w-[240px] leading-relaxed">
                    Добавьте товары из каталога, чтобы оформить заказ
                  </p>
                  <button
                    onClick={closeCart}
                    className="mt-8 text-[10px] uppercase tracking-[0.3em] text-white/60 hover:text-white transition-colors border-b border-white/20 hover:border-white pb-1"
                  >
                    Перейти в каталог
                  </button>
                </motion.div>
              ) : (
                <ul className="space-y-5">
                  <AnimatePresence initial={false}>
                    {items.map((item) => (
                      <motion.li
                        key={`${item.id}-${item.color}`}
                        layout
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, x: 50, transition: { duration: 0.3 } }}
                        transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
                        className="flex gap-4 group"
                      >
                        {/* Image */}
                        <div className="relative w-24 h-24 shrink-0 rounded-xl overflow-hidden bg-zinc-900 border border-white/5">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                          />
                        </div>

                        {/* Info */}
                        <div className="flex-1 min-w-0 flex flex-col">
                          <p className="text-[9px] uppercase tracking-[0.3em] text-white/40 mb-1">
                            {item.category}
                          </p>
                          <h4 className="text-sm font-medium text-white leading-tight mb-1 truncate">
                            {item.name}
                          </h4>
                          <p className="text-[10px] uppercase tracking-widest text-white/50 mb-2">
                            Цвет: {item.color}
                          </p>

                          <div className="mt-auto flex items-center justify-between">
                            {/* Qty */}
                            <div className="inline-flex items-center border border-white/10 rounded-full">
                              <button
                                onClick={() =>
                                  updateQuantity(item.id, item.color, item.quantity - 1)
                                }
                                className="w-7 h-7 flex items-center justify-center text-white/60 hover:text-white transition-colors"
                                aria-label="Уменьшить"
                              >
                                <Minus className="w-3 h-3" strokeWidth={2} />
                              </button>
                              <span className="w-7 text-center text-xs font-medium tabular-nums">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() =>
                                  updateQuantity(item.id, item.color, item.quantity + 1)
                                }
                                className="w-7 h-7 flex items-center justify-center text-white/60 hover:text-white transition-colors"
                                aria-label="Увеличить"
                              >
                                <Plus className="w-3 h-3" strokeWidth={2} />
                              </button>
                            </div>

                            <p className="text-sm font-medium text-white tabular-nums">
                              {formatPrice(item.price * item.quantity)} ₸
                            </p>
                          </div>
                        </div>

                        {/* Remove */}
                        <button
                          onClick={() => removeItem(item.id, item.color)}
                          className="self-start p-1.5 text-white/30 hover:text-white transition-colors"
                          aria-label="Удалить"
                        >
                          <Trash2 className="w-3.5 h-3.5" strokeWidth={1.5} />
                        </button>
                      </motion.li>
                    ))}
                  </AnimatePresence>

                  {items.length > 0 && (
                    <li className="pt-2">
                      <button
                        onClick={clearCart}
                        className="text-[10px] uppercase tracking-[0.25em] text-white/30 hover:text-white/70 transition-colors inline-flex items-center gap-1.5"
                      >
                        <Trash2 className="w-3 h-3" strokeWidth={1.5} />
                        Очистить корзину
                      </button>
                    </li>
                  )}
                </ul>
              )}
            </div>

            {/* Footer / Checkout */}
            {items.length > 0 && (
              <motion.div
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="border-t border-white/10 px-6 py-6 space-y-4 bg-gradient-to-b from-transparent to-black/40"
              >
                {/* Subtotal */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs text-white/50">
                    <span className="uppercase tracking-[0.2em]">Подытог</span>
                    <span className="tabular-nums">{formatPrice(totalPrice)} ₸</span>
                  </div>
                  <div className="flex items-center justify-between text-xs text-white/50">
                    <span className="uppercase tracking-[0.2em]">Доставка</span>
                    <span className="text-white/70">При оформлении</span>
                  </div>
                  <div className="h-px bg-white/10 my-3"></div>
                  <div className="flex items-baseline justify-between">
                    <span className="text-[10px] uppercase tracking-[0.3em] text-white/60 font-display">
                      Итого
                    </span>
                    <span className="text-2xl font-display text-white tabular-nums">
                      {formatPrice(totalPrice)} <span className="text-base text-white/60">₸</span>
                    </span>
                  </div>
                </div>

                {/* Note */}
                <div className="text-[10px] text-white/40 leading-relaxed bg-white/5 border border-white/5 rounded-xl px-4 py-3 font-light">
                  Оформление заказа через <span className="text-white/80 font-medium">Instagram Direct</span> —
                  напишите нам, и менеджер подтвердит заказ и способ оплаты.
                </div>

                {/* Checkout Button */}
                <button
                  onClick={handleCheckout}
                  className="btn-glow w-full py-4 bg-white text-black font-medium uppercase tracking-[0.25em] text-xs hover:bg-white/90 transition-all duration-500 rounded-full flex items-center justify-center gap-2 group"
                >
                  <Send className="w-4 h-4" strokeWidth={1.5} />
                  Оформить через Instagram
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-500 group-hover:translate-x-1" strokeWidth={1.5} />
                </button>
              </motion.div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
