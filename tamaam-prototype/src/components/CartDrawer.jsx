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
            className="fixed inset-0 bg-black/70 z-50 backdrop-blur-sm"
          />

          {/* Drawer Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-[var(--color-background)] border-l border-[var(--color-border-hairline)] shadow-2xl z-50 flex flex-col"
          >
            {/* Header */}
            <div className="p-6 border-b border-[var(--color-border-hairline)] flex justify-between items-center bg-[var(--color-surface)]">
              <div className="flex items-center gap-3">
                <ShoppingBag size={20} className="text-[var(--color-accent)]" />
                <h2 className="font-serif text-xl font-light text-[var(--color-text-primary)] uppercase tracking-wider">Your Collection</h2>
              </div>
              <button 
                onClick={onClose}
                className="p-2 text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:bg-[var(--color-surface-hover)] rounded transition-all duration-300"
              >
                <X size={20} />
              </button>
            </div>

            {/* Cart Items List */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-thin">
              {cartItems.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-6">
                  <div className="w-16 h-16 rounded-full bg-[var(--color-surface)] border border-[var(--color-border-hairline)] flex items-center justify-center text-[var(--color-accent)]/40">
                    <ShoppingBag size={24} />
                  </div>
                  <div className="space-y-2">
                    <p className="font-serif text-lg text-[var(--color-text-primary)]">Your library is empty</p>
                    <p className="font-sans text-xs text-[var(--color-text-secondary)] max-w-[240px] leading-relaxed italic">
                      "Kitabein intezar kar rahi hain... Don't let your shelf stay lonely."
                    </p>
                  </div>
                </div>
              ) : (
                cartItems.map((item) => (
                  <div 
                    key={item.id}
                    className="flex gap-4 p-4 bg-[var(--color-surface)] border border-[var(--color-border-hairline)] rounded-lg hover:border-[var(--color-accent)]/20 transition-all duration-300"
                  >
                    {/* Cover Image */}
                    <div className="w-16 aspect-[3/4] bg-[var(--color-background)] rounded overflow-hidden flex items-center justify-center p-2 border border-[var(--color-border-hairline)]">
                      <img 
                        src={item.image} 
                        alt={item.title} 
                        className="w-full h-full object-contain filter drop-shadow-[0_4px_8px_rgba(0,0,0,0.5)]" 
                      />
                    </div>

                    {/* Details */}
                    <div className="flex-1 flex flex-col justify-between min-w-0">
                      <div>
                        <p className="text-[10px] font-sans tracking-widest text-[var(--color-accent)] uppercase mb-1">{item.category}</p>
                        <h3 className="font-serif text-sm text-[var(--color-text-primary)] leading-snug truncate">{item.title}</h3>
                      </div>
                      
                      {/* Controls */}
                      <div className="flex items-center justify-between mt-2">
                        <div className="flex items-center border border-[var(--color-border-hairline)] rounded overflow-hidden bg-[var(--color-background)]">
                          <button 
                            data-testid={`minus-${item.id}`}
                            onClick={() => onUpdateQuantity(item.id, (item.quantity || 1) - 1)}
                            className="p-1 px-2 hover:bg-[var(--color-surface-hover)] text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors duration-300"
                            disabled={(item.quantity || 1) <= 1}
                          >
                            <Minus size={12} />
                          </button>
                          <span className="px-3 text-xs font-sans text-[var(--color-text-primary)]">
                            {item.quantity || 1}
                          </span>
                          <button 
                            data-testid={`plus-${item.id}`}
                            onClick={() => onUpdateQuantity(item.id, (item.quantity || 1) + 1)}
                            className="p-1 px-2 hover:bg-[var(--color-surface-hover)] text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors duration-300"
                          >
                            <Plus size={12} />
                          </button>
                        </div>

                        <button 
                          data-testid={`delete-${item.id}`}
                          onClick={() => onRemoveItem(item.id)}
                          className="text-red-500/60 hover:text-red-500 p-1.5 transition-colors duration-300"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>

                    {/* Price */}
                    <div className="text-right flex flex-col justify-between">
                      <span className="font-sans text-xs text-[var(--color-text-secondary)]">Rs. {item.price}</span>
                      <span className="font-sans text-xs font-semibold text-[var(--color-text-primary)]">
                        Rs. {item.price * (item.quantity || 1)}
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer / Summary */}
            {cartItems.length > 0 && (
              <div className="p-6 border-t border-[var(--color-border-hairline)] bg-[var(--color-surface)] space-y-6">
                <div className="flex justify-between items-center">
                  <span className="font-serif text-sm text-[var(--color-text-secondary)]">Subtotal</span>
                  <span className="font-sans text-lg font-bold text-[var(--color-accent)]">Rs. {subtotal}</span>
                </div>
                
                <p className="text-[10px] text-[var(--color-text-secondary)] font-sans text-center leading-relaxed">
                  Shipping and taxes calculated at checkout. Free shipping on collections!
                </p>

                <button 
                  onClick={onCheckout}
                  className="w-full py-4 bg-[var(--color-accent)] text-[var(--color-background)] rounded font-sans text-xs tracking-widest uppercase hover:bg-white active:scale-[0.98] transition-all duration-300 font-semibold shadow-[0_4px_20px_rgba(212,175,55,0.25)]"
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
