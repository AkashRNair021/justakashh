import { ReactNode } from 'react';

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}

export function GlassCard({ children, className = '', hover = false }: GlassCardProps) {
  return (
    <div
      className={`
        relative overflow-hidden rounded-2xl
        bg-white/5 backdrop-blur-xl
        border border-white/10
        ${hover ? 'transition-all duration-500 hover:bg-white/10 hover:border-orange-500/50 hover:shadow-[0_0_30px_rgba(255,106,0,0.3)]' : ''}
        ${className}
      `}
      style={{
        boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
      }}
    >
      {children}
    </div>
  );
}
