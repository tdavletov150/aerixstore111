import Header from './components/Header';
import Hero from './components/Hero';
import ProductGrid from './components/ProductGrid';
import Footer from './components/Footer';
import ChatWidget from './components/ChatWidget';
import CartDrawer from './components/CartDrawer';
import DirectFloatingButton from './components/DirectFloatingButton';
import { CartProvider } from './context/CartContext';

function App() {
  return (
    <CartProvider>
      <div className="min-h-screen bg-black text-white selection:bg-white selection:text-black font-sans antialiased">
        <Header />
        <main>
          <Hero />
          {/* Soft fade between sections */}
          <div className="h-32 bg-gradient-to-b from-black via-zinc-950/50 to-black -mt-32 pointer-events-none relative z-0"></div>
          <ProductGrid />
        </main>
        <Footer />
        <ChatWidget />
        <DirectFloatingButton />
        <CartDrawer />
      </div>
    </CartProvider>
  );
}

export default App;
