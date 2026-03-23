import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingBag, X, Plus, Minus, ArrowLeft, User } from 'lucide-react';
import { products, Product, CartItem } from './types';

// --- Components ---

const Navbar = ({ 
  setCurrentView, 
  setIsCartOpen, 
  cartCount 
}: { 
  setCurrentView: (view: string) => void; 
  setIsCartOpen: (open: boolean) => void;
  cartCount: number;
}) => (
  <nav className="fixed top-0 left-0 right-0 z-40 bg-canvas/80 backdrop-blur-md border-b border-espresso/5 px-6 py-4 flex items-center justify-between">
    <div className="flex items-center space-x-8">
      <button 
        onClick={() => setCurrentView('shop')}
        className="text-xs uppercase tracking-widest font-medium hover:opacity-60 transition-opacity"
      >
        Shop
      </button>
      <button 
        onClick={() => setCurrentView('about')}
        className="text-xs uppercase tracking-widest font-medium hover:opacity-60 transition-opacity hidden sm:block"
      >
        About
      </button>
    </div>

    <div className="absolute left-1/2 -translate-x-1/2">
      <img 
        src="https://images.unsplash.com/photo-1599305090748-366398a67cb5?auto=format&fit=crop&q=80&w=200" 
        alt="TORIA'S" 
        onClick={() => setCurrentView('home')}
        className="h-12 cursor-pointer object-contain"
        referrerPolicy="no-referrer"
      />
    </div>

    <div className="flex items-center space-x-6">
      <button 
        onClick={() => setCurrentView('signup')}
        className="text-xs uppercase tracking-widest font-medium hover:opacity-60 transition-opacity hidden sm:flex items-center gap-2"
      >
        Sign In
      </button>
      <button 
        onClick={() => setIsCartOpen(true)}
        className="relative p-1 hover:opacity-60 transition-opacity"
      >
        <ShoppingBag size={20} strokeWidth={1.5} />
        {cartCount > 0 && (
          <span className="absolute -top-1 -right-1 w-2 h-2 bg-burnt-orange rounded-full" />
        )}
      </button>
    </div>
  </nav>
);

