import { useEffect, useRef, useState } from "react";
import { Compass, Ruler, Home, Lightbulb, Layers, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";

const services = [
  {
    icon: Compass,
    title: "Architectural Design",
    description:
      "Comprehensive design services from concept to construction documents. We create spaces that inspire, function flawlessly, and stand the test of time.",
    features: ["Concept Development", "Schematic Design", "Design Development", "Construction Documents"],
  },
  {
    icon: Ruler,
    title: "Interior Architecture",
    description:
      "Seamless integration of interior and exterior spaces. We design interiors that complement the architectural vision while reflecting your personal style.",
    features: ["Space Planning", "Material Selection", "Custom Millwork", "Lighting Design"],
  },
  {
    icon: Home,
    title: "Residential Design",
    description:
      "Bespoke homes designed around your lifestyle. From urban penthouses to countryside estates, we create residences that become treasured family legacies.",
    features: ["New Construction", "Renovations", "Additions", "Historic Preservation"],
  },
  {
    icon: Lightbulb,
    title: "Design Consulting",
    description:
      "Expert guidance for projects at any stage. Whether you need a fresh perspective or specialized expertise, our consultants bring clarity to complexity.",
    features: ["Project Review", "Feasibility Studies", "Design Direction", "Value Engineering"],
  },
];

const ServicesSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [activeService, setActiveService] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="services"
      ref={sectionRef}
      className="section-padding bg-background relative overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `linear-gradient(hsl(var(--primary)) 1px, transparent 1px),
                             linear-gradient(90deg, hsl(var(--primary)) 1px, transparent 1px)`,
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <div className="container mx-auto px-4 md:px-8 relative">
        {/* Section Header */}
        <div className="text-center mb-16 md:mb-24">
          <div
            className={cn(
              "flex items-center justify-center gap-4 mb-6",
              isVisible && "animate-fade-in"
            )}
            style={{ opacity: isVisible ? 1 : 0 }}
          >
            <div className="h-px w-12 bg-primary" />
            <span className="text-primary text-sm tracking-[0.3em] uppercase font-body">
              What We Do
            </span>
            <div className="h-px w-12 bg-primary" />
          </div>

          <h2
            className={cn(
              "font-display text-3xl md:text-5xl lg:text-6xl text-foreground mb-6",
              isVisible && "animate-fade-in"
            )}
            style={{ animationDelay: "200ms", opacity: isVisible ? 1 : 0 }}
          >
            Our <span className="text-gradient-gold italic">Services</span>
          </h2>

          <p
            className={cn(
              "text-muted-foreground font-body max-w-2xl mx-auto",
              isVisible && "animate-fade-in"
            )}
            style={{ animationDelay: "300ms", opacity: isVisible ? 1 : 0 }}
          >
            From the first sketch to the final walkthrough, we provide comprehensive 
            architectural services tailored to bring your vision to life.
          </p>
        </div>

        {/* Services Grid - Mobile */}
        <div className="md:hidden space-y-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className={cn(
                  "bg-card border border-border p-6 transition-all duration-500",
                  isVisible && "animate-fade-in"
                )}
                style={{ animationDelay: `${400 + index * 100}ms`, opacity: isVisible ? 1 : 0 }}
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-primary/10 flex items-center justify-center">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-display text-xl text-foreground">{service.title}</h3>
                </div>
                <p className="text-muted-foreground font-body text-sm mb-4">
                  {service.description}
                </p>
                <ul className="space-y-2">
                  {service.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-muted-foreground font-body">
                      <CheckCircle2 className="w-4 h-4 text-primary" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        {/* Services Tabs - Desktop */}
        <div className="hidden md:grid md:grid-cols-12 gap-8 lg:gap-12">
          {/* Tabs Navigation */}
          <div className="col-span-4 space-y-2">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <button
                  key={index}
                  onClick={() => setActiveService(index)}
                  className={cn(
                    "w-full text-left p-6 border transition-all duration-500 group",
                    activeService === index
                      ? "bg-card border-primary/50"
                      : "bg-transparent border-border/50 hover:border-border",
                    isVisible && "animate-fade-in-left"
                  )}
                  style={{ animationDelay: `${400 + index * 100}ms`, opacity: isVisible ? 1 : 0 }}
                >
                  <div className="flex items-center gap-4">
                    <div
                      className={cn(
                        "w-12 h-12 flex items-center justify-center transition-colors duration-500",
                        activeService === index ? "bg-primary" : "bg-primary/10"
                      )}
                    >
                      <Icon
                        className={cn(
                          "w-6 h-6 transition-colors duration-500",
                          activeService === index ? "text-primary-foreground" : "text-primary"
                        )}
                      />
                    </div>
                    <div>
                      <h3 className="font-display text-lg text-foreground">{service.title}</h3>
                      <p className="text-xs text-muted-foreground font-body">
                        {service.features.length} specializations
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Tab Content */}
          <div
            className={cn(
              "col-span-8 bg-card border border-border p-8 lg:p-12",
              isVisible && "animate-fade-in-right"
            )}
            style={{ animationDelay: "600ms", opacity: isVisible ? 1 : 0 }}
          >
            <div className="flex items-center gap-4 mb-6">
              <Layers className="w-8 h-8 text-primary" />
              <h3 className="font-display text-2xl lg:text-3xl text-foreground">
                {services[activeService].title}
              </h3>
            </div>

            <p className="text-muted-foreground font-body text-lg leading-relaxed mb-8">
              {services[activeService].description}
            </p>

            <div className="grid grid-cols-2 gap-4">
              {services[activeService].features.map((feature, i) => (
                <div
                  key={i}
                  className="flex items-center gap-3 p-4 bg-background/50 border border-border/50"
                >
                  <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                  <span className="text-foreground font-body">{feature}</span>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div className="mt-10 pt-8 border-t border-border">
              <button className="btn-luxury">
                <span>Discuss Your Project</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
