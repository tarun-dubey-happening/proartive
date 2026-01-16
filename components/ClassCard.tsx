import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Calendar, User, Check, Plus } from 'lucide-react';
import { ClassItem } from '../types';
import { Button } from './Button';

interface ClassCardProps {
  item: ClassItem;
  onSelectPlan: (item: ClassItem) => void;
}

export const ClassCard: React.FC<ClassCardProps> = ({ item, onSelectPlan }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group relative bg-surface rounded-md3-lg overflow-hidden border border-outline/10 hover:border-outline/30 hover:shadow-elevation-2 transition-all duration-300 flex flex-col h-full hover-state"
    >
      {/* State Layer Overlay */}
      <div className="state-layer rounded-md3-lg"></div>

      {/* Image Media Area */}
      <div className="relative h-64 overflow-hidden bg-surface-variant">
        <img 
          src={item.image} 
          alt={item.title} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-60"></div>
        <div className="absolute top-4 right-4 z-10">
          <span className="bg-surface/90 backdrop-blur-md text-on-surface-variant label-small font-bold px-3 py-1.5 rounded-full shadow-elevation-1 border border-outline/10">
            {item.category}
          </span>
        </div>
      </div>

      {/* Content Area */}
      <div className="p-5 flex-grow flex flex-col relative z-10 -mt-8">
        <div className="bg-surface p-4 rounded-md3-lg shadow-sm border border-outline/5 mb-4">
           <div className="flex justify-between items-start mb-2">
             <h3 className="title-large text-on-surface leading-tight pr-2 font-serif font-bold">{item.title}</h3>
             <div className="flex items-center gap-1 text-secondary font-bold label-medium bg-secondary-container px-2 py-0.5 rounded-md3-sm">
               <span>★</span> {item.rating}
             </div>
           </div>
           <p className="body-medium text-on-surface-variant line-clamp-2 mb-0">{item.description}</p>
        </div>

        {/* Attribute List */}
        <div className="space-y-3 mb-6 body-small text-on-surface-variant px-1">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-primary-container/20 flex items-center justify-center text-primary"><Calendar className="w-4 h-4" /></div>
            <span className="font-medium">{item.schedule}</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-secondary-container/20 flex items-center justify-center text-secondary"><MapPin className="w-4 h-4" /></div>
            <span className="font-medium">{item.location}</span>
          </div>
          <div className="flex items-center gap-3">
             <div className="w-8 h-8 rounded-full bg-tertiary-container/20 flex items-center justify-center text-tertiary"><User className="w-4 h-4" /></div>
            <span className="font-medium">
              {item.ageGroup.toLowerCase().includes('age') || item.ageGroup.includes('+') ? item.ageGroup : `Ages ${item.ageGroup}`}
            </span>
          </div>
        </div>

        {/* Actions Area - Single 'Select Plan' Button */}
        <div className="mt-auto pt-4 border-t border-outline/10 px-1">
           <div className="flex items-baseline gap-1 mb-4">
             {item.pricePerClass > 0 ? (
                <>
                 <span className="headline-medium text-primary font-bold font-serif">${item.pricePerClass}</span>
                 <span className="body-medium text-on-surface-variant">/class</span>
                </>
             ) : (
                <span className="headline-medium text-secondary font-bold font-serif">Free</span>
             )}
           </div>

           <Button variant="filled" onClick={() => onSelectPlan(item)} className="w-full">
             Select Plan
           </Button>
        </div>
      </div>
    </motion.div>
  );
};
