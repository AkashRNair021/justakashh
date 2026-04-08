interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export function Logo({ className = '', size = 'md' }: LogoProps) {
  const sizes = {
    sm: 'h-32',
    md: 'h-40',
    lg: 'h-64'
  };

  return (
    <div className={`${className} flex items-center gap-2`}>
      {/* Logo SVG or Image - Replace with your actual logo */}
      <div className={`${sizes[size]} aspect-square rounded-lg overflow-hidden`}>
  <img 
    src="/logo.png"   // place your image inside public folder
    alt="Logo"
    className="w-full h-full object-cover"
  />
</div>
      
    </div>
  );
}
