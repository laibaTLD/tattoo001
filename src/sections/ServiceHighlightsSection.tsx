"use client";

import { useScrollAnimation, useStaggeredAnimation } from "@/hooks/useScrollAnimation";
import { ServiceHighlightsContent } from "@/types/template";

interface ServiceHighlightsSectionProps {
  data: ServiceHighlightsContent;
  theme?: {
    primaryColor: string;
    secondaryColor: string;
  };
}

export default function ServiceHighlightsSection({
  data,
  theme,
}: ServiceHighlightsSectionProps) {
  const { ref: titleRef, isVisible: titleVisible } =
    useScrollAnimation<HTMLHeadingElement>({ threshold: 0.2 });
  const { ref: descRef, isVisible: descVisible } =
    useScrollAnimation<HTMLParagraphElement>({ threshold: 0.2 });
  const { ref: servicesRef, visibleItems } = useStaggeredAnimation(
    data.services.length,
    120
  );

  // Helper function to format the display value
  const formatDisplayValue = (description: string) => {
    if (description.includes("+")) {
      return { value: description.replace("+", ""), suffix: "+" };
    }
    if (description.includes("%")) {
      return { value: description.replace("%", ""), suffix: "%" };
    }
    if (description.includes("/")) {
      return { value: description, suffix: "" };
    }
    return { value: description, suffix: "" };
  };

  return (
    <section
      id="service-highlights"
      className="py-16 sm:py-20 md:py-24 lg:py-32 relative overflow-hidden"
      style={{ background: 'var(--color-primary-dark)' }}
    >
      {/* Animated theme gradient layer similar to Hero */}
      <div className="bg-animated-hero"></div>
      <div className="absolute inset-0 hero-overlay"></div>

      {/* Animated Background Elements aligned with Hero theme */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Soft gradient orbs */}
        <div className="absolute -top-40 -right-40 w-80 h-80 rounded-full opacity-30 blur-2xl"
          style={{
            background: 'radial-gradient(circle, color-mix(in srgb, var(--color-secondary) 60%, transparent), transparent)'
          }}
        />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 rounded-full opacity-25 blur-2xl"
          style={{
            background: 'radial-gradient(circle, color-mix(in srgb, var(--color-primary) 60%, transparent), transparent)',
            animationDelay: '1.2s'
          }}
        />
        {/* Radial vignette and subtle grid */}
        <div
          className="absolute inset-0"
          style={{
            background: 'radial-gradient(70% 70% at 50% 30%, color-mix(in srgb, var(--color-white) 10%, transparent) 0%, transparent 60%)'
          }}
        />
        <div
          className="absolute inset-0 opacity-[0.06] [background-size:36px_36px] [mask-image:radial-gradient(circle_at_center,black_60%,transparent_100%)]"
          style={{
            backgroundImage: 'linear-gradient(to right, color-mix(in srgb, var(--color-white) 18%, transparent) 1px, transparent 1px), linear-gradient(to bottom, color-mix(in srgb, var(--color-white) 18%, transparent) 1px, transparent 1px)'
          }}
        />
        {/* Floating particles */}
        {Array.from({ length: 12 }).map((_, i) => (
          <span
            key={i}
            className="absolute w-1.5 h-1.5 rounded-full animate-ping"
          style={{
              top: `${(i * 53) % 100}%`,
              left: `${(i * 41) % 100}%`,
              background: 'color-mix(in srgb, var(--color-white) 28%, transparent)',
              animationDuration: `${2 + (i % 4)}s`,
              animationDelay: `${(i % 6) * 0.25}s`,
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Enhanced Header */}
        <div className="relative text-center mb-16 lg:mb-20">
          {/* Rotating conic ring accent */}
          <div
            className="absolute left-1/2 -translate-x-1/2 -top-3 w-24 h-24 rounded-full animate-spin-slow"
            style={{
              background: 'conic-gradient(from 0deg, transparent, color-mix(in srgb, var(--color-white) 18%, transparent), transparent)',
              maskImage: 'radial-gradient(circle at center, transparent 55%, black 56%)',
            }}
          />
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full mb-6 relative"
            style={{
              background: 'linear-gradient(135deg, var(--color-primary), var(--color-secondary))'
            }}
          >
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ color: 'var(--color-white)' }}>
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
          </div>
          
          <h2
            ref={titleRef}
            className={`hero-title hero-title-xl mb-6 transition-all duration-1000 bg-gradient-to-r bg-clip-text text-transparent font-pirata hero-gothic-title ${
              titleVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-8"
            }`}
            style={{
              backgroundImage: 'linear-gradient(135deg, var(--color-primary), var(--color-secondary))'
            }}
          >
            {data.title}
          </h2>
          
          <div className="w-24 h-1 mx-auto mb-6 rounded-full"
            style={{
              background: 'linear-gradient(90deg, var(--color-primary), var(--color-secondary))'
            }}
          />
          
          <p
            ref={descRef}
            className={`text-base sm:text-lg md:text-xl max-w-4xl mx-auto leading-relaxed transition-all duration-300 ${
              descVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-8"
            }`}
            style={{ color: 'color-mix(in srgb, var(--color-white) 82%, transparent)' }}
          >
            {data.description}
          </p>
        </div>

        {/* Enhanced Service Highlights Grid with New Card Style */}
        <div
          ref={servicesRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10"
        >
          {data.services && data.services.length > 0 ? data.services.map((service, index) => {
            const { value, suffix } = formatDisplayValue(service.description);
            
            return (
              <div
                key={`service-${index}`}
                className={`group relative rounded-full p-5 transition-all duration-500 transform-gpu hover:-translate-y-1 hover:scale-[1.03] overflow-hidden flex flex-col justify-center items-center text-center mx-auto w-48 h-48 sm:w-56 sm:h-56 lg:w-64 lg:h-64 ${
                  visibleItems.includes(index)
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-12"
                }`}
                  style={{
                  background: 'linear-gradient(145deg, color-mix(in srgb, var(--color-white) 8%, transparent), color-mix(in srgb, var(--color-white) 2%, transparent))',
                  backdropFilter: 'blur(20px)',
                  border: '1px solid color-mix(in srgb, var(--color-white) 15%, transparent)',
                  boxShadow: '0 8px 32px color-mix(in srgb, var(--color-black) 25%, transparent), inset 0 1px 0 color-mix(in srgb, var(--color-white) 20%, transparent)'
                }}
              >
                {/* Hero-style animated gradient background inside card */}
                <div className="absolute inset-0 bg-animated-hero" />
                <div className="absolute inset-0 hero-overlay" />
                {/* Top accent line */}
                <div 
                  className="absolute top-0 left-0 right-0 h-0.5 opacity-60 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ background: 'linear-gradient(90deg, var(--color-primary), var(--color-secondary))' }}
                />

                 {/* Corner gradient accents matching Hero */}
                 <div
                   className="pointer-events-none absolute top-0 right-0 w-24 h-24 rounded-bl-[9999px] mix-blend-screen transition-all duration-300"
                   style={{
                     background: 'linear-gradient(135deg, var(--color-primary), var(--color-secondary))',
                     opacity: 0.65,
                     filter: 'blur(12px)',
                     zIndex: 2,
                   }}
                 />
                 <div
                   className="pointer-events-none absolute bottom-0 left-0 w-20 h-20 rounded-tr-[9999px] mix-blend-screen transition-all duration-300"
                   style={{
                     background: 'linear-gradient(135deg, var(--color-secondary), var(--color-primary))',
                     opacity: 0.5,
                     filter: 'blur(10px)',
                     zIndex: 2,
                   }}
                 />

                {/* Floating icon background */}
                <div className="absolute top-4 right-4 w-8 h-8 rounded-lg opacity-20 group-hover:opacity-40 transition-opacity duration-300"
                  style={{ background: 'linear-gradient(135deg, var(--color-primary), var(--color-secondary))' }}
                />

                {/* Content */}
                <div className="relative z-10">
                   {/* Number Display - Minimalist Style */}
                   <div className="mb-3">
                     <div className="flex items-baseline justify-center space-x-1">
                      <span 
                         className="text-3xl sm:text-4xl font-black tracking-tight group-hover:scale-105 transition-transform duration-300"
                        style={{ color: 'var(--color-white)' }}
                      >
                          {value}
                        </span>
                        {suffix && (
                        <span 
                           className="text-xl sm:text-2xl font-bold opacity-80"
                          style={{ color: 'color-mix(in srgb, var(--color-secondary) 80%, var(--color-white))' }}
                        >
                            {suffix}
                          </span>
                        )}
                      </div>
                      
                    {/* Animated underline */}
                     <div 
                       className="w-0 group-hover:w-10 h-0.5 mt-2 rounded-full transition-all duration-500 mx-auto"
                      style={{ background: 'linear-gradient(90deg, var(--color-primary), var(--color-secondary))' }}
                    />
                  </div>

                   {/* Service Name */}
                   <h3 className="text-base sm:text-lg font-semibold leading-tight group-hover:translate-x-0 transition-transform duration-300 text-center"
                    style={{ color: 'color-mix(in srgb, var(--color-white) 90%, transparent)' }}
                  >
                    {service.name}
                  </h3>
                  
                  {/* Subtle arrow indicator */}
                  <div className="mt-4 opacity-0 group-hover:opacity-60 transition-all duration-300 transform translate-x-0 group-hover:translate-x-1">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" 
                      style={{ color: 'color-mix(in srgb, var(--color-secondary) 70%, var(--color-white))' }}>
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </div>
                </div>

                 {/* Hover glow effect (under corner accents) */}
                 <div className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-18 transition-opacity duration-300 pointer-events-none"
                    style={{
                     background: 'linear-gradient(135deg, var(--color-primary), var(--color-secondary))',
                     filter: 'blur(20px)',
                     transform: 'scale(1.08)',
                     zIndex: 1,
                    }}
                  />
              </div>
            );
          }) : (
            <div className="col-span-full text-center" style={{ color: 'color-mix(in srgb, var(--color-white) 60%, transparent)' }}>
              No service highlights available
            </div>
          )}
        </div>

        {/* Bottom accent */}
        <div className="text-center mt-16">
          <div className="inline-flex items-center space-x-2"
            style={{ color: 'color-mix(in srgb, var(--color-white) 65%, transparent)' }}
          >
            <div className="w-8 h-px" style={{ background: 'linear-gradient(to right, transparent, color-mix(in srgb, var(--color-white) 35%, transparent), transparent)' }} />
            <span className="text-sm font-medium">Excellence in Numbers</span>
            <div className="w-8 h-px" style={{ background: 'linear-gradient(to right, transparent, color-mix(in srgb, var(--color-white) 35%, transparent), transparent)' }} />
          </div>
        </div>
      </div>
    </section>
  );
}
