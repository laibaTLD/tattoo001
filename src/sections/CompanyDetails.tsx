"use client";

import React, { useEffect, useMemo, useRef, useState } from 'react';
import Image from "next/image";
import { CompanyDetailsContent, Image as ImageType } from '@/types/template';

interface CompanyDetailsProps {
  data: CompanyDetailsContent;
  images?: ImageType[];
  theme?: {
    primaryColor: string;
    secondaryColor: string;
  };
}

const CompanyDetails: React.FC<CompanyDetailsProps> = ({ data, images }) => {
  if (!data || !data.sections || data.sections.length === 0) return null;

  const getImageBySlot = (slotName: string) => images?.find(img => img.slotName === slotName);

  // Spotlight carousel state
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const total = data.sections.length;
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const clamp = (i: number) => (i + total) % total;
  const next = () => setActiveIndex(i => clamp(i + 1));
  const prev = () => setActiveIndex(i => clamp(i - 1));
  const goTo = (i: number) => setActiveIndex(clamp(i));

  useEffect(() => {
    if (paused) {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
      return;
    }
    intervalRef.current = setInterval(next, 4000);
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [paused]);

  const positions = useMemo(() => {
    return data.sections.map((_, i) => {
      const offset = (i - activeIndex + total) % total;
      const rel = offset > total / 2 ? offset - total : offset; // -N..0..N
      const translateX = rel * 140; // px
      const translateZ = -Math.abs(rel) * 80; // depth
      const rotateY = rel * -12; // deg
      const scale = 1 - Math.min(Math.abs(rel) * 0.12, 0.48);
      const zIndex = 100 - Math.abs(rel);
      const opacity = 1 - Math.min(Math.abs(rel) * 0.18, 0.6);
      return { translateX, translateZ, rotateY, scale, zIndex, opacity, rel };
    });
  }, [activeIndex, total, data.sections]);

  return (
    <section className="relative py-16 sm:py-20 md:py-24 lg:py-28 overflow-hidden" style={{ background: 'var(--color-primary-dark)' }}>
      {/* Hero-style gradient */}
      <div className="bg-animated-hero"></div>
      <div className="absolute inset-0 hero-overlay"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Heading */}
        <div className="text-center mb-10 md:mb-14">
          <h2 className="hero-title hero-title-xl hero-gothic-title font-pirata" style={{ color: 'var(--color-white)' }}>
            {data.heading}
          </h2>
          <div className="w-24 h-1 mx-auto mt-4 rounded-full" style={{ background: 'linear-gradient(90deg, var(--color-primary), var(--color-secondary))' }} />
          <p className="mt-6 text-base sm:text-lg md:text-xl max-w-3xl mx-auto" style={{ color: 'color-mix(in srgb, var(--color-white) 80%, transparent)' }}>
            {data.description}
          </p>
        </div>

        {/* Spotlight carousel */}
        <div
          className="relative h-[420px] sm:h-[460px] lg:h-[520px] [perspective:1600px]"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="absolute inset-0">
            {data.sections.map((section, i) => {
              const p = positions[i] || ({} as any);
              const sectionImage = getImageBySlot(`companyDetails-image-${i + 1}`);
              return (
                <div
                  key={i}
                  className="absolute top-1/2 left-1/2 will-change-transform"
                  style={{
                    transform: `translate(-50%, -50%) translateX(${p.translateX || 0}px) translateZ(${p.translateZ || 0}px) rotateY(${p.rotateY || 0}deg) scale(${p.scale || 1})`,
                    transition: 'transform 600ms cubic-bezier(0.22, 1, 0.36, 1), opacity 400ms ease',
                    zIndex: p.zIndex || 0,
                    opacity: p.opacity ?? 1,
                  }}
                >
                  {p.rel === 0 && (
                    <>
                      <div className="absolute -inset-6 rounded-[28px] opacity-40 blur-3xl bg-gradient-to-tr from-[var(--color-primary)] to-[var(--color-secondary)]" />
                      <div
                        className="absolute -inset-10 rounded-full border animate-spin-slow"
                        style={{
                          borderColor: 'color-mix(in srgb, var(--color-white) 10%, transparent)',
                          background: 'conic-gradient(from 180deg, transparent, color-mix(in srgb, var(--color-white) 12%, transparent), transparent)'
                        }}
                      />
                    </>
                  )}

                  <div className="relative w-[260px] sm:w-[320px] lg:w-[380px] h-[320px] sm:h-[360px] lg:h-[420px] rounded-3xl overflow-hidden shadow-2xl">
                    <div className="absolute inset-0 bg-animated-hero" />
                    <div className="absolute inset-0 hero-overlay" />

                    {sectionImage ? (
                      <Image
                        src={sectionImage.imageUrl}
                        alt={sectionImage.altText || section.heading}
                        width={900}
                        height={1200}
                        className="absolute inset-0 w-full h-full object-cover mix-blend-luminosity opacity-70"
                        loading="lazy"
                      />
                    ) : (
                      <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-secondary)] opacity-70" />
                    )}

                    <div className="relative z-10 h-full flex flex-col justify-end p-5 sm:p-6">
                      <h3 className="font-pirata hero-gothic-title text-xl sm:text-2xl" style={{ color: 'var(--color-white)' }}>{section.heading}</h3>
                      <p className="mt-2 text-sm sm:text-base" style={{ color: 'color-mix(in srgb, var(--color-white) 85%, transparent)' }}>{section.description}</p>
                    </div>

                    <div className="pointer-events-none absolute -top-6 -right-6 w-20 h-20 rounded-full mix-blend-screen blur-xl" style={{ background: 'linear-gradient(135deg, var(--color-primary), var(--color-secondary))', opacity: 0.55 }} />
                    <div className="pointer-events-none absolute -bottom-6 -left-6 w-16 h-16 rounded-full mix-blend-screen blur-lg" style={{ background: 'linear-gradient(135deg, var(--color-secondary), var(--color-primary))', opacity: 0.45 }} />
                  </div>
                </div>
              );
            })}
          </div>

          <div className="absolute inset-x-0 bottom-2 sm:bottom-4 flex items-center justify-center gap-4">
            <button
              onClick={prev}
              className="h-9 w-9 rounded-full backdrop-blur-md hover:scale-105 transition"
              style={{ background: 'color-mix(in srgb, var(--color-white) 10%, transparent)', color: 'var(--color-white)', border: '1px solid color-mix(in srgb, var(--color-white) 16%, transparent)' }}
              aria-label="Previous"
            >
              ‹
            </button>
            <div className="flex gap-2">
              {data.sections.map((_, i) => (
                <button
                  key={i}
                  onClick={() => goTo(i)}
                  className="h-2.5 w-2.5 rounded-full transition-transform"
                  style={{ background: i === activeIndex ? 'linear-gradient(135deg, var(--color-primary), var(--color-secondary))' : 'color-mix(in srgb, var(--color-white) 25%, transparent)' }}
                  aria-label={`Go to slide ${i + 1}`}
                />
              ))}
            </div>
            <button
              onClick={next}
              className="h-9 w-9 rounded-full backdrop-blur-md hover:scale-105 transition"
              style={{ background: 'color-mix(in srgb, var(--color-white) 10%, transparent)', color: 'var(--color-white)', border: '1px solid color-mix(in srgb, var(--color-white) 16%, transparent)' }}
              aria-label="Next"
            >
              ›
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CompanyDetails;