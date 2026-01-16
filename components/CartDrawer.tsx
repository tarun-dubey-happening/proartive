import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Trash2, ShoppingBag } from 'lucide-react';
import { CartItem } from '../types';
import { Button } from './Button';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onRemove: (id: string) => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({ isOpen, onClose, items, onRemove }) => {
  const total = items.reduce((sum, item) => sum + item.price, 0);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50"
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-full w-full max-w-md bg-surface z-50 shadow-2xl flex flex-col border-l border-outline/10"
          >
            <div className="p-6 bg-surface-variant/30 border-b border-outline/10 flex justify-between items-center">
              <div className="flex items-center gap-3">
                 <ShoppingBag className="w-6 h-6 text-primary"/>
                 <h2 className="headline-small font-serif">Your Cart ({items.length})</h2>
              </div>
              <button onClick={onClose} className="p-2 hover:bg-black/5 rounded-full"><X className="w-6 h-6"/></button>
            </div>

            <div className="flex-grow overflow-y-auto p-6 space-y-6">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center opacity-60">
                   <ShoppingBag className="w-16 h-16 mb-4 text-outline"/>
                   <p className="title-medium">Your cart is empty</p>
                   <p className="body-medium mt-2">Browse our collection to find your masterpiece.</p>
                </div>
              ) : (
                items.map((item, index) => (
                  <motion.div 
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    key={`${item.id}-${index}`} 
                    className="flex gap-4 p-4 rounded-md3-lg bg-surface-variant/20 border border-outline/10"
                  >
                    <img src={item.image} alt={item.title} className="w-20 h-20 object-cover rounded-md3-md bg-surface-variant"/>
                    <div className="flex-grow">
                      <h4 className="title-medium font-bold">{item.title}</h4>
                      <p className="body-small text-on-surface-variant">{item.subtitle}</p>
                      {item.details && <p className="body-small text-primary mt-0.5">{item.details}</p>}
                      <div className="flex justify-between items-center mt-2">
                         <span className="label-large font-bold">${item.price.toFixed(2)}</span>
                         <button onClick={() => onRemove(item.id)} className="text-error hover:bg-error/10 p-1.5 rounded-full transition-colors">
                            <Trash2 className="w-4 h-4"/>
                         </button>
                      </div>
                    </div>
                  </motion.div>
                ))
              )}
            </div>

            {items.length > 0 && (
              <div className="p-6 border-t border-outline/10 bg-surface">
                <div className="flex justify-between items-center mb-6">
                  <span className="title-large text-on-surface-variant">Total</span>
                  <span className="headline-small font-bold text-primary">${total.toFixed(2)}</span>
                </div>
                <Button className="w-full" onClick={() => alert('Proceeding to payment gateway...')}>
                   Checkout Now
                </Button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};