const CartDrawer = ({ 
  isOpen, 
  onClose, 
  cart, 
  updateQuantity, 
  removeFromCart 
}: { 
  isOpen: boolean; 
  onClose: () => void;
  cart: CartItem[];
  updateQuantity: (id: string, size: string, delta: number) => void;
  removeFromCart: (id: string, size: string) => void;
}) => {
  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-espresso/20 backdrop-blur-sm z-50"
          />
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-full w-full max-w-md bg-sand z-50 shadow-2xl flex flex-col"
          >
            <div className="p-6 flex items-center justify-between border-b border-espresso/10">
              <h2 className="text-xl font-serif">Your Bag</h2>
              <button onClick={onClose} className="p-2 hover:opacity-60 transition-opacity">
                <X size={24} strokeWidth={1.5} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-8">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-espresso/40 space-y-4">
                  <ShoppingBag size={48} strokeWidth={1} />
                  <p className="font-medium uppercase tracking-widest text-xs">Your bag is empty</p>
                </div>
              ) : (
                cart.map((item) => (
                  <div key={`${item.id}-${item.selectedSize}`} className="flex gap-4">
                    <div className="w-24 h-32 bg-espresso/5 overflow-hidden">
                      <img 
                        src={item.image} 
                        alt={item.name} 
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div className="flex-1 flex flex-col justify-between py-1">
                      <div>
                        <div className="flex justify-between items-start">
                          <h3 className="text-sm font-medium leading-tight">{item.name}</h3>
                          <button 
                            onClick={() => removeFromCart(item.id, item.selectedSize)}
                            className="text-espresso/40 hover:text-espresso transition-colors"
                          >
                            <X size={16} />
                          </button>
                        </div>
                        <p className="text-xs text-espresso/60 mt-1 uppercase tracking-wider">Size: {item.selectedSize}</p>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex items-center border border-espresso/10 rounded-sm">
                          <button 
                            onClick={() => updateQuantity(item.id, item.selectedSize, -1)}
                            className="p-1 hover:bg-espresso/5 transition-colors"
                          >
                            <Minus size={14} />
                          </button>
                          <span className="px-3 text-xs font-medium">{item.quantity}</span>
                          <button 
                            onClick={() => updateQuantity(item.id, item.selectedSize, 1)}
                            className="p-1 hover:bg-espresso/5 transition-colors"
                          >
                            <Plus size={14} />
                          </button>
                        </div>
                        <p className="text-sm font-medium">${(item.price * item.quantity).toFixed(2)}</p>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {cart.length > 0 && (
              <div className="p-6 border-t border-espresso/10 space-y-4 bg-sand">
                <div className="flex justify-between items-center">
                  <span className="text-xs uppercase tracking-widest text-espresso/60">Subtotal</span>
                  <span className="text-lg font-medium">${subtotal.toFixed(2)}</span>
                </div>
                <button className="w-full bg-burnt-orange text-white py-4 uppercase tracking-[0.2em] text-xs font-semibold hover:brightness-110 transition-all active:scale-[0.98]">
                  Checkout
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

const Footer = () => (
  <footer className="bg-sand py-20 px-6 border-t border-espresso/5 mt-20">
    <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
      <div className="space-y-6">
        <img 
          src="https://images.unsplash.com/photo-1599305090748-366398a67cb5?auto=format&fit=crop&q=80&w=200" 
          alt="TORIA'S" 
          className="h-10 object-contain"
          referrerPolicy="no-referrer"
        />
        <p className="text-sm text-espresso/60 leading-relaxed max-w-xs">
          Elevated essentials for the modern woman. Designed with intention, crafted for longevity.
        </p>
      </div>
      
      <div className="space-y-4">
        <h4 className="text-xs uppercase tracking-[0.2em] font-bold">Shop</h4>
        <ul className="space-y-2 text-sm text-espresso/60">
          <li className="hover:text-espresso cursor-pointer transition-colors">New Arrivals</li>
          <li className="hover:text-espresso cursor-pointer transition-colors">Dresses</li>
          <li className="hover:text-espresso cursor-pointer transition-colors">Tops</li>
          <li className="hover:text-espresso cursor-pointer transition-colors">Bottoms</li>
        </ul>
      </div>

      <div className="space-y-4">
        <h4 className="text-xs uppercase tracking-[0.2em] font-bold">Support</h4>
        <ul className="space-y-2 text-sm text-espresso/60">
          <li className="hover:text-espresso cursor-pointer transition-colors">Shipping</li>
          <li className="hover:text-espresso cursor-pointer transition-colors">Returns</li>
          <li className="hover:text-espresso cursor-pointer transition-colors">Contact</li>
          <li className="hover:text-espresso cursor-pointer transition-colors">Size Guide</li>
        </ul>
      </div>

      <div className="space-y-4">
        <h4 className="text-xs uppercase tracking-[0.2em] font-bold">Newsletter</h4>
        <p className="text-sm text-espresso/60">Join our community for early access.</p>
        <div className="flex border-b border-espresso/20 py-2">
          <input 
            type="email" 
            placeholder="Email Address" 
            className="bg-transparent text-sm w-full outline-none placeholder:text-espresso/30"
          />
          <button className="text-xs uppercase tracking-widest font-bold">Join</button>
        </div>
      </div>
    </div>
    <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-espresso/5 flex flex-col md:flex-row justify-between items-center gap-4">
      <p className="text-[10px] uppercase tracking-widest text-espresso/40">© 2026 TORIA'S. All rights reserved.</p>
      <div className="flex space-x-6 text-[10px] uppercase tracking-widest text-espresso/40">
        <span className="hover:text-espresso cursor-pointer transition-colors">Privacy Policy</span>
        <span className="hover:text-espresso cursor-pointer transition-colors">Terms of Service</span>
      </div>
    </div>
  </footer>
);

// --- Views ---

const HomeView = ({ onShopClick }: { onShopClick: () => void }) => (
  <motion.div 
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    className="pt-20"
  >
    <section className="relative h-[90vh] w-full overflow-hidden">
      <img 
        src="https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&q=80&w=2000" 
        alt="Hero" 
        className="w-full h-full object-cover"
        referrerPolicy="no-referrer"
      />
      <div className="absolute inset-0 bg-espresso/10 flex flex-col items-center justify-center text-center px-6">
        <motion.h2 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-5xl md:text-7xl text-white mb-8 font-serif italic"
        >
          Elevated Everyday.
        </motion.h2>
        <motion.button 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
          onClick={onShopClick}
          className="px-10 py-4 border border-white text-white uppercase tracking-[0.3em] text-xs font-semibold hover:bg-white hover:text-espresso transition-all duration-500"
        >
          Shop the Collection
        </motion.button>
      </div>
    </section>

    <section className="py-24 px-6 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-24 items-center">
        <div className="space-y-8">
          <span className="text-xs uppercase tracking-[0.3em] text-espresso/40">Our Philosophy</span>
          <h3 className="text-4xl font-serif leading-tight">Minimalism is not about having less. It's about making room for more of what matters.</h3>
          <p className="text-espresso/60 leading-relaxed">
            We believe in the power of a curated wardrobe. Each piece in our collection is designed to be a timeless staple, transcending seasons and trends.
          </p>
          <button 
            onClick={onShopClick}
            className="text-xs uppercase tracking-widest font-bold border-b border-espresso pb-1 hover:opacity-60 transition-opacity"
          >
            Discover More
          </button>
        </div>
        <div className="aspect-[4/5] bg-espresso/5 overflow-hidden">
          <img 
            src="https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&q=80&w=1000" 
            alt="Philosophy" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
      </div>
    </section>
  </motion.div>
);

const ShopView = ({ 
  onProductClick 
}: { 
  onProductClick: (id: string) => void 
}) => (
  <motion.div 
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    className="pt-32 px-6 max-w-7xl mx-auto pb-20"
  >
    <div className="mb-16 space-y-4">
      <h2 className="text-4xl font-serif">The Collection</h2>
      <p className="text-espresso/40 uppercase tracking-widest text-[10px]">{products.length} Items</p>
    </div>

    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
      {products.map((product) => (
        <motion.div 
          key={product.id}
          whileHover={{ y: -5 }}
          onClick={() => onProductClick(product.id)}
          className="group cursor-pointer"
        >
          <div className="aspect-[3/4] bg-espresso/5 overflow-hidden mb-6">
            <img 
              src={product.image} 
              alt={product.name} 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="space-y-1">
            <h3 className="text-sm font-medium tracking-tight group-hover:opacity-60 transition-opacity">{product.name}</h3>
            <p className="text-sm text-espresso/60">${product.price.toFixed(2)}</p>
          </div>
        </motion.div>
      ))}
    </div>
  </motion.div>
);

const ProductDetailView = ({ 
  productId, 
  onBack, 
  addToCart 
}: { 
  productId: string; 
  onBack: () => void;
  addToCart: (product: Product, size: string) => void;
}) => {
  const product = products.find(p => p.id === productId);
  const [selectedSize, setSelectedSize] = useState('S');
  const sizes = ['XS', 'S', 'M', 'L', 'XL'];

  if (!product) return null;

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="pt-32 px-6 max-w-7xl mx-auto pb-20"
    >
      <button 
        onClick={onBack}
        className="flex items-center gap-2 text-xs uppercase tracking-widest font-bold mb-12 hover:opacity-60 transition-opacity"
      >
        <ArrowLeft size={14} /> Back to Shop
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        <div className="aspect-[3/4] bg-espresso/5 overflow-hidden">
          <img 
            src={product.image} 
            alt={product.name} 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>

        <div className="flex flex-col justify-center space-y-10">
          <div className="space-y-4">
            <span className="text-xs uppercase tracking-[0.2em] text-espresso/40">{product.category}</span>
            <h2 className="text-4xl font-serif">{product.name}</h2>
            <p className="text-2xl font-light">${product.price.toFixed(2)}</p>
          </div>

          <p className="text-espresso/60 leading-relaxed max-w-md">
            {product.description}
          </p>

          <div className="space-y-4">
            <span className="text-xs uppercase tracking-widest font-bold">Select Size</span>
            <div className="flex gap-3">
              {sizes.map(size => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`w-12 h-12 flex items-center justify-center text-xs font-medium border transition-all ${
                    selectedSize === size 
                      ? 'bg-espresso text-white border-espresso' 
                      : 'border-espresso/10 hover:border-espresso'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <button 
            onClick={() => addToCart(product, selectedSize)}
            className="w-full max-w-sm bg-burnt-orange text-white py-5 uppercase tracking-[0.2em] text-xs font-semibold hover:brightness-110 transition-all active:scale-[0.98]"
          >
            Add to Cart
          </button>

          <div className="pt-8 border-t border-espresso/5 space-y-4">
            <details className="group">
              <summary className="flex items-center justify-between cursor-pointer list-none py-2">
                <span className="text-xs uppercase tracking-widest font-bold">Material & Care</span>
                <Plus size={14} className="group-open:hidden" />
                <Minus size={14} className="hidden group-open:block" />
              </summary>
              <p className="text-xs text-espresso/60 leading-relaxed pt-2">
                Hand wash cold. Do not bleach. Dry flat. Iron low heat if necessary.
              </p>
            </details>
            <details className="group">
              <summary className="flex items-center justify-between cursor-pointer list-none py-2">
                <span className="text-xs uppercase tracking-widest font-bold">Shipping & Returns</span>
                <Plus size={14} className="group-open:hidden" />
                <Minus size={14} className="hidden group-open:block" />
              </summary>
              <p className="text-xs text-espresso/60 leading-relaxed pt-2">
                Free standard shipping on orders over $200. Returns accepted within 30 days.
              </p>
            </details>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const AboutView = () => (
  <motion.div 
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    className="pt-32 px-6 max-w-7xl mx-auto pb-20"
  >
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
      <div className="space-y-12">
        <div className="space-y-4">
          <span className="text-xs uppercase tracking-[0.3em] text-espresso/40">Our Story</span>
          <h2 className="text-5xl font-serif italic leading-tight">The Power of a Dream.</h2>
        </div>
        
        <div className="space-y-6 text-espresso/70 leading-relaxed">
          <p>
            Founded in Lagos by a teenage girl with a sketchbook and a relentless dream, TORIA'S began in a small bedroom with barely any capital but an abundance of vision. 
          </p>
          <p>
            Victoria (Toria) believed that the rich heritage of Nigerian textiles could be translated into a global, minimalist language. What started with a single hand-sewn piece has grown into a community that celebrates the beauty of starting small and dreaming big.
          </p>
          <p>
            We still honor those early days by ensuring every garment is crafted with the same grit, passion, and attention to detail that defined our very first stitch. We are proof that luxury isn't about where you start, but where you're going.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-12 pt-8 border-t border-espresso/10">
          <div className="space-y-2">
            <h4 className="text-xs uppercase tracking-widest font-bold">Humble Beginnings</h4>
            <p className="text-xs text-espresso/60 leading-relaxed">From a single sewing machine to a global brand, we stay rooted in our Lagos origins.</p>
          </div>
          <div className="space-y-2">
            <h4 className="text-xs uppercase tracking-widest font-bold">Visionary Design</h4>
            <p className="text-xs text-espresso/60 leading-relaxed">Minimalism infused with the soul of the continent, designed for the modern woman.</p>
          </div>
        </div>
      </div>

      <div className="relative aspect-[3/4] bg-espresso/5 overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1529139572177-393f923f4c67?auto=format&fit=crop&q=80&w=1000" 
          alt="About Toria's" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute bottom-8 right-8 bg-canvas p-6 max-w-[200px] hidden md:block">
          <p className="text-[10px] uppercase tracking-[0.2em] leading-loose">
            "We don't just make clothes. We create the canvas for your life's most meaningful moments."
          </p>
        </div>
      </div>
    </div>

    <section className="mt-40 text-center space-y-16">
      <div className="max-w-2xl mx-auto space-y-4">
        <span className="text-xs uppercase tracking-[0.3em] text-espresso/40">The Studio</span>
        <h3 className="text-3xl font-serif italic">Where ideas take shape.</h3>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="aspect-square bg-espresso/5 overflow-hidden">
          <img src="https://images.unsplash.com/photo-1564485377539-4af72d1f6a2f?auto=format&fit=crop&q=80&w=800" alt="Studio 1" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
        </div>
        <div className="aspect-square bg-espresso/5 overflow-hidden">
          <img src="https://images.unsplash.com/photo-1516762689617-e1cffcef479d?auto=format&fit=crop&q=80&w=800" alt="Studio 2" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
        </div>
        <div className="aspect-square bg-espresso/5 overflow-hidden">
          <img src="https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&q=80&w=800" alt="Studio 3" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
        </div>
      </div>
    </section>
  </motion.div>
);

const SignUpView = () => (
  <motion.div 
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    className="min-h-screen pt-32 px-6 flex items-center justify-center"
  >
    <div className="w-full max-w-md space-y-12">
      <div className="text-center space-y-4">
        <h2 className="text-4xl font-serif">Create Account</h2>
        <p className="text-sm text-espresso/60">Join TORIA'S for a personalized shopping experience.</p>
      </div>

      <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
        <div className="space-y-6">
          <div className="space-y-2">
            <label className="text-[10px] uppercase tracking-widest font-bold text-espresso/40">Email Address</label>
            <input 
              type="email" 
              className="w-full bg-sand px-4 py-4 outline-none border-b border-espresso/10 focus:border-espresso transition-colors text-sm"
              placeholder="hello@example.com"
            />
          </div>
          <div className="space-y-2">
            <label className="text-[10px] uppercase tracking-widest font-bold text-espresso/40">Password</label>
            <input 
              type="password" 
              className="w-full bg-sand px-4 py-4 outline-none border-b border-espresso/10 focus:border-espresso transition-colors text-sm"
              placeholder="••••••••"
            />
          </div>
        </div>

        <button className="w-full bg-burnt-orange text-white py-5 uppercase tracking-[0.2em] text-xs font-semibold hover:brightness-110 transition-all active:scale-[0.98]">
          Create Account
        </button>

        <p className="text-center text-xs text-espresso/60">
          Already have an account? <span className="font-bold border-b border-espresso cursor-pointer">Sign In</span>
        </p>
      </form>
    </div>
  </motion.div>
);

// --- Main App ---

export default function App() {
  const [currentView, setCurrentView] = useState('home');
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Scroll to top on view change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentView]);

  const addToCart = (product: Product, size: string) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id && item.selectedSize === size);
      if (existing) {
        return prev.map(item => 
          item.id === product.id && item.selectedSize === size 
            ? { ...item, quantity: item.quantity + 1 } 
            : item
        );
      }
      return [...prev, { ...product, quantity: 1, selectedSize: size }];
    });
    setIsCartOpen(true);
  };

  const updateQuantity = (id: string, size: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id && item.selectedSize === size) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const removeFromCart = (id: string, size: string) => {
    setCart(prev => prev.filter(item => !(item.id === id && item.selectedSize === size)));
  };

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  const renderView = () => {
    switch (currentView) {
      case 'home':
        return <HomeView onShopClick={() => setCurrentView('shop')} />;
      case 'shop':
        return (
          <ShopView 
            onProductClick={(id) => {
              setSelectedProductId(id);
              setCurrentView('product');
            }} 
          />
        );
      case 'product':
        return selectedProductId ? (
          <ProductDetailView 
            productId={selectedProductId} 
            onBack={() => setCurrentView('shop')}
            addToCart={addToCart}
          />
        ) : <ShopView onProductClick={(id) => {
          setSelectedProductId(id);
          setCurrentView('product');
        }} />;
      case 'signup':
        return <SignUpView />;
      case 'about':
        return <AboutView />;
      default:
        return <HomeView onShopClick={() => setCurrentView('shop')} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar 
        setCurrentView={setCurrentView} 
        setIsCartOpen={setIsCartOpen}
        cartCount={cartCount}
      />
      
      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentView}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
          >
            {renderView()}
          </motion.div>
        </AnimatePresence>
      </main>

      <CartDrawer 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        updateQuantity={updateQuantity}
        removeFromCart={removeFromCart}
      />

      <Footer />
    </div>
  );
}
