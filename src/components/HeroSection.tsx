import { useEffect, useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import project1 from "@/assets/project-1.jpg";

interface HeroSectionProps {
  isVisible: boolean;
}

const HeroSection = ({ isVisible }: HeroSectionProps) => {
  const [animationComplete, setAnimationComplete] = useState(false);

  useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(() => setAnimationComplete(true), 1200);
      return () => clearTimeout(timer);
    } else {
      setAnimationComplete(false);
    }
  }, [isVisible]);

  const scrollToAbout = () => {
    document.querySelector("#about")?.scrollIntoView({ behavior: "smooth" });
  };

  if (!isVisible) return null;

  return (
    <section
      className={cn(
        "relative min-h-screen flex items-end pb-20 md:pb-32 overflow-hidden",
        isVisible && "animate-hero-reveal"
      )}
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={project1}
          alt="Luxury modern architecture"
          className="w-full h-full object-cover"
        />
        <div className="hero-overlay absolute inset-0" />
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-1/4 right-8 md:right-16 h-32 md:h-48 w-px bg-gradient-to-b from-transparent via-primary/50 to-transparent" />
      <div className="absolute bottom-1/3 left-8 md:left-16 h-24 md:h-32 w-px bg-gradient-to-b from-transparent via-primary/30 to-transparent" />

      {/* Content */}
      <div className="relative container mx-auto px-4 md:px-8">
        <div className="max-w-4xl">
          {/* Tagline */}
          <div
            className={cn(
              "overflow-hidden mb-6",
              animationComplete && "animate-fade-in"
            )}
            style={{ animationDelay: "200ms", opacity: 0 }}
          >
            <span className="text-primary text-sm md:text-base tracking-[0.4em] uppercase font-body">
              Architectural Excellence
            </span>
          </div>

          {/* Main Headline */}
          <h1 className="font-display text-4xl md:text-6xl lg:text-7xl xl:text-8xl text-foreground leading-[1.1] mb-8">
            <span
              className={cn(
                "block overflow-hidden",
                animationComplete && "animate-fade-in"
              )}
              style={{ animationDelay: "400ms", opacity: 0 }}
            >
              Where Vision
            </span>
            <span
              className={cn(
                "block overflow-hidden",
                animationComplete && "animate-fade-in"
              )}
              style={{ animationDelay: "600ms", opacity: 0 }}
            >
              Becomes{" "}
              <span className="text-gradient-gold italic">Legacy</span>
            </span>
          </h1>

          {/* Subheadline */}
          <p
            className={cn(
              "text-muted-foreground text-base md:text-lg lg:text-xl max-w-xl mb-12 font-body leading-relaxed",
              animationComplete && "animate-fade-in"
            )}
            style={{ animationDelay: "800ms", opacity: 0 }}
          >
            We craft extraordinary spaces that transcend time—bespoke 
            architectural masterpieces designed for those who demand nothing 
            less than perfection.
          </p>

          {/* CTA Button */}
          <div
            className={cn(
              animationComplete && "animate-fade-in"
            )}
            style={{ animationDelay: "1000ms", opacity: 0 }}
          >
            <button 
              onClick={scrollToAbout}
              className="btn-luxury group"
            >
              <span className="flex items-center gap-3">
                Discover Our Work
                <ChevronDown className="w-4 h-4 transition-transform group-hover:translate-y-1" />
              </span>
            </button>
          </div>
        </div>

        {/* Stats Row */}
        <div
          className={cn(
            "absolute bottom-0 right-0 hidden lg:flex items-center gap-12",
            animationComplete && "animate-fade-in"
          )}
          style={{ animationDelay: "1200ms", opacity: 0 }}
        >
          {[
            { number: "25+", label: "Years Experience" },
            { number: "180+", label: "Projects Completed" },
            { number: "12", label: "Design Awards" },
          ].map((stat, index) => (
            <div key={index} className="text-right">
              <div className="font-display text-3xl text-primary">{stat.number}</div>
              <div className="text-xs tracking-[0.2em] text-muted-foreground uppercase font-body">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll Indicator */}
      <div
        className={cn(
          "absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2",
          animationComplete && "animate-fade-in"
        )}
        style={{ animationDelay: "1400ms", opacity: 0 }}
      >
        <span className="text-xs tracking-[0.3em] text-muted-foreground uppercase font-body">
          Scroll
        </span>
        <div className="w-px h-12 bg-gradient-to-b from-primary to-transparent animate-pulse" />
      </div>
    </section>
  );
};

export default HeroSection;
