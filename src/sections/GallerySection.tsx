"use client";

import { Image } from "@/types/template";
import NextImage from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { useScrollAnimation, useStaggeredAnimation } from "@/hooks/useScrollAnimation";

interface GallerySectionProps {
  title: string;
  description: string;
  images?: Image[];
}

export default function GallerySection({ title, description, images }: GallerySectionProps) {
  // Fallback sample images
  const galleryImages: Image[] =
    images && images.length > 0
      ? images
      : [
          {
            id: "1",
            slotName: "gallery",
            title: "Sunset Mountains",
            altText: "Beautiful mountain sunset",
            imageUrl: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=1200",
            category: "gallery",
            landingPageId: "default",
            createdAt: new Date().toISOString(),
          },
          {
            id: "2",
            slotName: "gallery",
            title: "Starry Night",
            altText: "Starry night over mountains",
            imageUrl: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1200",
            category: "gallery",
            landingPageId: "default",
            createdAt: new Date().toISOString(),
          },
          {
            id: "3",
            slotName: "gallery",
            title: "Coastal View",
            altText: "Ocean and rocks",
            imageUrl: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200",
            category: "gallery",
            landingPageId: "default",
            createdAt: new Date().toISOString(),
          },
          {
            id: "4",
            slotName: "gallery",
            title: "Friends Hiking",
            altText: "Group of friends hiking",
            imageUrl: "https://images.unsplash.com/photo-1508672019048-805c876b67e2?w=1200",
            category: "gallery",
            landingPageId: "default",
            createdAt: new Date().toISOString(),
          },
          {
            id: "5",
            slotName: "gallery",
            title: "Work & Coffee",
            altText: "Laptop and coffee",
            imageUrl: "https://images.unsplash.com/photo-1519337265831-281ec6cc8514?w=1200",
            category: "gallery",
            landingPageId: "default",
            createdAt: new Date().toISOString(),
          },
        ];

  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const goPrev = () => setLightboxIndex((idx) => (idx - 1 + galleryImages.length) % galleryImages.length);
  const goNext = () => setLightboxIndex((idx) => (idx + 1) % galleryImages.length);
  const openAt = (index: number) => {
    setLightboxIndex(index);
    setIsLightboxOpen(true);
  };

  const { ref: titleRef, isVisible: titleVisible } = useScrollAnimation<HTMLHeadingElement>({ threshold: 0.2 });
  const { ref: descRef, isVisible: descVisible } = useScrollAnimation<HTMLParagraphElement>({ threshold: 0.2 });
  const { ref: gridRef } = useStaggeredAnimation(galleryImages.length, 100);

  // Carousel state (Neon Strip Carousel)
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [itemsPerView, setItemsPerView] = useState(1);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Determine items per view by viewport
  useEffect(() => {
    const compute = () => {
      const w = window.innerWidth;
      if (w >= 1280) setItemsPerView(3);
      else if (w >= 768) setItemsPerView(2);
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
      setActive((i) => (i + itemsPerView) % Math.max(galleryImages.length, 1));
    }, 4000);
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [paused, itemsPerView, galleryImages.length]);

  const pages = useMemo(() => {
    if (itemsPerView <= 0) return 1;
    return Math.max(Math.ceil(galleryImages.length / itemsPerView), 1);
  }, [galleryImages.length, itemsPerView]);

  const currentPage = useMemo(() => {
    if (itemsPerView <= 0) return 0;
    return Math.floor(active / itemsPerView);
  }, [active, itemsPerView]);

  // Compute responsive column count for balanced heights (for ARIA labels)
  const columnsLabel = useMemo(() => {
    if (typeof window === "undefined") return 3;
    const w = window.innerWidth;
    if (w >= 1280) return 4;
    if (w >= 1024) return 3;
    if (w >= 640) return 2;
    return 1;
  }, []);

  useEffect(() => {
    if (!isLightboxOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsLightboxOpen(false);
      else if (e.key === "ArrowLeft") goPrev();
      else if (e.key === "ArrowRight") goNext();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isLightboxOpen]);

  return (
    <section id="gallery" className="relative py-16 sm:py-20 md:py-24 lg:py-28 overflow-hidden" style={{ background: 'var(--color-primary-dark)' }}>
      {/* Theme-consistent animated background */}
      <div className="bg-animated-hero"></div>
      <div className="absolute inset-0 hero-overlay"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-10 md:mb-14">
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
            className={`text-base sm:text-lg md:text-xl max-w-3xl mx-auto transition-all duration-1000 delay-200 ${
              descVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
            style={{ color: 'color-mix(in srgb, var(--color-white) 80%, transparent)' }}
          >
            {description}
          </p>
        </div>

        {/* Neon Strip Carousel */}
        <div className="relative" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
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
                <div key={pageIndex} className="flex-shrink-0 w-full flex gap-6 justify-center px-1">
                  {galleryImages
                    .slice(pageIndex * itemsPerView, pageIndex * itemsPerView + itemsPerView)
                    .map((img, index) => {
                      const globalIndex = pageIndex * itemsPerView + index;
                      return (
                        <div key={globalIndex} className="w-full sm:w-1/2 xl:w-1/3">
                          <button
                            onClick={() => openAt(globalIndex)}
                            aria-label={`Open ${img.title} in lightbox`}
                            className="group relative w-full text-left focus:outline-none"
                          >
                            <div
                              className="relative overflow-hidden rounded-3xl shadow-xl h-full hover:scale-[1.01] transition-transform duration-300"
                              style={{
                                background: 'color-mix(in srgb, var(--color-white) 6%, transparent)',
                                border: '1px solid color-mix(in srgb, var(--color-white) 14%, transparent)'
                              }}
                            >
                              {/* Neon strip at left */}
                              <div className="absolute inset-y-0 left-0 w-1.5" style={{
                                background: 'linear-gradient(180deg, var(--hero-accent-emerald), color-mix(in srgb, var(--color-secondary) 75%, var(--hero-accent-emerald)))',
                                boxShadow: '0 0 24px color-mix(in srgb, var(--hero-accent-emerald) 50%, transparent)'
                              }} />

                              {/* Glow sweep */}
                              <div className="absolute -inset-[1px] rounded-3xl opacity-0 group-hover:opacity-30 transition-opacity duration-500 pointer-events-none"
                                style={{ background: 'linear-gradient(135deg, var(--hero-accent-emerald), color-mix(in srgb, var(--color-secondary) 75%, var(--hero-accent-emerald)))', filter: 'blur(10px)' }}
                              />

                              {/* Image */}
                              <div className="relative">
            <NextImage
                                  src={img.imageUrl}
                                  alt={img.altText}
                                  width={1200}
                                  height={800}
                                  className="w-full h-[320px] md:h-[360px] xl:h-[380px] object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                                />
                                <div className="absolute inset-0" style={{ background: 'radial-gradient(60% 70% at 50% 35%, color-mix(in srgb, var(--color-black) 12%, transparent), transparent)' }} />
          </div>

                              {/* Content bar */}
                              <div className="p-5 sm:p-6 text-left">
                                <h3 className="text-lg sm:text-xl font-extrabold" style={{ color: 'var(--color-white)' }}>{img.title}</h3>
                                <p className="mt-1 text-sm" style={{ color: 'color-mix(in srgb, var(--color-white) 75%, transparent)' }}>{img.altText}</p>
                  </div>
                </div>
              </button>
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
              onClick={() => setActive((i) => (i - itemsPerView + galleryImages.length) % galleryImages.length)}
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
                  style={{ background: i === currentPage ? 'linear-gradient(135deg, var(--hero-accent-emerald), color-mix(in srgb, var(--color-secondary) 85%, var(--hero-accent-emerald)))' : 'color-mix(in srgb, var(--color-white) 25%, transparent)' }}
                  aria-label={`Go to slide ${i + 1}`}
                />
              ))}
            </div>
            <button
              onClick={() => setActive((i) => (i + itemsPerView) % galleryImages.length)}
              className="h-9 w-9 rounded-full backdrop-blur-md hover:scale-105 transition"
              style={{ background: 'color-mix(in srgb, var(--color-white) 10%, transparent)', color: 'var(--color-white)', border: '1px solid color-mix(in srgb, var(--color-white) 16%, transparent)' }}
              aria-label="Next"
            >
              ›
              </button>
          </div>
        </div>
      </div>

      {/* Lightbox */}
      {isLightboxOpen && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center" aria-modal="true" role="dialog">
          {/* Close */}
          <button
            aria-label="Close lightbox"
            className="absolute top-4 right-4 text-white/90 hover:text-white transition-colors"
            onClick={() => setIsLightboxOpen(false)}
          >
            <svg viewBox="0 0 24 24" className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>

          {/* Prev */}
          <button aria-label="Previous image" className="absolute left-2 sm:left-4 text-white/90 hover:text-white transition-colors p-2" onClick={goPrev}>
            <svg viewBox="0 0 24 24" className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="15 18 9 12 15 6"></polyline>
            </svg>
          </button>

          {/* Next */}
          <button aria-label="Next image" className="absolute right-2 sm:right-4 text-white/90 hover:text-white transition-colors p-2" onClick={goNext}>
            <svg viewBox="0 0 24 24" className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="9 18 15 12 9 6"></polyline>
            </svg>
          </button>

          {/* Image */}
          <div className="mx-4 sm:mx-8 max-w-7xl w-full">
            <div className="relative aspect-video w-full">
              <NextImage
                src={galleryImages[lightboxIndex].imageUrl}
                alt={galleryImages[lightboxIndex].altText}
                fill
                sizes="(max-width: 768px) 100vw, 80vw"
                className="object-contain"
                priority
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-3 text-white text-sm sm:text-base">
                {galleryImages[lightboxIndex].title}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
