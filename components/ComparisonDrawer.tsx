import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle } from 'lucide-react';
import { ClassItem } from '../types';
import { Button } from './Button';

interface ComparisonDrawerProps {
  selectedClasses: ClassItem[];
  onRemove: (id: string) => void;
  onClear: () => void;
  isOpen: boolean;
}

export const ComparisonDrawer: React.FC<ComparisonDrawerProps> = ({ 
  selectedClasses, 
  onRemove, 
  onClear,
  isOpen 
}) => {
  const [isExpanded, setIsExpanded] = React.useState(false);

  return (
    <AnimatePresence>
      {isOpen && selectedClasses.length > 0 && (
        <motion.div
          initial={{ y: "100%" }}
          animate={{ y: 0 }}
          exit={{ y: "100%" }}
          className="fixed bottom-0 left-0 right-0 z-50 bg-white shadow-[0_-4px_20px_rgba(0,0,0,0.1)] rounded-t-3xl overflow-hidden max-w-6xl mx-auto border border-gray-100"
        >
          {/* Header Bar */}
          <div className="px-6 py-4 bg-primary-container flex justify-between items-center cursor-pointer" onClick={() => setIsExpanded(!isExpanded)}>
             <div className="flex items-center gap-3">
               <span className="bg-primary text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold">
                 {selectedClasses.length}
               </span>
               <h3 className="text-primary-onContainer font-bold text-sm md:text-base">
                 Compare Classes
                 {!isExpanded && <span className="text-xs font-normal opacity-70 ml-2">(Click to view details)</span>}
               </h3>
             </div>
             <div className="flex items-center gap-2">
                <button onClick={(e) => { e.stopPropagation(); onClear(); }} className="text-xs text-primary underline px-2">Clear All</button>
                <button onClick={(e) => { e.stopPropagation(); setIsExpanded(!isExpanded); }} className="p-1 hover:bg-black/5 rounded-full">
                  {isExpanded ? <X className="w-5 h-5 text-primary-dark"/> : <span className="text-xl">↑</span>}
                </button>
             </div>
          </div>

          {/* Expanded Content Table */}
          {isExpanded && (
            <div className="p-6 overflow-x-auto max-h-[60vh] overflow-y-auto">
              <div className="min-w-[600px] grid grid-cols-[150px_repeat(3,1fr)] gap-4">
                 {/* Row Headers */}
                 <div className="flex flex-col gap-6 pt-20 text-sm font-bold text-gray-500 text-right pr-4">
                    <div className="h-8">Price</div>
                    <div className="h-8">Schedule</div>
                    <div className="h-8">Age Group</div>
                    <div className="h-8">Location</div>
                    <div className="h-8">Materials</div>
                    <div className="h-8">Rating</div>
                 </div>

                 {/* Class Columns */}
                 {selectedClasses.map((item) => (
                    <div key={item.id} className="flex flex-col gap-6 relative">
                       <div className="h-20 flex flex-col justify-end pb-2 border-b border-gray-100">
                          <h4 className="font-serif font-bold text-lg leading-tight">{item.title}</h4>
                          <button onClick={() => onRemove(item.id)} className="absolute top-0 right-0 p-1 text-gray-400 hover:text-red-500"><X className="w-4 h-4"/></button>
                       </div>
                       
                       <div className="h-8 text-sm">${item.pricePerClass}/class</div>
                       <div className="h-8 text-sm">{item.schedule}</div>
                       <div className="h-8 text-sm">{item.ageGroup}</div>
                       <div className="h-8 text-sm">{item.location}</div>
                       <div className="h-8 text-sm flex items-center gap-2">
                         {item.materialsIncluded ? 
                           <span className="text-green-600 flex items-center gap-1"><CheckCircle className="w-3 h-3"/> Included</span> : 
                           <span className="text-gray-400">Extra Fee</span>}
                       </div>
                       <div className="h-8 text-sm font-bold text-secondary">{item.rating} ★</div>
                    </div>
                 ))}
              </div>
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
};
