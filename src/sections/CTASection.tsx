import React from 'react';
import NextImage from 'next/image';
import { CTAContent, ThemeData, Image } from '@/types/template';

interface CTASectionProps {
  data: CTAContent;
  theme?: ThemeData;
  images?: Image[];
}

const CTASection: React.FC<CTASectionProps> = ({ data, theme, images }) => {
  // Find the CTA background image or use fallback
  const ctaImage = images?.find(img => img.slotName === 'cta-image-1')?.imageUrl || 'https://images.pexels.com/photos/325185/pexels-photo-325185.jpeg';

  return (
    <section className="relative overflow-hidden min-h-[560px] flex items-center" style={{ background: 'var(--color-primary-dark)' }}>
      {/* Background Image (optional) */}
      <NextImage
        src={ctaImage}
        alt="CTA background"
        fill
        className="object-cover opacity-40"
        quality={85}
        sizes="100vw"
      />

      {/* Hero-style animated gradient and overlay to unify theme */}
      <div className="bg-animated-hero"></div>
      <div className="absolute inset-0 hero-overlay"></div>

      {/* Soft vignette */}
      <div className="absolute inset-0" style={{ background: 'radial-gradient(70% 70% at 50% 30%, color-mix(in srgb, var(--color-black) 15%, transparent), transparent)' }} />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Sub heading */}
          {data.subHeading && (
            <p className="uppercase tracking-widest text-xs sm:text-sm mb-3" style={{ color: 'color-mix(in srgb, var(--color-white) 85%, transparent)' }}>
              {data.subHeading}
            </p>
          )}

          {/* Main heading - match hero */}
          <h2 className="hero-title hero-title-xl hero-gothic-title font-pirata mb-6 leading-tight" style={{ color: 'var(--color-white)' }}>
            {data.heading}
          </h2>

          {/* Description */}
          {data.description && (
            <p className="text-base sm:text-lg md:text-xl mb-10 max-w-3xl mx-auto" style={{ color: 'color-mix(in srgb, var(--color-white) 82%, transparent)' }}>
              {data.description}
            </p>
          )}

          {/* CTA Button */}
          {data.ctaButton && (
            <a
              href={data.ctaButton.href}
              className="inline-flex items-center px-8 py-4 text-lg font-semibold rounded-full transition-all duration-300 group focus:outline-none"
              style={{
                background: 'linear-gradient(135deg, var(--color-primary), var(--color-secondary))',
                color: 'var(--color-white)',
                boxShadow: '0 12px 32px color-mix(in srgb, var(--color-black) 45%, transparent)'
              }}
            >
              {data.ctaButton.label}
              <svg className="ml-3 w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          )}
        </div>
      </div>
    </section>
  );
};

export default CTASection;
