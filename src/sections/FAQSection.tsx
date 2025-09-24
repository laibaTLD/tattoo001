"use client";

import { useState } from "react";
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

interface FAQSectionProps {
  title: string;
  description: string;
  questions: Array<{
    question: string;
    answer: string;
  }>;
}

export default function FAQSection({
  title,
  description,
  questions,
}: FAQSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleQuestion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  // Scroll animations
  const { ref: titleRef, isVisible: titleVisible } = useScrollAnimation<HTMLHeadingElement>({ threshold: 0.3 });
  const { ref: descriptionRef, isVisible: descriptionVisible } = useScrollAnimation<HTMLParagraphElement>({ threshold: 0.3 });

  return (
    <section className="relative py-20 sm:py-24 md:py-28 lg:py-32 overflow-hidden bg-[color:var(--color-primary-dark)] text-[color:var(--color-white)]">
      {/* Animated background similar to hero */}
      <div className="bg-animated-hero opacity-50"></div>
      <div className="absolute inset-0 hero-overlay"></div>
      
      {/* Abstract flowing shapes */}
      <div className="pointer-events-none absolute inset-0">
        <div className="abstract-shape abstract-shape-1 opacity-20" />
        <div className="abstract-shape abstract-shape-2 opacity-15" />
        <div className="abstract-shape abstract-shape-3 opacity-18" />
        
        {/* Soft gradient orbs */}
        <div className="absolute -top-20 -left-16 w-[32rem] h-[32rem] rounded-full opacity-15 blur-3xl bg-gradient-to-tr from-[var(--color-primary)] to-[var(--color-secondary)]" />
        <div className="absolute -bottom-24 -right-20 w-[28rem] h-[28rem] rounded-full opacity-10 blur-3xl bg-gradient-to-tr from-[var(--color-secondary)] to-[var(--color-accent)]" />
        
        {/* Subtle grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.03] [background-size:32px_32px] [mask-image:radial-gradient(circle_at_center,black_30%,transparent_100%)]"
          style={{
            backgroundImage:
              'linear-gradient(to right, color-mix(in srgb, var(--color-white) 12%, transparent) 1px, transparent 1px), linear-gradient(to bottom, color-mix(in srgb, var(--color-white) 12%, transparent) 1px, transparent 1px)'
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 sm:mb-20 md:mb-24">
          <h2 
            ref={titleRef}
            className={`hero-title hero-title-xl font-pirata mb-6 tracking-tight transition-all animate-fade-in-up leading-[0.9] ${
              titleVisible 
                ? 'opacity-100 translate-y-0' 
                : 'opacity-0 translate-y-8'
            }`}
            style={{ fontSize: 'clamp(2.5rem, 6vw, 4.5rem)' }}
          >
            {title}
          </h2>
          
          <p 
            ref={descriptionRef}
            className={`text-lg md:text-xl max-w-3xl mx-auto font-medium transition-all animate-fade-in-up hero-subtitle ${
              descriptionVisible 
                ? 'opacity-100 translate-y-0 [animation-delay:200ms]' 
                : 'opacity-0 translate-y-8'
            }`}
          >
            {description}
          </p>
        </div>

        {/* FAQ Grid - Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-6xl mx-auto">
          {questions.map((faq, index) => (
            <div
              key={index}
              className="group relative"
            >
              {/* Glow effect for active cards */}
              {openIndex === index && (
                <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-[var(--hero-accent-emerald)] to-[var(--hero-accent-purple)] opacity-40 blur-sm animate-pulse" />
              )}
              
              {/* Card with darker background than section */}
              <div className={`relative bg-gradient-to-br from-[color:var(--color-primary)] to-[color:var(--color-secondary)] rounded-2xl overflow-hidden border transition-all duration-500 ${
                openIndex === index 
                  ? 'border-[color-mix(in_srgb,var(--hero-accent-emerald)_60%,transparent)] shadow-2xl shadow-[var(--hero-accent-emerald)]/20' 
                  : 'border-[color-mix(in_srgb,var(--color-white)_8%,transparent)] shadow-lg hover:shadow-xl'
              }`}>
                
              <button
                  className="w-full px-6 py-5 text-left transition-all duration-300 flex justify-between items-center group-hover:bg-[color-mix(in_srgb,var(--color-white)_3%,transparent)]"
                onClick={() => toggleQuestion(index)}
              >
                  <span className="font-bold text-[color:var(--color-white)] pr-4 text-lg group-hover:text-[color-mix(in_srgb,var(--color-white)_90%,var(--hero-accent-emerald))] transition-colors duration-300">
                  {faq.question}
                </span>
                  
                  {/* Plus/Minus Icon */}
                  <div className="flex-shrink-0 relative">
                    {openIndex === index ? (
                      <div className="w-6 h-6 flex items-center justify-center">
                        <div className="w-4 h-0.5 bg-[color:var(--color-white)] rounded-full"></div>
                      </div>
                    ) : (
                      <div className="w-6 h-6 flex items-center justify-center">
                        <div className="w-4 h-0.5 bg-[color:var(--color-white)] rounded-full"></div>
                        <div className="w-0.5 h-4 bg-[color:var(--color-white)] rounded-full absolute"></div>
                      </div>
                    )}
                  </div>
                </button>
                
                {/* Answer with smooth accordion animation */}
                <div 
                  className={`overflow-hidden transition-all duration-500 ease-in-out ${
                    openIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                  }`}
                >
                  <div className="px-6 py-5 border-t border-[color-mix(in_srgb,var(--color-white)_8%,transparent)] bg-[color-mix(in_srgb,var(--color-primary)_98%,var(--color-secondary))]">
                    <p className="text-[color-mix(in_srgb,var(--color-white)_75%,transparent)] leading-relaxed text-sm">
                    {faq.answer}
                  </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center mt-16 sm:mt-20">
          <div className="relative inline-block">
            {/* Glow effect */}
            <div className="absolute -inset-4 rounded-2xl bg-gradient-to-r from-[var(--hero-accent-emerald)] to-[var(--hero-accent-purple)] opacity-20 blur-lg" />
            
            <div className="relative bg-gradient-to-r from-[color:var(--color-primary)] to-[color:var(--color-secondary)] rounded-2xl p-8 border border-[color-mix(in_srgb,var(--color-white)_15%,transparent)]">
              <p className="text-[color-mix(in_srgb,var(--color-white)_90%,transparent)] mb-6 text-lg font-medium">
            Still have questions? We&apos;re here to help!
          </p>
              <a 
                href="tel:+1-800-555-0123" 
                className="btn-neon-outline inline-block px-8 py-4 text-lg font-semibold transition-all duration-300 hover:scale-105"
              >
            Call Our Team
          </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
