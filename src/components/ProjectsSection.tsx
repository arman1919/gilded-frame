import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import project2 from "@/assets/project-2.jpg";
import project3 from "@/assets/project-3.jpg";
import project4 from "@/assets/project-4.jpg";
import project6 from "@/assets/project-6.jpg";
import project7 from "@/assets/project-7.jpg";
import project8 from "@/assets/project-8.jpg";

const projects = [
  {
    id: 1,
    title: "The Obsidian Estate",
    category: "Residential",
    location: "Malibu, CA",
    image: project2,
    size: "large",
  },
  {
    id: 2,
    title: "Forest Haven",
    category: "Residential",
    location: "Aspen, CO",
    image: project3,
    size: "small",
  },
  {
    id: 3,
    title: "Stone & Light Villa",
    category: "Residential",
    location: "Palm Springs, CA",
    image: project4,
    size: "small",
  },
  {
    id: 4,
    title: "The Marble House",
    category: "Residential",
    location: "Dubai, UAE",
    image: project6,
    size: "large",
  },
  {
    id: 5,
    title: "Modern Heritage",
    category: "Residential",
    location: "Austin, TX",
    image: project7,
    size: "small",
  },
  {
    id: 6,
    title: "Tropical Sanctuary",
    category: "Residential",
    location: "Bali, Indonesia",
    image: project8,
    size: "small",
  },
];

const ProjectsSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [activeProject, setActiveProject] = useState<number | null>(null);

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
      id="projects"
      ref={sectionRef}
      className="section-padding bg-charcoal relative overflow-hidden"
    >
      <div className="container mx-auto px-4 md:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 md:mb-24">
          <div>
            <div
              className={cn(
                "flex items-center gap-4 mb-6",
                isVisible && "animate-fade-in"
              )}
              style={{ opacity: isVisible ? 1 : 0 }}
            >
              <div className="h-px w-12 bg-primary" />
              <span className="text-primary text-sm tracking-[0.3em] uppercase font-body">
                Portfolio
              </span>
            </div>

            <h2
              className={cn(
                "font-display text-3xl md:text-5xl lg:text-6xl text-foreground leading-tight",
                isVisible && "animate-fade-in"
              )}
              style={{ animationDelay: "200ms", opacity: isVisible ? 1 : 0 }}
            >
              Selected <span className="text-gradient-gold italic">Works</span>
            </h2>
          </div>

          <p
            className={cn(
              "text-muted-foreground font-body max-w-md mt-6 md:mt-0 text-sm md:text-base",
              isVisible && "animate-fade-in"
            )}
            style={{ animationDelay: "300ms", opacity: isVisible ? 1 : 0 }}
          >
            Each project represents a unique collaboration between our vision and 
            our clients' aspirations. Explore a selection of our most distinguished work.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-6 md:gap-8">
          {projects.map((project, index) => (
            <div
              key={project.id}
              className={cn(
                "group relative cursor-pointer",
                project.size === "large" && "md:col-span-2",
                isVisible && "animate-scale-in"
              )}
              style={{ animationDelay: `${400 + index * 100}ms`, opacity: isVisible ? 1 : 0 }}
              onMouseEnter={() => setActiveProject(project.id)}
              onMouseLeave={() => setActiveProject(null)}
            >
              <div
                className={cn(
                  "relative overflow-hidden",
                  project.size === "large" ? "aspect-[16/9]" : "aspect-[4/3]"
                )}
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className={cn(
                    "w-full h-full object-cover transition-all duration-700",
                    activeProject === project.id && "scale-110"
                  )}
                />

                {/* Overlay */}
                <div
                  className={cn(
                    "absolute inset-0 bg-background/60 transition-opacity duration-500",
                    activeProject === project.id ? "opacity-100" : "opacity-0"
                  )}
                />

                {/* Content Overlay */}
                <div className="absolute inset-0 p-6 md:p-8 flex flex-col justify-between">
                  {/* Top */}
                  <div className="flex justify-between items-start">
                    <span
                      className={cn(
                        "text-xs tracking-[0.2em] uppercase text-primary font-body px-3 py-1 bg-background/80 backdrop-blur-sm transition-all duration-500",
                        activeProject === project.id
                          ? "opacity-100 translate-y-0"
                          : "opacity-0 -translate-y-4"
                      )}
                    >
                      {project.category}
                    </span>

                    <div
                      className={cn(
                        "w-12 h-12 rounded-full border border-primary flex items-center justify-center transition-all duration-500",
                        activeProject === project.id
                          ? "opacity-100 scale-100 bg-primary"
                          : "opacity-0 scale-75"
                      )}
                    >
                      <ArrowRight
                        className={cn(
                          "w-5 h-5 transition-colors",
                          activeProject === project.id
                            ? "text-primary-foreground"
                            : "text-primary"
                        )}
                      />
                    </div>
                  </div>

                  {/* Bottom */}
                  <div>
                    <h3
                      className={cn(
                        "font-display text-2xl md:text-3xl lg:text-4xl text-foreground mb-2 transition-all duration-500",
                        activeProject === project.id
                          ? "translate-y-0"
                          : "translate-y-4"
                      )}
                    >
                      {project.title}
                    </h3>
                    <p
                      className={cn(
                        "text-sm text-muted-foreground font-body tracking-wider transition-all duration-500",
                        activeProject === project.id
                          ? "opacity-100 translate-y-0"
                          : "opacity-0 translate-y-4"
                      )}
                    >
                      {project.location}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div
          className={cn(
            "flex justify-center mt-16",
            isVisible && "animate-fade-in"
          )}
          style={{ animationDelay: "1000ms", opacity: isVisible ? 1 : 0 }}
        >
          <button className="btn-luxury">
            <span>View All Projects</span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
