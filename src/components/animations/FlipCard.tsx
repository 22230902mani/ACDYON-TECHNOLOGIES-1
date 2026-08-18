import React, { useState } from 'react';
import { motion, useReducedMotion, type MotionValue } from 'framer-motion';

interface FlipCardProps {
  front: React.ReactNode;
  back: React.ReactNode;
  className?: string;
  parallaxY?: MotionValue<number>;
  flipDirection?: 'horizontal' | 'vertical';
}

export const FlipCard: React.FC<FlipCardProps> = ({
  front,
  back,
  className = '',
  parallaxY,
  flipDirection = 'horizontal'
}) => {
  const [isFlipped, setIsFlipped] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const handleMouseEnter = () => {
    if (!shouldReduceMotion) {
      setIsFlipped(true);
    }
  };

  const handleMouseLeave = () => {
    if (!shouldReduceMotion) {
      setIsFlipped(false);
    }
  };

  const handleClick = () => {
    setIsFlipped((prev) => !prev);
  };

  const rotateAxis = flipDirection === 'horizontal' ? 'rotateY' : 'rotateX';

  return (
    <motion.div
      style={{
        perspective: 1200,
        y: parallaxY
      }}
      className={`relative select-none ${className}`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={handleClick}
    >
      <motion.div
        animate={{
          [rotateAxis]: isFlipped ? 180 : 0
        }}
        transition={{
          duration: shouldReduceMotion ? 0.01 : 0.6,
          type: 'spring',
          stiffness: 260,
          damping: 24
        }}
        style={{
          transformStyle: 'preserve-3d'
        }}
        className="w-full h-full relative"
      >
        {/* FRONT FACE OF CARD */}
        <div
          style={{
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden'
          }}
          className="w-full h-full"
        >
          {front}
        </div>

        {/* BACK / REVERSE FACE OF CARD */}
        <div
          style={{
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
            transform: flipDirection === 'horizontal' ? 'rotateY(180deg)' : 'rotateX(180deg)'
          }}
          className="w-full h-full absolute inset-0"
        >
          {back}
        </div>
      </motion.div>
    </motion.div>
  );
};
