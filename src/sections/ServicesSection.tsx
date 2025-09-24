"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  useScrollAnimation,
  useStaggeredAnimation,
} from "@/hooks/useScrollAnimation";
import { Image as ImageType } from "@/types/template";
import Image from "next/image";

interface Service {
  name: string;
  description: string;
  price: string;
  features: string[];
}

interface ServicesSectionProps {
  title: string;
  description: string;
  services: Service[];
  theme?: {
    primaryColor: string;
    secondaryColor: string;
  };
  images: ImageType[] ;
}

export default function ServicesSection({
  title,
  description,
  services,
  theme,
  images,
}: ServicesSectionProps) {
  const { ref: titleRef, isVisible: titleVisible } =
    useScrollAnimation<HTMLHeadingElement>({ threshold: 0.2 });
  const { ref: descRef, isVisible: descVisible } =
    useScrollAnimation<HTMLParagraphElement>({ threshold: 0.2 });
  const { ref: gridRef } = useStaggeredAnimation(services.length, 150);

  // Carousel state
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [itemsPerView, setItemsPerView] = useState(1);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Determine items per view by viewport
  useEffect(() => {
    const compute = () => {
      const w = window.innerWidth;
      if (w >= 1024) setItemsPerView(4);
      else if (w >= 640) setItemsPerView(2);
      else setItemsPerView(1);
    };
    compute();
    window.addEventListener("resize", compute);
    return () => window.removeEventListener("resize", compute);
  }, []);

  // Autoplay
  useEffect(() => {
    if (paused) {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
      return;
    }
    intervalRef.current = setInterval(() => {
      setActive((i) => (i + 1) % Math.max(services.length, 1));
    }, 4000);
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [paused, services.length]);

  const pages = useMemo(() => {
    if (itemsPerView <= 0) return 1;
    return Math.max(Math.ceil(services.length / itemsPerView), 1);
  }, [services.length, itemsPerView]);

  const currentPage = useMemo(() => {
    if (itemsPerView <= 0) return 0;
    return Math.floor(active / itemsPerView);
  }, [active, itemsPerView]);

  return (
    <section id="services" className="relative py-16 sm:py-20 md:py-24 lg:py-28 overflow-hidden" style={{ background: 'var(--color-primary-dark)' }}>
      {/* Hero-style gradient */}
      <div className="bg-animated-hero"></div>
      <div className="absolute inset-0 hero-overlay"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header - matching screenshot style */}
        <div className="text-center mb-8 sm:mb-12 md:mb-16">
          <h2
            ref={titleRef}
            className={`hero-title hero-title-xl hero-gothic-title font-pirata transition-all duration-1000 ${
              titleVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
            style={{ color: 'var(--color-white)' }}
          >
            {title}
          </h2>
          <p
            ref={descRef}
            className={`text-base sm:text-lg md:text-xl max-w-3xl mx-auto transition-all duration-1000 delay-300 ${
              descVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
            style={{ color: 'color-mix(in srgb, var(--color-white) 80%, transparent)' }}
          >
            {description}
          </p>
        </div>

        {/* Carousel viewport */}
        <div
          className="relative"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-700 ease-out"
              style={{
                transform: `translateX(-${(currentPage * 100) || 0}%)`,
                width: `${pages * 100}%`,
              }}
          ref={gridRef}
            >
              {Array.from({ length: pages }).map((_, pageIndex) => (
                <div key={pageIndex} className="flex-shrink-0 w-full flex gap-6 justify-center">
                  {services
                    .slice(pageIndex * itemsPerView, pageIndex * itemsPerView + itemsPerView)
                    .map((service, index) => {
                      const globalIndex = pageIndex * itemsPerView + index;
                      const img = images.find((img) => img.slotName === `services-image-${globalIndex + 1}`)?.imageUrl;
                      const alt = images.find((img) => img.slotName === `services-image-${globalIndex + 1}`)?.altText || service.name;
                      return (
                        <div key={globalIndex} className="w-full sm:w-1/2 lg:w-1/4">
                          <div
                            className="group relative overflow-hidden rounded-3xl shadow-xl h-full flex flex-col"
              style={{
                              background: 'color-mix(in srgb, var(--color-white) 6%, transparent)',
                              border: '1px solid color-mix(in srgb, var(--color-white) 14%, transparent)'
              }}
            >
                            {/* Image */}
                            <div className="relative aspect-[4/3] overflow-hidden">
              <Image
                                src={img || "https://images.pexels.com/photos/6195895/pexels-photo-6195895.jpeg"}
                                alt={alt}
                                width={800}
                                height={600}
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                              />
                              {/* Rounded mask corners */}
                              <div className="absolute inset-0" style={{ background: 'radial-gradient(70% 70% at 50% 30%, color-mix(in srgb, var(--color-black) 10%, transparent), transparent)' }} />
                            </div>

                            {/* Content */}
                            <div className="p-5 sm:p-6 text-center">
                              <h3 className="text-lg sm:text-xl font-extrabold" style={{ color: 'var(--color-white)' }}>
                  {service.name}
                </h3>
                              {service.price && (
                                <p className="mt-1 font-semibold" style={{ color: 'color-mix(in srgb, var(--color-white) 85%, transparent)' }}>
                  {service.price}
                </p>
                              )}
                              <p className="mt-2 text-sm" style={{ color: 'color-mix(in srgb, var(--color-white) 75%, transparent)' }}>
                  {service.description}
                </p>
                {service.features?.length > 0 && (
                                <ul className="mt-3 text-xs space-y-1" style={{ color: 'color-mix(in srgb, var(--color-white) 75%, transparent)' }}>
                                  {service.features.slice(0, 3).map((f, fi) => (
                                    <li key={fi} className="flex items-center justify-center gap-2">
                                      <span className="inline-block w-1.5 h-1.5 rounded-full" style={{ background: 'linear-gradient(135deg, var(--color-primary), var(--color-secondary))' }} />
                                      {f}
                        </li>
                      ))}
                  </ul>
                )}
              </div>
                          </div>
                        </div>
                      );
                    })}
            </div>
          ))}
            </div>
          </div>

          {/* Controls */}
          <div className="mt-6 flex items-center justify-center gap-4">
            <button
              onClick={() => setActive((i) => (i - itemsPerView + services.length) % services.length)}
              className="h-9 w-9 rounded-full backdrop-blur-md hover:scale-105 transition"
              style={{ background: 'color-mix(in srgb, var(--color-white) 10%, transparent)', color: 'var(--color-white)', border: '1px solid color-mix(in srgb, var(--color-white) 16%, transparent)' }}
              aria-label="Previous"
            >
              ‹
            </button>
            <div className="flex gap-2">
              {Array.from({ length: pages }).map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActive(i * itemsPerView)}
                  className="h-2.5 w-2.5 rounded-full transition"
                  style={{ background: i === currentPage ? 'linear-gradient(135deg, var(--color-primary), var(--color-secondary))' : 'color-mix(in srgb, var(--color-white) 25%, transparent)' }}
                  aria-label={`Go to slide ${i + 1}`}
                />
              ))}
            </div>
            <button
              onClick={() => setActive((i) => (i + itemsPerView) % services.length)}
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
}
