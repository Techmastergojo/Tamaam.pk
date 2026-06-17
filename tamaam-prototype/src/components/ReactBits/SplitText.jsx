import { motion } from 'framer-motion';
import React from 'react';

export function SplitText({ text, className = '', delay = 0, textAlign = 'center', animationConfig }) {
  const words = text.split(' ');

  const defaultContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: delay },
    },
  };

  const defaultChild = {
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring',
        damping: 12,
        stiffness: 100,
      },
    },
    hidden: {
      opacity: 0,
      y: 25,
    },
  };

  const container = animationConfig?.container || defaultContainer;
  const child = animationConfig?.child || defaultChild;

  return (
    <motion.div
      className={`flex flex-wrap ${textAlign === 'center' ? 'justify-center' : ''} ${className}`}
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
    >
      {words.map((word, index) => (
        <motion.span variants={child} key={index} className="mr-[0.25em]">
          {word}
        </motion.span>
      ))}
    </motion.div>
  );
}
