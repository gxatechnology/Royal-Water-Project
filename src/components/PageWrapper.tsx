import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export default function PageWrapper({ children }: { children: React.ReactNode }) {
  const shouldReduceMotion = useReducedMotion();

  // Premium cubic-bezier easing for smooth transition feel
  const pageVariants = {
    initial: { 
      opacity: 0, 
      y: shouldReduceMotion ? 0 : 15 
    },
    animate: { 
      opacity: 1, 
      y: 0,
      transition: {
        duration: 0.5,
        ease: [0.25, 1, 0.5, 1] // easeOutQuart
      }
    },
    exit: { 
      opacity: 0, 
      y: shouldReduceMotion ? 0 : -15,
      transition: {
        duration: 0.35,
        ease: [0.25, 1, 0.5, 1]
      }
    }
  };

  return (
    <motion.div
      initial="initial"
      animate="animate"
      exit="exit"
      variants={pageVariants}
      className="w-full flex-grow flex flex-col"
    >
      {children}
    </motion.div>
  );
}
