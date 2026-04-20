import { useRef, useEffect, type ReactNode } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  strength?: number;
  variant?: 'gold' | 'outline' | 'ghost';
  onClick?: () => void;
}

export function MagneticButton({
  children,
  className = '',
  strength = 0.3,
  variant = 'gold',
  onClick,
}: MagneticButtonProps) {
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const button = buttonRef.current;
    if (!button) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = button.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const deltaX = (e.clientX - centerX) * strength;
      const deltaY = (e.clientY - centerY) * strength;

      gsap.to(button, {
        x: deltaX,
        y: deltaY,
        duration: 0.3,
        ease: 'power2.out',
      });
    };

    const handleMouseLeave = () => {
      gsap.to(button, {
        x: 0,
        y: 0,
        duration: 0.5,
        ease: 'elastic.out(1, 0.3)',
      });
    };

    button.addEventListener('mousemove', handleMouseMove);
    button.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      button.removeEventListener('mousemove', handleMouseMove);
      button.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [strength]);

  const variants = {
    gold: 'bg-gold text-midnight font-semibold hover:bg-gold-light hover:shadow-gold',
    outline: 'border border-white/20 text-white hover:border-gold hover:text-gold',
    ghost: 'text-white/70 hover:text-gold',
  };

  return (
    <motion.button
      ref={buttonRef}
      className={`
        relative overflow-hidden px-8 py-4 rounded-full 
        transition-all duration-300 
        ${variants[variant]}
        ${className}
      `}
      onClick={onClick}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      data-cursor-hover
    >
      {variant === 'gold' && (
        <span className="absolute inset-0 shimmer opacity-0 hover:opacity-100 transition-opacity" />
      )}
      <span className="relative z-10 font-heading tracking-wide">{children}</span>
    </motion.button>
  );
}