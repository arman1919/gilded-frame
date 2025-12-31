import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import project5 from "@/assets/project-5.jpg";

interface LandingPreviewProps {
  isVisible: boolean;
  onLogoClick: () => void;
}

const LandingPreview = ({ isVisible, onLogoClick }: LandingPreviewProps) => {
  const [animationReady, setAnimationReady] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setAnimationReady(true), 100);
    return () => clearTimeout(timer);
  }, []);

  if (!isVisible) return null;

  return (
    <section className="fixed inset-0 z-40 bg-background flex items-center justify-center overflow-hidden">
      {/* Background Image with overlay */}
      <div className="absolute inset-0">
        <img
          src={project5}
          alt="Modern architectural masterpiece"
          className={cn(
            "w-full h-full object-cover transition-transform duration-[3s] ease-out",
            animationReady && "scale-105"
          )}
        />
        <div className="absolute inset-0 bg-background/80" />
      </div>

      {/* Decorative lines */}
      <div className="absolute inset-8 md:inset-16 border border-primary/10 pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl">
        {/* Logo Mark */}
        <div
          className={cn(
            "mx-auto mb-12 transition-all duration-1000",
            animationReady ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          )}
        >
          <svg
            viewBox="0 0 80 80"
            fill="none"
            className="w-20 h-20 md:w-24 md:h-24 mx-auto"
          >
            <rect
              x="4"
              y="4"
              width="72"
              height="72"
              stroke="currentColor"
              strokeWidth="1"
              className="text-primary"
            />
            <path
              d="M20 24L40 56L60 24"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="square"
              className="text-primary"
            />
            <line
              x1="28"
              y1="36"
              x2="52"
              y2="36"
              stroke="currentColor"
              strokeWidth="1.5"
              className="text-primary/60"
            />
          </svg>
        </div>

        {/* Brand Name */}
        <h1
          className={cn(
            "font-display text-5xl md:text-7xl lg:text-8xl tracking-[0.2em] text-foreground mb-4 transition-all duration-1000 delay-200",
            animationReady ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          )}
        >
          VAULTFORM
        </h1>

        {/* Tagline */}
        <p
          className={cn(
            "font-body text-sm md:text-base tracking-[0.4em] uppercase text-muted-foreground mb-16 transition-all duration-1000 delay-400",
            animationReady ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          )}
        >
          Architectural Excellence
        </p>

        {/* Enter Button */}
        <button
          onClick={onLogoClick}
          className={cn(
            "group relative transition-all duration-1000 delay-600",
            animationReady ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          )}
        >
          <div className="relative px-12 py-5 border border-primary overflow-hidden">
            <div className="absolute inset-0 bg-primary transform -translate-x-full group-hover:translate-x-0 transition-transform duration-500" />
            <span className="relative z-10 font-body text-sm tracking-[0.3em] uppercase text-primary group-hover:text-primary-foreground transition-colors duration-500">
              Enter
            </span>
          </div>

          {/* Decorative corners */}
          <div className="absolute -top-2 -left-2 w-4 h-4 border-t border-l border-primary/50" />
          <div className="absolute -bottom-2 -right-2 w-4 h-4 border-b border-r border-primary/50" />
        </button>

        {/* Hint */}
        <p
          className={cn(
            "mt-12 text-xs text-muted-foreground/50 font-body tracking-wider transition-all duration-1000 delay-800",
            animationReady ? "opacity-100" : "opacity-0"
          )}
        >
          Click the logo anytime to return here
        </p>
      </div>

      {/* Corner decorations */}
      <div className="absolute top-8 left-8 w-16 h-16 border-t border-l border-primary/20" />
      <div className="absolute top-8 right-8 w-16 h-16 border-t border-r border-primary/20" />
      <div className="absolute bottom-8 left-8 w-16 h-16 border-b border-l border-primary/20" />
      <div className="absolute bottom-8 right-8 w-16 h-16 border-b border-r border-primary/20" />
    </section>
  );
};

export default LandingPreview;
