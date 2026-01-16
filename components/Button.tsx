import React from 'react';
import { motion } from 'framer-motion';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'filled' | 'outlined' | 'text' | 'tonal' | 'elevated' | 'inverse' | 'inverse-outlined';
  icon?: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'filled', 
  className = '', 
  icon,
  ...props 
}) => {
  // MD3 Specs: Height 40px, Radius 20px (Stadium), Label Large Typography
  const baseStyles = "relative overflow-hidden rounded-full h-10 px-6 flex items-center justify-center gap-2 transition-all duration-200 label-large disabled:opacity-[0.38] disabled:cursor-not-allowed group hover-state focus-state active-state select-none";
  
  const variants = {
    // Filled: Primary container color, OnPrimary text, Shadow on hover
    filled: "bg-primary text-primary-on hover:shadow-elevation-1 focus:shadow-none active:shadow-none",
    
    // Tonal: Secondary Container, OnSecondaryContainer text
    tonal: "bg-secondary-container text-secondary-onContainer hover:shadow-elevation-1",
    
    // Outlined: Border outline, Primary text
    outlined: "border border-outline text-primary hover:bg-primary/[0.08] focus:border-primary active:bg-primary/[0.12]",
    
    // Text: Transparent, Primary text
    text: "text-primary hover:bg-primary/[0.08] px-3",
    
    // Elevated: Surface container low, primary text, shadow 1
    elevated: "bg-surface-variant text-primary shadow-elevation-1 hover:shadow-elevation-2 hover:bg-surface-variant/[0.8]",

    // Inverse: For Dark Backgrounds (White Filled)
    inverse: "bg-white text-primary hover:bg-gray-100 shadow-elevation-1",

    // Inverse Outlined: For Dark Backgrounds (White Border)
    'inverse-outlined': "border border-white text-white hover:bg-white/10"
  };

  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...props}
    >
      <span className="state-layer absolute inset-0 rounded-full"></span>
      {icon && <span className="w-[18px] h-[18px] relative z-10">{icon}</span>}
      <span className="relative z-10">{children}</span>
    </button>
  );
};
