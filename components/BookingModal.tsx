import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Calendar, CreditCard, CheckCircle } from 'lucide-react';
import { ClassItem, PricingTier, CartItem } from '../types';
import { Button } from './Button';

interface BookingModalProps {
  item: ClassItem | null;
  selectedTier: PricingTier | null;
  isOpen: boolean;
  onClose: () => void;
  onAddToCart?: (item: CartItem) => void;
}

export const BookingModal: React.FC<BookingModalProps> = ({ item, selectedTier, isOpen, onClose, onAddToCart }) => {
  const [step, setStep] = useState(1);
  const [selectedDate, setSelectedDate] = useState<string>('Sat, Oct 12');

  // Reset step when modal opens
  useEffect(() => {
    if (isOpen) {
        setStep(1);
        setSelectedDate('Sat, Oct 12');
    }
  }, [isOpen]);

  if (!isOpen || !item) return null;

  const nextStep = () => setStep(s => s + 1);
  const prevStep = () => setStep(s => s - 1);

  // Parsing helper to get a number from the price string (e.g. "$160" -> 160)
  const getPriceValue = (priceStr: string) => {
    const num = parseFloat(priceStr.replace(/[^0-9.]/g, ''));
    return isNaN(num) ? 0 : num;
  };

  const planTitle = selectedTier ? selectedTier.title : `${item.title} (Drop-in)`;
  const planPriceStr = selectedTier ? selectedTier.priceRange : `$${item.pricePerClass}`;
  const basePrice = getPriceValue(planPriceStr);
  const processingFee = 2.00;
  const totalPrice = basePrice + processingFee;
  
  // Logic to determine date selection title
  const isPackage = selectedTier?.title.toLowerCase().includes('package');
  const dateSectionTitle = isPackage ? "Select Start Date" : "Select Session Date";

  const handleAddToCartAction = () => {
      if (onAddToCart) {
          onAddToCart({
              id: `${item.id}-${Date.now()}`,
              title: item.title,
              subtitle: item.instructor,
              price: totalPrice,
              image: item.image,
              type: 'class',
              details: `${selectedTier ? selectedTier.title : 'Drop-in'} • ${selectedDate}`
          });
          onClose();
      }
  };

  const dates = ['Sat, Oct 12', 'Sat, Oct 19', 'Sat, Oct 26'];

  const renderStep1 = () => (
    <div className="space-y-4">
      <h3 className="text-lg font-bold text-gray-800">{dateSectionTitle}</h3>
      <div className="flex gap-2 overflow-x-auto pb-2">
         {dates.map((date, i) => (
           <button 
             key={i} 
             onClick={() => setSelectedDate(date)}
             className={`flex-shrink-0 border rounded-xl p-3 transition-all text-center min-w-[100px] ${selectedDate === date ? 'border-primary bg-primary-container ring-2 ring-primary' : 'border-primary/30 hover:bg-primary-container/50'}`}
           >
             <span className="block text-xs text-gray-500 uppercase">{isPackage ? 'Start' : 'Date'}</span>
             <span className="block font-bold text-primary-dark">{date}</span>
             <span className="block text-xs text-gray-400">{item.schedule.split(' ')[1] || '10:00'}</span>
           </button>
         ))}
      </div>
      
      <div className="bg-surface-variant p-4 rounded-xl">
        <h4 className="font-bold text-sm mb-2">Summary</h4>
        <div className="flex justify-between text-sm">
          <span className="font-medium">{planTitle}</span>
          <span>{planPriceStr}</span>
        </div>
        <div className="flex justify-between text-sm mt-1 text-gray-500">
          <span>Processing Fee</span>
          <span>${processingFee.toFixed(2)}</span>
        </div>
        <div className="border-t border-gray-300 mt-2 pt-2 flex justify-between font-bold text-lg">
          <span>Total</span>
          <span>${totalPrice.toFixed(2)}</span>
        </div>
        {selectedTier && (
           <div className="mt-3 text-xs text-gray-600 bg-white/50 p-2 rounded border border-gray-200">
              <strong>Includes:</strong> {selectedTier.features.slice(0, 2).join(', ')}...
           </div>
        )}
      </div>
    </div>
  );

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <motion.div 
          initial={{ opacity: 0 }} 
          animate={{ opacity: 1 }} 
          exit={{ opacity: 0 }} 
          onClick={onClose}
          className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        />
        <motion.div 
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative bg-white rounded-3xl w-full max-w-md shadow-2xl overflow-hidden z-10"
        >
           {/* Header */}
           <div className="bg-primary p-6 text-white relative">
             <button onClick={onClose} className="absolute top-4 right-4 text-white/70 hover:text-white"><X /></button>
             <h2 className="text-xl font-serif font-bold">{item.title}</h2>
             <p className="text-sm text-primary-light opacity-90">{item.instructor}</p>
           </div>

           {/* Content */}
           <div className="p-6 min-h-[300px]">
             {renderStep1()}
           </div>

           {/* Footer Actions */}
           <div className="p-4 border-t border-gray-100 flex justify-end">
               <Button onClick={handleAddToCartAction}>
                 Add to cart
               </Button>
           </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};