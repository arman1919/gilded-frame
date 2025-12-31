import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import teamPlanning from "@/assets/team-planning.jpg";
import materials from "@/assets/materials.jpg";

const AboutSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="section-padding bg-background relative overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary/5 to-transparent pointer-events-none" />

      <div className="container mx-auto px-4 md:px-8">
        {/* Section Header */}
        <div className="mb-16 md:mb-24">
          <div
            className={cn(
              "flex items-center gap-4 mb-6",
              isVisible && "animate-fade-in"
            )}
            style={{ opacity: isVisible ? 1 : 0 }}
          >
            <div className="h-px w-12 bg-primary" />
            <span className="text-primary text-sm tracking-[0.3em] uppercase font-body">
              Our Philosophy
            </span>
          </div>

          <h2
            className={cn(
              "font-display text-3xl md:text-5xl lg:text-6xl text-foreground max-w-3xl leading-tight",
              isVisible && "animate-fade-in"
            )}
            style={{ animationDelay: "200ms", opacity: isVisible ? 1 : 0 }}
          >
            Architecture is the{" "}
            <span className="text-gradient-gold italic">art of subtraction</span>
            —removing everything that doesn't belong.
          </h2>
        </div>

        {/* Content Grid */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left - Images */}
          <div
            className={cn(
              "relative",
              isVisible && "animate-fade-in-left"
            )}
            style={{ animationDelay: "400ms", opacity: isVisible ? 1 : 0 }}
          >
            <div className="relative">
              {/* Main image */}
              <div className="img-zoom relative z-10">
                <img
                  src={teamPlanning}
                  alt="Our team collaborating on architectural plans"
                  className="w-full aspect-[4/3] object-cover"
                />
              </div>

              {/* Secondary image - offset */}
              <div className="absolute -bottom-8 -right-8 md:-bottom-12 md:-right-12 w-1/2 z-20 img-zoom shadow-elegant">
                <img
                  src={materials}
                  alt="Material selection process"
                  className="w-full aspect-square object-cover border-4 border-background"
                />
              </div>

              {/* Decorative frame */}
              <div className="absolute -top-4 -left-4 w-24 h-24 border-t border-l border-primary/30" />
              <div className="absolute -bottom-4 -right-4 w-24 h-24 border-b border-r border-primary/30 z-30" />
            </div>
          </div>

          {/* Right - Text */}
          <div
            className={cn(
              "lg:pl-8",
              isVisible && "animate-fade-in-right"
            )}
            style={{ animationDelay: "600ms", opacity: isVisible ? 1 : 0 }}
          >
            <div className="space-y-6 text-muted-foreground font-body text-base md:text-lg leading-relaxed">
              <p>
                At VAULTFORM, we believe that exceptional architecture begins with 
                understanding how you live, work, and dream. For over two decades, 
                we've partnered with discerning clients to create spaces that are 
                both timeless and deeply personal.
              </p>
              <p>
                Our approach combines rigorous attention to detail with bold 
                creative vision. We don't follow trends—we set them. Every project 
                is a collaboration, every space a statement of who you are.
              </p>
              <p>
                From initial concept to final execution, we manage every aspect of 
                the design process with the precision and care your investment deserves.
              </p>
            </div>

            {/* Values */}
            <div className="mt-12 grid grid-cols-2 gap-8">
              {[
                { title: "Precision", desc: "Every detail considered" },
                { title: "Innovation", desc: "Pushing boundaries" },
                { title: "Integrity", desc: "Honest partnerships" },
                { title: "Legacy", desc: "Built to endure" },
              ].map((value, index) => (
                <div
                  key={index}
                  className={cn(
                    "border-l border-primary/30 pl-4",
                    isVisible && "animate-fade-in"
                  )}
                  style={{ animationDelay: `${800 + index * 100}ms`, opacity: isVisible ? 1 : 0 }}
                >
                  <h4 className="font-display text-lg text-foreground mb-1">
                    {value.title}
                  </h4>
                  <p className="text-sm text-muted-foreground font-body">
                    {value.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
