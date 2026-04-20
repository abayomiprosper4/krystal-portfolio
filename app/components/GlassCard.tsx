import { motion } from 'framer-motion';
import { type ReactNode } from 'react';

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  hoverScale?: number;
  glowOnHover?: boolean;
}

export function GlassCard({
  children,
  className = '',
  hoverScale = 1.02,
  glowOnHover = true,
}: GlassCardProps) {
  return (
    <motion.div
      className={`
        relative bg-white/6 backdrop-blur-xl 
        border border-white/10 rounded-[22px]
        overflow-hidden
        ${className}
      `}
      style={{ boxShadow: '0 24px 70px rgba(0, 0, 0, 0.55)' }}
      whileHover={{
        scale: hoverScale,
        borderColor: 'rgba(201, 164, 92, 0.4)',
        backgroundColor: 'rgba(255, 255, 255, 0.08)',
      }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
    >
      {glowOnHover && (
        <motion.div
          className="absolute inset-0 opacity-0 pointer-events-none"
          style={{
            background: 'radial-gradient(circle at 50% 50%, rgba(201, 164, 92, 0.1) 0%, transparent 70%)',
          }}
          whileHover={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
        />
      )}
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
}