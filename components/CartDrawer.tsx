import React from 'react';
import { X, Minus, Plus, ShoppingBag } from 'lucide-react';
import { CartItem } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onCheckout: () => void;
}

const CartDrawer: React.FC<CartDrawerProps> = ({ isOpen, onClose, items, onUpdateQuantity, onCheckout }) => {
  const total = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  return (
    <>
      {/* Backdrop */}
      <div 
        className={`fixed inset-0 bg-black/30 z-40 transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={onClose}
      />
      
      {/* Drawer */}
      <div className={`fixed inset-y-0 right-0 z-50 w-full sm:w-[400px] bg-white shadow-2xl transform transition-transform duration-300 ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex flex-col h-full">
          
          {/* Header */}
          <div className="p-5 border-b flex justify-between items-center bg-slate-50">
            <h2 className="text-xl font-semibold flex items-center gap-2">
              <ShoppingBag className="w-5 h-5" />
              Your Order
            </h2>
            <button onClick={onClose} className="p-2 hover:bg-slate-200 rounded-full">
              <X className="w-5 h-5 text-slate-500" />
            </button>
          </div>

          {/* Items */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {items.length === 0 ? (
              <div className="text-center text-slate-400 mt-20">
                <ShoppingBag className="w-16 h-16 mx-auto mb-4 opacity-20" />
                <p>Your cart is empty.</p>
                <button onClick={onClose} className="mt-4 text-indigo-600 font-medium hover:underline">Start Shopping</button>
              </div>
            ) : (
              items.map((item) => (
                <div key={item.cartId} className="flex gap-4">
                  <img src={item.image} alt={item.name} className="w-20 h-20 rounded-lg object-cover bg-slate-100" />
                  <div className="flex-1">
                    <h3 className="font-medium text-slate-800">{item.name}</h3>
                    <p className="text-sm text-slate-500 mb-2">${item.price.toFixed(2)}</p>
                    <div className="flex items-center gap-3">
                      <button 
                        onClick={() => onUpdateQuantity(item.cartId, -1)}
                        className="p-1 rounded-md border border-slate-200 hover:bg-slate-50"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="text-sm font-medium w-4 text-center">{item.quantity}</span>
                      <button 
                        onClick={() => onUpdateQuantity(item.cartId, 1)}
                        className="p-1 rounded-md border border-slate-200 hover:bg-slate-50"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold">${(item.price * item.quantity).toFixed(2)}</p>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer */}
          {items.length > 0 && (
            <div className="p-6 border-t bg-slate-50">
              <div className="flex justify-between mb-4">
                <span className="text-slate-600">Subtotal</span>
                <span className="font-bold text-lg">${total.toFixed(2)}</span>
              </div>
              <button 
                onClick={onCheckout}
                className="w-full py-3.5 bg-slate-900 text-white rounded-xl font-medium hover:bg-slate-800 transition-colors shadow-lg active:scale-[0.98]"
              >
                Checkout
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default CartDrawer;