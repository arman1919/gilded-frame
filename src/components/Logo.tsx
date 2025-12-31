import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  onClick?: () => void;
  animated?: boolean;
}

const Logo = ({ className, onClick, animated = false }: LogoProps) => {
  return (
    <button 
      onClick={onClick}
      className={cn(
        "group flex items-center gap-3 cursor-pointer transition-all duration-500",
        animated && "hover:scale-105",
        className
      )}
    >
      {/* Logo Mark - Abstract V shape representing vault/architecture */}
      <div className="relative w-10 h-10 md:w-12 md:h-12">
        <svg 
          viewBox="0 0 48 48" 
          fill="none" 
          className="w-full h-full"
        >
          {/* Outer frame */}
          <rect 
            x="2" 
            y="2" 
            width="44" 
            height="44" 
            stroke="currentColor" 
            strokeWidth="1" 
            className="text-primary transition-all duration-500 group-hover:text-gold-light"
          />
          {/* Inner V architectural form */}
          <path 
            d="M12 14L24 34L36 14" 
            stroke="currentColor" 
            strokeWidth="2" 
            strokeLinecap="square"
            className="text-primary transition-all duration-500 group-hover:text-gold-light"
          />
          {/* Horizontal line */}
          <line 
            x1="16" 
            y1="22" 
            x2="32" 
            y2="22" 
            stroke="currentColor" 
            strokeWidth="1"
            className="text-primary/60 transition-all duration-500 group-hover:text-gold-light"
          />
        </svg>
      </div>
      
      {/* Logo Text */}
      <div className="flex flex-col items-start">
        <span className="font-display text-lg md:text-xl tracking-[0.3em] text-foreground font-medium">
          VAULTFORM
        </span>
        <span className="text-[10px] md:text-xs tracking-[0.4em] text-muted-foreground uppercase">
          Architecture
        </span>
      </div>
    </button>
  );
};

export default Logo;
