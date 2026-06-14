import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Minus, Trash2, ShoppingBag } from 'lucide-react';

export function CartDrawer({ isOpen, onClose, cartItems, onUpdateQuantity, onRemoveItem, onCheckout }) {
  const subtotal = cartItems.reduce((acc, item) => acc + item.price * (item.quantity || 1), 0);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 z-50 backdrop-blur-sm"
          />

          {/* Drawer Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-[#09090b] border-l border-white/5 shadow-2xl z-50 flex flex-col"
          >
            {/* Header */}
            <div className="p-6 border-b border-white/5 flex justify-between items-center bg-[#131316]">
              <div className="flex items-center gap-3">
                <ShoppingBag size={20} className="text-gold" />
                <h2 className="font-serif text-xl font-light text-text uppercase tracking-wider">Your Collection</h2>
              </div>
              <button 
                onClick={onClose}
                className="p-2 text-muted hover:text-white hover:bg-white/5 rounded transition-all duration-300"
              >
                <X size={20} />
              </button>
            </div>

            {/* Cart Items List */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-thin">
              {cartItems.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-6">
                  <div className="w-16 h-16 rounded-full bg-[#131316] border border-white/5 flex items-center justify-center text-gold/40">
                    <ShoppingBag size={24} />
                  </div>
                  <div className="space-y-2">
                    <p className="font-serif text-lg text-text">Your library is empty</p>
                    <p className="font-sans text-xs text-muted max-w-[240px] leading-relaxed italic">
                      "Kitabein intezar kar rahi hain... Don't let your shelf stay lonely."
                    </p>
                  </div>
                </div>
              ) : (
                cartItems.map((item) => (
                  <div 
                    key={item.id}
                    className="flex gap-4 p-4 bg-[#131316] border border-white/5 rounded-lg hover:border-gold/20 transition-all duration-300"
                  >
                    {/* Cover Image */}
                    <div className="w-16 aspect-[3/4] bg-[#09090b] rounded overflow-hidden flex items-center justify-center p-2 border border-white/5">
                      <img 
                        src={item.image} 
                        alt={item.title} 
                        className="w-full h-full object-contain filter drop-shadow-[0_4px_8px_rgba(0,0,0,0.5)]" 
                      />
                    </div>

                    {/* Details */}
                    <div className="flex-1 flex flex-col justify-between min-w-0">
                      <div>
                        <p className="text-[10px] font-sans tracking-widest text-[#d97706] uppercase mb-1">{item.category}</p>
                        <h3 className="font-serif text-sm text-text leading-snug truncate">{item.title}</h3>
                      </div>
                      
                      {/* Controls */}
                      <div className="flex items-center justify-between mt-2">
                        <div className="flex items-center border border-white/10 rounded overflow-hidden bg-[#09090b]">
                          <button 
                            data-testid={`minus-${item.id}`}
                            onClick={() => onUpdateQuantity(item.id, (item.quantity || 1) - 1)}
                            className="p-1 px-2 hover:bg-white/5 text-muted hover:text-white transition-colors duration-300"
                            disabled={(item.quantity || 1) <= 1}
                          >
                            <Minus size={12} />
                          </button>
                          <span className="px-3 text-xs font-sans text-text">
                            {item.quantity || 1}
                          </span>
                          <button 
                            data-testid={`plus-${item.id}`}
                            onClick={() => onUpdateQuantity(item.id, (item.quantity || 1) + 1)}
                            className="p-1 px-2 hover:bg-white/5 text-muted hover:text-white transition-colors duration-300"
                          >
                            <Plus size={12} />
                          </button>
                        </div>

                        <button 
                          data-testid={`delete-${item.id}`}
                          onClick={() => onRemoveItem(item.id)}
                          className="text-[#ef4444]/60 hover:text-[#ef4444] p-1.5 transition-colors duration-300"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>

                    {/* Price */}
                    <div className="text-right flex flex-col justify-between">
                      <span className="font-sans text-xs text-muted">Rs. {item.price}</span>
                      <span className="font-sans text-xs font-semibold text-text">
                        Rs. {item.price * (item.quantity || 1)}
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer / Summary */}
            {cartItems.length > 0 && (
              <div className="p-6 border-t border-white/5 bg-[#131316] space-y-6">
                <div className="flex justify-between items-center">
                  <span className="font-serif text-sm text-muted">Subtotal</span>
                  <span className="font-sans text-lg font-bold text-gold">Rs. {subtotal}</span>
                </div>
                
                <p className="text-[10px] text-muted font-sans text-center leading-relaxed">
                  Shipping and taxes calculated at checkout. Free shipping on collections!
                </p>

                <button 
                  onClick={onCheckout}
                  className="w-full py-4 bg-[#d97706] text-white rounded font-sans text-xs tracking-widest uppercase hover:bg-[#b45309] active:scale-[0.98] transition-all duration-300 font-semibold shadow-[0_4px_20px_rgba(217,119,6,0.2)]"
                >
                  Proceed to Checkout
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
