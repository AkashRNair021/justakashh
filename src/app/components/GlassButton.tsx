import { ReactNode } from 'react';

interface GlassButtonProps {
  children: ReactNode;
  variant?: 'primary' | 'secondary';
  className?: string;
  onClick?: () => void;
}

export function GlassButton({ children, variant = 'primary', className = '', onClick }: GlassButtonProps) {
  if (variant === 'primary') {
    return (
      <button
        onClick={onClick}
        className={`
          px-8 py-4 rounded-full
          bg-gradient-to-r from-orange-600 to-orange-400
          text-white
          border border-orange-500/50
          transition-all duration-300
          hover:shadow-[0_0_40px_rgba(255,106,0,0.6)]
          hover:scale-105
          ${className}
        `}
      >
        {children}
      </button>
    );
  }

  return (
    <button
      onClick={onClick}
      className={`
        px-8 py-4 rounded-full
        bg-white/5 backdrop-blur-xl
        text-white
        border border-white/20
        transition-all duration-300
        hover:bg-white/10
        hover:border-orange-500/50
        hover:shadow-[0_0_30px_rgba(255,106,0,0.3)]
        ${className}
      `}
    >
      {children}
    </button>
  );
}
