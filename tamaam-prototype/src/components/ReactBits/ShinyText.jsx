import React from 'react';

export function ShinyText({ text, disabled = false, speed = 3, className = '' }) {
  const animationDuration = `${speed}s`;

  return (
    <div
      className={`text-[#b5b5b5a4] bg-clip-text inline-block ${disabled ? '' : 'animate-shine'} ${className}`}
      style={{
        backgroundImage: 'linear-gradient(120deg, rgba(212, 175, 55, 0.4) 40%, rgba(255, 255, 255, 0.8) 50%, rgba(212, 175, 55, 0.4) 60%)',
        backgroundSize: '200% 100%',
        WebkitBackgroundClip: 'text',
        animationDuration: animationDuration,
      }}
    >
      {text}
    </div>
  );
}
