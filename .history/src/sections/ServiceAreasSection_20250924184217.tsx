"use client";

import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { useState } from 'react';

interface ServiceArea {
  city: string;
  region: string;
  description: string;
}

interface ThemeData {
  primaryColor: string;
  secondaryColor: string;
}

interface ServiceAreasSectionProps {
  serviceAreas?: ServiceArea[];
  themeData?: ThemeData;
}

export default function ServiceAreasSection({
  serviceAreas,
  themeData,
}: ServiceAreasSectionProps) {
  const [activeArea, setActiveArea] = useState<number | null>(null);
  const { ref: titleRef, isVisible: titleVisible } = useScrollAnimation<HTMLHeadingElement>({ threshold: 0.3 });
  const { ref: descriptionRef, isVisible: descriptionVisible } = useScrollAnimation<HTMLParagraphElement>({ threshold: 0.3 });

  if (!serviceAreas || serviceAreas.length === 0) {
    return null;
  }

  return (
    <section className="relative py-20 sm:py-24 md:py-28 lg:py-32 overflow-hidden bg-[color:var(--color-primary-dark)] text-[color:var(--color-white)]">
      {/* Same background as hero section */}
      <div className="bg-animated-hero"></div>
      <div className="absolute inset-0 hero-overlay"></div>
      
      {/* Abstract flowing shapes matching hero */}
      <div className="pointer-events-none absolute inset-0">
        {/* Large soft gradient orbs */}
        <div className="absolute -top-32 -left-24 w-[48rem] h-[48rem] rounded-full opacity-30 blur-3xl bg-gradient-to-tr from-[var(--color-primary)] to-[var(--color-secondary)]" />
        <div className="absolute -bottom-40 -right-32 w-[42rem] h-[42rem] rounded-full opacity-20 blur-3xl bg-gradient-to-tr from-[var(--color-secondary)] to-[var(--color-accent)]" />
        
        {/* Radial vignette */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(60% 60% at 50% 40%, color-mix(in srgb, var(--color-white) 10%, transparent) 0%, transparent 60%)',
          }}
        />
        
        {/* Subtle grid */}
        <div
          className="absolute inset-0 opacity-[0.08] [background-size:36px_36px] [mask-image:radial-gradient(circle_at_center,black_60%,transparent_100%)]"
          style={{
            backgroundImage:
              'linear-gradient(to right, color-mix(in srgb, var(--color-white) 20%, transparent) 1px, transparent 1px), linear-gradient(to bottom, color-mix(in srgb, var(--color-white) 20%, transparent) 1px, transparent 1px)'
          }}
        />
        
        {/* Floating particles */}
        {Array.from({ length: 14 }).map((_, i) => (
          <span
            key={i}
            className="absolute w-1.5 h-1.5 rounded-full animate-ping"
            style={{
              top: `${(i * 37) % 100}%`,
              left: `${(i * 61) % 100}%`,
              animationDuration: `${2 + (i % 5)}s`,
              animationDelay: `${(i % 7) * 0.2}s`,
              background: 'color-mix(in srgb, var(--color-white) 30%, transparent)'
            }}
          />
        ))}
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header matching hero style */}
        <div className="text-center mb-20">
          <h2 
            ref={titleRef}
            className={`hero-title hero-title-xl hero-gothic-title font-pirata mb-6 tracking-tight transition-all animate-fade-in-up animate-text-glow leading-[0.9] ${
              titleVisible 
                ? 'opacity-100 translate-y-0' 
                : 'opacity-0 translate-y-8'
            }`}
          >
            Service Areas
          </h2>
          
          <p 
            ref={descriptionRef}
            className={`text-xl md:text-2xl max-w-3xl mx-auto font-medium transition-all animate-fade-in-up ${
              descriptionVisible 
                ? 'opacity-100 translate-y-0 [animation-delay:140ms]' 
                : 'opacity-0 translate-y-8'
            }`}
          >
            Explore our expanding network of service locations across the region
          </p>
        </div>

        {/* Interactive Service Areas List */}
        <div className="max-w-5xl mx-auto">
          <div className="space-y-4">
            {serviceAreas.map((area, index) => (
              <div
                key={index}
                className={`group relative cursor-pointer transition-all duration-500 animate-fade-in-up ${
                  activeArea === index ? 'scale-[1.02]' : 'hover:scale-[1.01]'
                }`}
                onMouseEnter={() => setActiveArea(index)}
                onMouseLeave={() => setActiveArea(null)}
                style={{
                  animationDelay: `${index * 150 + 300}ms`
                }}
              >
                {/* Background with theme colors */}
                <div 
                  className={`absolute inset-0 rounded-2xl transition-all duration-500 ${
                    activeArea === index 
                      ? 'bg-gradient-to-r from-[color:var(--color-primary)] to-[color:var(--color-secondary)] opacity-40 shadow-2xl' 
                      : 'bg-[color-mix(in_srgb,var(--color-primary-dark)_60%,transparent)] backdrop-blur-sm hover:bg-[color-mix(in_srgb,var(--color-primary-dark)_80%,transparent)]'
                  }`}
                />
                
                {/* Border with theme colors */}
                <div 
                  className={`absolute inset-0 rounded-2xl border transition-all duration-500 ${
                    activeArea === index 
                      ? 'border-[color-mix(in_srgb,var(--color-white)_30%,transparent)] shadow-[0_0_20px_color-mix(in_srgb,var(--color-primary)_40%,transparent)]' 
                      : 'border-[color-mix(in_srgb,var(--color-white)_10%,transparent)] group-hover:border-[color-mix(in_srgb,var(--color-white)_20%,transparent)]'
                  }`}
                />

                <div className="relative p-8 md:p-10">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-6 mb-4">
                        {/* Location indicator with theme colors */}
                        <div 
                          className={`w-4 h-4 rounded-full transition-all duration-500 ${
                            activeArea === index 
                              ? 'bg-gradient-to-r from-[color:var(--color-primary)] to-[color:var(--color-secondary)] shadow-lg' 
                              : 'bg-[color-mix(in_srgb,var(--color-white)_40%,transparent)] group-hover:bg-[color-mix(in_srgb,var(--color-white)_60%,transparent)]'
                          }`}
                        />
                        
                        <div>
                          <h3 className="text-2xl md:text-3xl font-bold text-[color:var(--color-white)] mb-2 font-pirata">
                            {area.city}
                          </h3>
                          <p className={`text-lg font-medium transition-colors duration-300 ${
                            activeArea === index 
                              ? 'text-[color:var(--color-white)]' 
                              : 'text-[color-mix(in_srgb,var(--color-white)_70%,transparent)]'
                          }`}>
                            {area.region}
                          </p>
                        </div>
                      </div>
                      
                      <p className={`text-[color-mix(in_srgb,var(--color-white)_80%,transparent)] leading-relaxed max-w-3xl transition-all duration-300 ${
                        activeArea === index ? 'text-[color:var(--color-white)]' : 'group-hover:text-[color:var(--color-white)]'
                      }`}>
                        {area.description}
                      </p>
                    </div>

                    {/* Expand indicator removed */}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section matching hero button style */}
        <div className="text-center mt-20">
          <div className="relative inline-block">
            {/* Same glow effect as hero */}
            <div className="absolute -inset-6 bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-secondary)] rounded-3xl blur-xl opacity-30" />
            
            <div className="relative bg-[color-mix(in_srgb,var(--color-primary-dark)_80%,transparent)] backdrop-blur-sm rounded-2xl p-8 border border-[color-mix(in_srgb,var(--color-white)_15%,transparent)]">
              <h3 className="text-2xl md:text-3xl font-bold mb-4 text-[color:var(--color-white)] font-pirata">
                Expanding Our Reach
              </h3>
              <p className="text-[color-mix(in_srgb,var(--color-white)_80%,transparent)] mb-8 max-w-md mx-auto leading-relaxed">
                Don't see your area listed? We're continuously growing our service network.
              </p>
              
              <a
                href="#contact"
                className="px-8 py-3 rounded-full font-semibold text-lg transition-all duration-500 hero-cta-button shadow-lg hover:shadow-xl hover:scale-105 hover:-translate-y-1 group focus:outline-none inline-flex items-center"
              >
                <span className="group-hover:animate-pulse">Get In Touch</span>
                <svg 
                  className="w-5 h-5 ml-3 group-hover:translate-x-1 transition-transform duration-300" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    strokeWidth={2} 
                    d="M14 5l7 7m0 0l-7 7m7-7H3" 
                  />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}