"use client";

import Image from "next/image";
import React, { useRef, useState } from "react";
import {
  useScrollAnimation,
  useStaggeredAnimation,
} from "@/hooks/useScrollAnimation";

interface AboutSectionProps {
  title: string;
  description: string;
  features: string[];
  ctaButton: {
    href: string;
    label: string;
  };
  image?: string;
  theme?: {
    primaryColor: string;
    secondaryColor: string;
  };
}

export default function AboutSection({
  title,
  description,
  features,
  ctaButton,
  image,
  theme,
}: AboutSectionProps) {
  const { ref: titleRef, isVisible: titleVisible } =
    useScrollAnimation<HTMLHeadingElement>({ threshold: 0.2 });
  const { ref: descRef, isVisible: descVisible } =
    useScrollAnimation<HTMLParagraphElement>({ threshold: 0.2 });
  const { ref: featuresRef, visibleItems } = useStaggeredAnimation(
    features.length,
    100
  );
  const { ref: imageRef, isVisible: imageVisible } =
    useScrollAnimation<HTMLDivElement>({ threshold: 0.2 });

  // 3D tilt for the visual block (mirrors Hero)
  const illustrationRef = useRef<HTMLDivElement>(null);
  const [tiltRotation, setTiltRotation] = useState<{ rx: number; ry: number }>({ rx: 0, ry: 0 });
  const handleMouseMove: React.MouseEventHandler<HTMLDivElement> = (event) => {
    const element = illustrationRef.current;
    if (!element) return;
    const rect = element.getBoundingClientRect();
    const offsetX = event.clientX - rect.left;
    const offsetY = event.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateY = ((offsetX - centerX) / centerX) * 8;
    const rotateX = -((offsetY - centerY) / centerY) * 8;
    setTiltRotation({ rx: rotateX, ry: rotateY });
  };
  const handleMouseLeave = () => setTiltRotation({ rx: 0, ry: 0 });
  return (
    <section
      id="about"
      className="py-12 sm:py-16 md:py-20 lg:py-24 relative overflow-hidden min-h-screen xl:h-screen"
      style={{ background: 'var(--color-primary-dark)' }}
    >
      {/* Hero-style animated background */}
      <div className="bg-animated-hero"></div>
      <div className="absolute inset-0 hero-overlay"></div>

      {/* Abstract flowing shapes and effects (aligned with Hero) */}
      <div className="pointer-events-none absolute inset-0">
        <div className="abstract-shape abstract-shape-1" />
        <div className="abstract-shape abstract-shape-2" />
        <div className="abstract-shape abstract-shape-3" />
        {/* Large soft gradient orbs */}
        <div className="absolute -top-24 -left-24 w-[42rem] h-[42rem] rounded-full opacity-25 blur-3xl bg-gradient-to-tr from-[var(--color-primary)] to-[var(--color-secondary)]" />
        <div className="absolute -bottom-32 -right-28 w-[38rem] h-[38rem] rounded-full opacity-15 blur-3xl bg-gradient-to-tr from-[var(--color-secondary)] to-[var(--color-accent)]" />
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
        {Array.from({ length: 12 }).map((_, i) => (
          <span
            key={i}
            className="absolute w-1.5 h-1.5 rounded-full animate-ping"
      style={{
              top: `${(i * 41) % 100}%`,
              left: `${(i * 57) % 100}%`,
              animationDuration: `${2 + (i % 5)}s`,
              animationDelay: `${(i % 7) * 0.2}s`,
              background: 'color-mix(in srgb, var(--color-white) 28%, transparent)'
            }}
          />
        ))}
      </div>

      {/* Background decoration with floating animation (theme colors) */}
      <div
        className="absolute top-0 right-0 w-96 h-96 opacity-20 rounded-full blur-3xl animate-pulse"
        style={{
          background: 'linear-gradient(135deg, var(--color-primary), var(--color-secondary))',
          animationDuration: '4s',
        }}
      />
      <div
        className="absolute bottom-0 left-0 w-64 h-64 opacity-15 rounded-full blur-2xl animate-bounce"
        style={{
          background: 'linear-gradient(135deg, var(--color-secondary), var(--color-primary))',
          animationDuration: '6s',
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Left: Founder portrait with halo and signature */}
          <div ref={imageRef} className={`lg:col-span-5 ${imageVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'} transition-all duration-700`}>
            <div className="relative w-full max-w-xl mx-auto">
              {/* Gradient halo layers */}
              <div className="absolute -inset-6 rounded-[36px] opacity-40 blur-3xl bg-gradient-to-tr from-[var(--color-primary)] to-[var(--color-secondary)]" />
              <div
                className="absolute -inset-12 rounded-full border animate-spin-slow"
                style={{
                  borderColor: 'color-mix(in srgb, var(--color-white) 10%, transparent)',
                  background:
                    'conic-gradient(from 180deg, transparent, color-mix(in srgb, var(--color-white) 12%, transparent), transparent)'
                }}
              />

              <div
                ref={illustrationRef}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                className="relative aspect-[4/5] overflow-hidden rounded-3xl shadow-2xl will-change-transform"
                style={{
                  transform: `perspective(1200px) rotateX(${tiltRotation.rx}deg) rotateY(${tiltRotation.ry}deg)`,
                  transition: 'transform 220ms ease-out',
                }}
              >
                {image ? (
                  <Image src={image} alt="Founder" width={800} height={1000} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-secondary)]" />
                )}
                <div className="absolute inset-0" style={{ background: 'radial-gradient(60% 60% at 50% 30%, color-mix(in srgb, var(--color-black) 10%, transparent), transparent)' }} />
              </div>

              {/* Signature overlay */}
              <div className="absolute -bottom-6 right-4 px-4 py-2 rounded-full backdrop-blur-md"
                style={{
                  background: 'color-mix(in srgb, var(--color-white) 10%, transparent)',
                  border: '1px solid color-mix(in srgb, var(--color-white) 18%, transparent)'
                }}
              >
                <span className="font-pirata text-xl" style={{ color: 'var(--color-white)' }}>— Founder</span>
              </div>
            </div>
          </div>

          {/* Right: Narrative */}
          <div className="lg:col-span-7">
            <h2
              ref={titleRef}
              className={`mb-4 hero-title hero-title-xl hero-gothic-title font-pirata transition-all duration-700 ${
                titleVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
              }`}
              style={{ color: 'var(--color-white)' }}
            >
              {title}
            </h2>

            {/* Pull-quote */}
            <blockquote ref={descRef} className={`relative mb-6 pl-6 border-l-2 transition-all duration-700 ${descVisible ? 'opacity-100' : 'opacity-0'}`}
              style={{ borderColor: 'color-mix(in srgb, var(--color-white) 25%, transparent)' }}
            >
              <span className="absolute -left-3 -top-2 text-5xl" style={{ color: 'color-mix(in srgb, var(--color-white) 18%, transparent)' }}>"</span>
              <p className="text-lg sm:text-xl" style={{ color: 'color-mix(in srgb, var(--color-white) 88%, transparent)' }}>{description}</p>
            </blockquote>

            {features && features.length > 0 && (
              <ul ref={featuresRef} className="grid sm:grid-cols-2 gap-3">
                {features.map((feature, index) => (
                  <li
                    key={index}
                    className={`group flex items-center gap-3 p-3 rounded-xl transition-all duration-300 ${
                      visibleItems.includes(index) ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
                    }`}
                      style={{
                      background: 'color-mix(in srgb, var(--color-white) 6%, transparent)',
                      border: '1px solid color-mix(in srgb, var(--color-white) 12%, transparent)'
                    }}
                  >
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg"
                      style={{ background: 'linear-gradient(135deg, var(--color-primary), var(--color-secondary))' }}
                    >
                      <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor" style={{ color: 'var(--color-white)' }}>
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </span>
                    <span className="text-sm sm:text-base" style={{ color: 'color-mix(in srgb, var(--color-white) 92%, transparent)' }}>{feature}</span>
                  </li>
                ))}
              </ul>
            )}

            {/* No CTA link per theme rule */}
          </div>
        </div>
      </div>
    </section>
  );
}
