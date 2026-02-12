import React, { useState, useMemo } from 'react';
import { ShoppingBag, Search, Coffee, Utensils, Store, ArrowLeft, Star, Clock, Flame } from 'lucide-react';
import { AppSection, Product, CartItem, ProductCategory } from './types';
import { MOCK_PRODUCTS } from './constants';
import CartDrawer from './components/CartDrawer';
import AIChatAssistant from './components/AIChatAssistant';

const App: React.FC = () => {
  const [currentSection, setCurrentSection] = useState<AppSection>(AppSection.HOME);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // Cart Logic
  const addToCart = (product: Product) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id 
            ? { ...item, quantity: item.quantity + 1 } 
            : item
        );
      }
      return [...prev, { ...product, cartId: Date.now().toString(), quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const updateQuantity = (cartId: string, delta: number) => {
    setCartItems(prev => prev.map(item => {
      if (item.cartId === cartId) {
        const newQty = Math.max(0, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }).filter(item => item.quantity > 0));
  };

  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  // Filter Logic
  const filteredProducts = useMemo(() => {
    return MOCK_PRODUCTS.filter(p => {
      const matchesSection = p.section === currentSection;
      const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                           p.category.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesSection && matchesSearch;
    });
  }, [currentSection, searchQuery]);

  // Section Styles
  const getSectionTheme = (section: AppSection) => {
    switch (section) {
      case AppSection.COFFEE:
        return 'bg-amber-50 text-amber-900 border-amber-200';
      case AppSection.RESTAURANT:
        return 'bg-stone-50 text-stone-900 border-stone-200';
      case AppSection.MINIMART:
        return 'bg-blue-50 text-blue-900 border-blue-200';
      default:
        return 'bg-slate-50 text-slate-900 border-slate-200';
    }
  };

  // Views
  const renderHome = () => (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <header className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-slate-800 to-indigo-800">
          Welcome to OmniOrder
        </h1>
        <p className="text-slate-500 text-lg max-w-2xl mx-auto">
          One destination for all your needs. Grab a morning brew, order a fine dinner, or stock up your pantry.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div 
          onClick={() => setCurrentSection(AppSection.COFFEE)}
          className="group cursor-pointer rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all hover:-translate-y-2 bg-white relative h-96"
        >
          <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-colors z-10" />
          <img src="https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=800&q=80" alt="Coffee" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
          <div className="absolute bottom-0 left-0 p-8 z-20 text-white">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-3 bg-amber-500 rounded-full">
                <Coffee className="w-6 h-6" />
              </div>
              <h2 className="text-2xl font-bold">The Coffee House</h2>
            </div>
            <p className="text-white/80">Artisan brews & fresh pastries.</p>
          </div>
        </div>

        <div 
          onClick={() => setCurrentSection(AppSection.RESTAURANT)}
          className="group cursor-pointer rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all hover:-translate-y-2 bg-white relative h-96"
        >
          <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-colors z-10" />
          <img src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80" alt="Restaurant" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
          <div className="absolute bottom-0 left-0 p-8 z-20 text-white">
             <div className="flex items-center gap-3 mb-2">
              <div className="p-3 bg-rose-500 rounded-full">
                <Utensils className="w-6 h-6" />
              </div>
              <h2 className="text-2xl font-bold">Gourmet Dining</h2>
            </div>
            <p className="text-white/80">Chef-curated meals delivered.</p>
          </div>
        </div>

        <div 
          onClick={() => setCurrentSection(AppSection.MINIMART)}
          className="group cursor-pointer rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all hover:-translate-y-2 bg-white relative h-96"
        >
          <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-colors z-10" />
          <img src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=800&q=80" alt="Minimart" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
          <div className="absolute bottom-0 left-0 p-8 z-20 text-white">
             <div className="flex items-center gap-3 mb-2">
              <div className="p-3 bg-blue-500 rounded-full">
                <Store className="w-6 h-6" />
              </div>
              <h2 className="text-2xl font-bold">Mini Mart</h2>
            </div>
            <p className="text-white/80">Essentials & groceries in minutes.</p>
          </div>
        </div>
      </div>
    </div>
  );

  const renderProductGrid = (sectionTitle: string, icon: React.ReactNode, themeClass: string) => (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-center mb-10 gap-4">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setCurrentSection(AppSection.HOME)} 
            className="p-2 rounded-full hover:bg-slate-200 transition-colors"
          >
            <ArrowLeft className="w-6 h-6 text-slate-600" />
          </button>
          <div className="flex items-center gap-3">
             <div className={`p-3 rounded-2xl ${themeClass.split(' ')[0]}`}>
               {icon}
             </div>
             <h1 className="text-3xl font-bold text-slate-800">{sectionTitle}</h1>
          </div>
        </div>
        
        {/* Search */}
        <div className="relative w-full md:w-96">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input 
            type="text" 
            placeholder={`Search ${sectionTitle.toLowerCase()}...`}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-3 rounded-xl border-none bg-white shadow-sm ring-1 ring-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none"
          />
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {filteredProducts.map(product => (
          <div key={product.id} className="bg-white rounded-2xl p-4 shadow-sm hover:shadow-xl transition-all border border-slate-100 flex flex-col group">
            <div className="relative mb-4 overflow-hidden rounded-xl aspect-[4/3]">
              <img src={product.image} alt={product.name} className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500" />
              {product.popular && (
                <div className="absolute top-2 right-2 bg-amber-400 text-white text-xs font-bold px-2 py-1 rounded-full shadow-sm flex items-center gap-1">
                  <Flame className="w-3 h-3" /> POPULAR
                </div>
              )}
            </div>
            
            <div className="flex justify-between items-start mb-2">
              <h3 className="font-bold text-lg text-slate-800 leading-tight">{product.name}</h3>
              <div className="flex items-center gap-1 text-amber-500 text-sm font-medium bg-amber-50 px-2 py-0.5 rounded-full">
                <Star className="w-3 h-3 fill-current" />
                {product.rating}
              </div>
            </div>

            <p className="text-slate-500 text-sm line-clamp-2 mb-4 flex-1">{product.description}</p>

            <div className="flex items-center gap-4 text-xs text-slate-400 mb-4">
               {product.prepTime && (
                 <div className="flex items-center gap-1">
                   <Clock className="w-3 h-3" />
                   {product.prepTime}
                 </div>
               )}
               {product.calories && (
                 <div>{product.calories} kcal</div>
               )}
            </div>

            <div className="flex items-center justify-between mt-auto">
              <span className="text-xl font-bold text-slate-900">${product.price.toFixed(2)}</span>
              <button 
                onClick={() => addToCart(product)}
                className="px-4 py-2 bg-slate-900 text-white rounded-lg text-sm font-medium hover:bg-slate-800 active:scale-95 transition-all"
              >
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <div className="text-center py-20">
          <p className="text-slate-400 text-lg">No products found matching "{searchQuery}"</p>
          <button onClick={() => setSearchQuery('')} className="mt-4 text-indigo-600 font-medium">Clear Search</button>
        </div>
      )}
    </div>
  );

  const renderCheckout = () => (
    <div className="max-w-2xl mx-auto px-4 py-12 text-center">
       <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
         <ShoppingBag className="w-12 h-12 text-green-600" />
       </div>
       <h2 className="text-3xl font-bold text-slate-900 mb-4">Order Placed Successfully!</h2>
       <p className="text-slate-600 mb-8">Thank you for your order. Your items will be prepared shortly.</p>
       <button 
         onClick={() => {
           setCartItems([]);
           setCurrentSection(AppSection.HOME);
         }}
         className="px-8 py-3 bg-slate-900 text-white rounded-xl hover:bg-slate-800 font-medium"
       >
         Back to Home
       </button>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 relative pb-20">
      
      {/* Navbar */}
      <nav className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div 
            onClick={() => setCurrentSection(AppSection.HOME)}
            className="flex items-center gap-2 cursor-pointer"
          >
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">O</div>
            <span className="font-bold text-xl tracking-tight text-slate-800">OmniOrder</span>
          </div>

          <div className="flex items-center gap-4">
             <button 
               onClick={() => setIsCartOpen(true)}
               className="relative p-2 hover:bg-slate-100 rounded-full transition-colors"
             >
               <ShoppingBag className="w-6 h-6 text-slate-700" />
               {cartCount > 0 && (
                 <span className="absolute top-0 right-0 w-5 h-5 bg-indigo-600 text-white text-xs font-bold rounded-full flex items-center justify-center border-2 border-white">
                   {cartCount}
                 </span>
               )}
             </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main>
        {currentSection === AppSection.HOME && renderHome()}
        
        {currentSection === AppSection.COFFEE && 
          renderProductGrid('The Coffee House', <Coffee className="w-6 h-6 text-amber-600" />, 'bg-amber-100 text-amber-600')
        }
        
        {currentSection === AppSection.RESTAURANT && 
          renderProductGrid('Gourmet Dining', <Utensils className="w-6 h-6 text-rose-600" />, 'bg-rose-100 text-rose-600')
        }
        
        {currentSection === AppSection.MINIMART && 
          renderProductGrid('Mini Mart', <Store className="w-6 h-6 text-blue-600" />, 'bg-blue-100 text-blue-600')
        }

        {currentSection === AppSection.CHECKOUT && renderCheckout()}
      </main>

      {/* Cart Drawer */}
      <CartDrawer 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        items={cartItems} 
        onUpdateQuantity={updateQuantity}
        onCheckout={() => {
          setIsCartOpen(false);
          setCurrentSection(AppSection.CHECKOUT);
        }}
      />

      {/* AI Assistant */}
      <AIChatAssistant onAddToCart={addToCart} />

    </div>
  );
};

export default App;