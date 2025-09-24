'use client';

import Image from 'next/image';
import React, { useRef, useState } from 'react';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

interface HeroSectionProps {
  title: string;
  subtitle: string;
  description: string;
  ctaButton: {
    href: string;
    label: string;
  };
  backgroundImage?: string;
}

export default function HeroSection({ title, subtitle, description, ctaButton, backgroundImage: _backgroundImage }: HeroSectionProps) {
  // 3D tilt state for foreground illustration
  const illustrationRef = useRef<HTMLDivElement>(null);
  const [tiltRotation, setTiltRotation] = useState<{ rx: number; ry: number }>({ rx: 0, ry: 0 });

  const { ref: titleRef, isVisible: titleVisible } = useScrollAnimation<HTMLHeadingElement>({ threshold: 0.3 });
  const { ref: subtitleRef, isVisible: subtitleVisible } = useScrollAnimation<HTMLHeadingElement>({ threshold: 0.3 });
  const { ref: descriptionRef, isVisible: descriptionVisible } = useScrollAnimation<HTMLParagraphElement>({ threshold: 0.3 });

  const handleMouseMove: React.MouseEventHandler<HTMLDivElement> = (event) => {
    const element = illustrationRef.current;
    if (!element) return;
    const rect = element.getBoundingClientRect();
    const offsetX = event.clientX - rect.left;
    const offsetY = event.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateY = ((offsetX - centerX) / centerX) * 8; // left/right
    const rotateX = -((offsetY - centerY) / centerY) * 8; // up/down
    setTiltRotation({ rx: rotateX, ry: rotateY });
  };

  const handleMouseLeave = () => setTiltRotation({ rx: 0, ry: 0 });
  return (
    <section className="relative py-20 overflow-hidden flex items-center bg-[color:var(--color-primary-dark)] text-[color:var(--color-white)] min-h-[calc(100vh-80px)]">
      {/* Always use animated theme gradient background (no background image) */}
      <div className="bg-animated-hero"></div>
      <div className="absolute inset-0 hero-overlay"></div>
      
      {/* Abstract flowing shapes (vibrant accents on muted dark) */}
      <div className="pointer-events-none absolute inset-0">
        <div className="abstract-shape abstract-shape-1" />
        <div className="abstract-shape abstract-shape-2" />
        <div className="abstract-shape abstract-shape-3" />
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
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center justify-center h-full">
        <div className="text-center max-w-4xl">
          <h1 
            ref={titleRef}
            className={`hero-title hero-title-xl hero-gothic-title font-pirata mb-6 tracking-tight transition-all animate-fade-in-up animate-text-glow leading-[0.9] ${
              titleVisible 
                ? 'opacity-100 translate-y-0' 
                : 'opacity-0 translate-y-8'
            }`}
          >
            {title}
          </h1>
          
          {subtitle && (
            <h2 
              ref={subtitleRef}
              className={`text-xl md:text-2xl mb-6 md:mb-8 max-w-3xl mx-auto font-medium transition-all animate-fade-in-up ${
                subtitleVisible 
                  ? 'opacity-100 translate-y-0 [animation-delay:140ms]' 
                  : 'opacity-0 translate-y-8'
              }`}
            >
              {subtitle}
            </h2>
          )}
 
          {ctaButton && 
            <a
            href={ctaButton.href}
              className={`px-8 py-3 rounded-full font-semibold text-lg transition-all duration-500 hero-cta-button shadow-lg hover:shadow-xl hover:scale-105 hover:-translate-y-1 group focus:outline-none ${
                titleVisible 
                  ? 'opacity-100 translate-y-0 delay-700' 
                  : 'opacity-0 translate-y-8'
              }`}
              style={{ boxShadow: '0 0 0 0 color-mix(in srgb, var(--color-white) 0%, transparent)' }}
            >
              <span className="group-hover:animate-pulse">{ctaButton.label}</span>
            </a>
          }
        </div>
 
        {/* Foreground illustration image */}
        <div className="mt-10 md:mt-14 lg:mt-22 flex justify-center">
          <div
            ref={illustrationRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="relative will-change-transform"
            style={{
              transform: `perspective(1200px) rotateX(${tiltRotation.rx}deg) rotateY(${tiltRotation.ry}deg)`,
              transition: 'transform 220ms ease-out',
            }}
          >
            {/* Glow ring */}
            <div className="absolute -inset-8 rounded-[36px] opacity-40 blur-3xl bg-gradient-to-tr from-[var(--color-primary)] to-[var(--color-secondary)]" />
            {/* Rotating accent ring */}
            <div
              className="absolute -inset-16 rounded-full border animate-spin"
              style={{
                borderColor: 'color-mix(in srgb, var(--color-white) 12%, transparent)',
                background:
                  'conic-gradient(from 180deg, transparent, color-mix(in srgb, var(--color-white) 12%, transparent), transparent)'
              }}
            />
            <Image
              src="/hero-image.png"
              alt="Hero illustration"
              width={720}
              height={720}
              priority
              className="relative drop-shadow-2xl select-none pointer-events-none w-[70vw] max-w-[520px] md:max-w-[640px] h-auto animate-fade-in-up"
            />
          </div>
        </div>
      </div>
      
      
    </section>
  );
}