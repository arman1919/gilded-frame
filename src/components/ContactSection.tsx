import { useEffect, useRef, useState } from "react";
import { MapPin, Phone, Mail, ArrowRight, Send } from "lucide-react";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";

const ContactSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    projectType: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500));

    toast({
      title: "Message Sent",
      description: "Thank you for reaching out. We'll be in touch within 24 hours.",
    });

    setFormData({
      name: "",
      email: "",
      phone: "",
      projectType: "",
      message: "",
    });
    setIsSubmitting(false);
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: "Visit Our Studio",
      lines: ["8901 Wilshire Boulevard", "Beverly Hills, CA 90211"],
    },
    {
      icon: Phone,
      title: "Call Us",
      lines: ["+1 (310) 555-0147", "Mon-Fri, 9am-6pm PST"],
    },
    {
      icon: Mail,
      title: "Email Us",
      lines: ["hello@vaultform.com", "projects@vaultform.com"],
    },
  ];

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="section-padding bg-charcoal relative overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />

      <div className="container mx-auto px-4 md:px-8">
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
              Get In Touch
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
            Let's Build Your <span className="text-gradient-gold italic">Vision</span>
          </h2>

          <p
            className={cn(
              "text-muted-foreground font-body max-w-2xl mx-auto",
              isVisible && "animate-fade-in"
            )}
            style={{ animationDelay: "300ms", opacity: isVisible ? 1 : 0 }}
          >
            Ready to transform your space? We'd love to hear about your project. 
            Schedule a consultation and let's explore the possibilities together.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">
          {/* Contact Info */}
          <div
            className={cn(
              "lg:col-span-2 space-y-8",
              isVisible && "animate-fade-in-left"
            )}
            style={{ animationDelay: "400ms", opacity: isVisible ? 1 : 0 }}
          >
            {contactInfo.map((info, index) => {
              const Icon = info.icon;
              return (
                <div
                  key={index}
                  className="group flex gap-5 p-6 bg-background/30 border border-border/50 hover:border-primary/50 transition-all duration-500"
                >
                  <div className="w-14 h-14 bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary transition-colors duration-500">
                    <Icon className="w-6 h-6 text-primary group-hover:text-primary-foreground transition-colors duration-500" />
                  </div>
                  <div>
                    <h4 className="font-display text-lg text-foreground mb-2">{info.title}</h4>
                    {info.lines.map((line, i) => (
                      <p key={i} className="text-muted-foreground font-body text-sm">
                        {line}
                      </p>
                    ))}
                  </div>
                </div>
              );
            })}

            {/* Social proof */}
            <div className="pt-8 border-t border-border/50">
              <p className="text-sm text-muted-foreground font-body mb-4">
                Trusted by discerning clients worldwide
              </p>
              <div className="flex gap-6 text-muted-foreground/50">
                {["Forbes", "AD", "Dezeen", "Wallpaper*"].map((name) => (
                  <span key={name} className="text-xs font-body tracking-[0.15em] uppercase">
                    {name}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <form
            onSubmit={handleSubmit}
            className={cn(
              "lg:col-span-3 bg-background/50 border border-border p-8 lg:p-12",
              isVisible && "animate-fade-in-right"
            )}
            style={{ animationDelay: "500ms", opacity: isVisible ? 1 : 0 }}
          >
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-xs tracking-[0.2em] uppercase text-muted-foreground font-body mb-3">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-transparent border-b border-border py-3 text-foreground font-body placeholder:text-muted-foreground/50 focus:border-primary focus:outline-none transition-colors"
                  placeholder="John Smith"
                />
              </div>
              <div>
                <label className="block text-xs tracking-[0.2em] uppercase text-muted-foreground font-body mb-3">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-transparent border-b border-border py-3 text-foreground font-body placeholder:text-muted-foreground/50 focus:border-primary focus:outline-none transition-colors"
                  placeholder="john@example.com"
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-xs tracking-[0.2em] uppercase text-muted-foreground font-body mb-3">
                  Phone Number
                </label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full bg-transparent border-b border-border py-3 text-foreground font-body placeholder:text-muted-foreground/50 focus:border-primary focus:outline-none transition-colors"
                  placeholder="+1 (555) 000-0000"
                />
              </div>
              <div>
                <label className="block text-xs tracking-[0.2em] uppercase text-muted-foreground font-body mb-3">
                  Project Type
                </label>
                <select
                  value={formData.projectType}
                  onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                  className="w-full bg-transparent border-b border-border py-3 text-foreground font-body focus:border-primary focus:outline-none transition-colors appearance-none cursor-pointer"
                >
                  <option value="" className="bg-background">Select type...</option>
                  <option value="new-construction" className="bg-background">New Construction</option>
                  <option value="renovation" className="bg-background">Renovation</option>
                  <option value="interior" className="bg-background">Interior Design</option>
                  <option value="consulting" className="bg-background">Consulting</option>
                </select>
              </div>
            </div>

            <div className="mb-8">
              <label className="block text-xs tracking-[0.2em] uppercase text-muted-foreground font-body mb-3">
                Project Details *
              </label>
              <textarea
                required
                rows={4}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full bg-transparent border-b border-border py-3 text-foreground font-body placeholder:text-muted-foreground/50 focus:border-primary focus:outline-none transition-colors resize-none"
                placeholder="Tell us about your vision, timeline, and any specific requirements..."
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="btn-luxury w-full md:w-auto disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <span className="flex items-center justify-center gap-3">
                {isSubmitting ? (
                  <>
                    Sending...
                    <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                  </>
                ) : (
                  <>
                    Send Message
                    <Send className="w-4 h-4" />
                  </>
                )}
              </span>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
