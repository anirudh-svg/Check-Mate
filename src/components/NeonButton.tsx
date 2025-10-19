import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface NeonButtonProps {
  children: ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  variant?: 'primary' | 'secondary' | 'success' | 'danger';
  className?: string;
}

export default function NeonButton({ 
  children, 
  onClick, 
  disabled = false, 
  variant = 'primary',
  className = ''
}: NeonButtonProps) {
  const variants = {
    primary: 'from-blue-500 to-purple-600 shadow-blue-500/50',
    secondary: 'from-gray-500 to-gray-600 shadow-gray-500/50',
    success: 'from-green-500 to-emerald-600 shadow-green-500/50',
    danger: 'from-red-500 to-pink-600 shadow-red-500/50',
  };

  return (
    <motion.button
      className={`
        relative px-6 py-3 rounded-xl font-semibold text-white
        bg-gradient-to-r ${variants[variant]}
        shadow-lg hover:shadow-xl
        border border-white/20
        disabled:opacity-50 disabled:cursor-not-allowed
        overflow-hidden
        ${className}
      `}
      onClick={onClick}
      disabled={disabled}
      whileHover={!disabled ? { 
        scale: 1.05,
        boxShadow: `0 0 30px ${variant === 'primary' ? '#3B82F6' : 
                              variant === 'success' ? '#10B981' : 
                              variant === 'danger' ? '#EF4444' : '#6B7280'}40`
      } : {}}
      whileTap={!disabled ? { scale: 0.95 } : {}}
      transition={{ type: "spring", stiffness: 400, damping: 17 }}
    >
      {/* Animated background */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0"
        animate={{
          x: ['-100%', '100%'],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      
      {/* Content */}
      <span className="relative z-10">{children}</span>
    </motion.button>
  );
}
