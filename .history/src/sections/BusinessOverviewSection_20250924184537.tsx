"use client";

import Map from "@/components/Map";
import {
  useScrollAnimation,
  useStaggeredAnimation,
} from "@/hooks/useScrollAnimation";

interface Schedule {
  day: string;
  periods?: Array<{
    open: string;
    close?: string;
  }>;
}

interface BusinessHours {
  schedule?: Schedule[];
}

interface BusinessOverviewSectionProps {
  content: Array<{
    heading: string;
    description: string;
    ctaButton: {
      href: string;
      label: string;
    };
  }>;
  contact?: {
    title: string;
    description: string;
    showMap: boolean;
  };
  businessData?: {
    email: string;
    phone: string;
    address: {
      street: string;
      city: string;
      state: string;
      zipCode: string;
    };
    coordinates: {
      latitude: number;
      longitude: number;
    };
    hours?: BusinessHours;
  };
  theme?: {
    primaryColor: string;
    secondaryColor: string;
  };
  metrics?: Array<{
    label: string;
    value: string;
  }>;
}

export default function BusinessOverviewSection({
  content,
  contact,
  businessData,
  theme,
  metrics,
}: BusinessOverviewSectionProps) {
  const { ref: contentRef, visibleItems: contentVisible } =
    useStaggeredAnimation(content.length, 200);
  const { ref: mapRef, isVisible: mapVisible } =
    useScrollAnimation<HTMLDivElement>({ threshold: 0.2 });
  const { ref: formRef, isVisible: formVisible } =
    useScrollAnimation<HTMLDivElement>({ threshold: 0.2 });
  const { ref: contactRef, isVisible: contactVisible } =
    useScrollAnimation<HTMLDivElement>({ threshold: 0.2 });
  
  // Metrics (fallback to business data if none provided)
  const metricsData = ((): Array<{ label: string; value: string }> => {
    if (metrics && metrics.length > 0) return metrics.slice(0, 6);
    const openDays = businessData?.hours?.schedule?.filter((d) => (d.periods?.length || 0) > 0).length || 0;
    const city = businessData?.address?.city || "";
    const phone = businessData?.phone || "";
    const email = businessData?.email || "";
    const items: Array<{ label: string; value: string }> = [];
    if (openDays > 0) items.push({ label: "Open Days", value: `${openDays}/7` });
    if (city) items.push({ label: "City", value: city });
    if (phone) items.push({ label: "Phone", value: phone });
    if (email) items.push({ label: "Email", value: email });
    if (items.length === 0) {
      items.push(
        { label: "Status", value: "Available" },
        { label: "Contact", value: "Reach Out" },
        { label: "Location", value: "Nearby" }
      );
    }
    return items.slice(0, 4);
  })();
  return (
    <section
      id="business-overview"
      className="py-20 relative"
      style={{ background: 'var(--color-primary-dark)' }}
    >
      {/* Theme-consistent animated background */}
      <div className="bg-animated-hero"></div>
      <div className="absolute inset-0 hero-overlay"></div>

      <div className="relative md:max-w-[70vw] w-full mx-auto px-4 sm:px-6 relative z-10">
        {/* Metrics Ribbon */}
        <div className="relative z-10 mx-auto mb-12">
          <div
            className="relative overflow-hidden rounded-3xl shadow-xl border"
        style={{
              background: 'color-mix(in srgb, var(--color-white) 6%, transparent)',
              borderColor: 'color-mix(in srgb, var(--color-white) 14%, transparent)'
            }}
            aria-label="Business metrics"
            role="region"
          >
            {/* Glow sweep */}
            <div
              className="pointer-events-none absolute -inset-[1px] rounded-3xl opacity-25"
              style={{ background: 'linear-gradient(135deg, var(--hero-accent-emerald), color-mix(in srgb, var(--color-secondary) 75%, var(--hero-accent-emerald)))', filter: 'blur(14px)' }}
            />
            <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
              {metricsData.map((m, idx) => (
                <div key={`${m.label}-${idx}`} className="flex items-center gap-4 px-6 py-6">
                  <span
                    className="inline-block h-2.5 w-2.5 rounded-full flex-shrink-0"
                    style={{ background: 'linear-gradient(135deg, var(--hero-accent-emerald), color-mix(in srgb, var(--color-secondary) 65%, var(--hero-accent-emerald)))', boxShadow: '0 0 12px color-mix(in srgb, var(--hero-accent-emerald) 50%, transparent)' }}
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <div className="text-xl sm:text-2xl font-extrabold truncate" style={{ color: 'var(--color-white)' }}>{m.value}</div>
                    <div className="text-sm text-white/70 truncate">{m.label}</div>
                  </div>
                  {idx < metricsData.length - 1 && (
                    <div
                      className="hidden lg:flex ml-auto h-10 w-px"
                      style={{ background: 'linear-gradient(180deg, transparent, color-mix(in srgb, var(--hero-accent-emerald) 55%, transparent), transparent)' }}
                      aria-hidden="true"
                    />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 md:gap-16">
          {/* Left side - Service Process Timeline (sticky) */}
          <div ref={contentRef} className="col-span-2 sticky top-5 self-start">
            <ol className="relative grid gap-10 sm:gap-12 lg:gap-14"
              style={{
                gridTemplateColumns: '1fr',
              }}
              aria-label="Service process timeline"
            >
              {/* connector line (vertical on small) */}
              <div className="absolute left-4 top-0 bottom-0 hidden sm:block" aria-hidden="true"
                style={{ background: 'linear-gradient(180deg, transparent, color-mix(in srgb, var(--hero-accent-emerald) 55%, transparent), transparent)', width: '2px' }}
              />
              {content.map((item, index) => (
                <li key={index} className={`relative transition-all duration-700 ${contentVisible.includes(index) ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
                  {/* node */}
                  <div className="absolute left-4 -translate-x-1/2 -top-1 sm:top-2 h-3 w-3 rounded-full"
                    style={{ background: 'linear-gradient(135deg, var(--hero-accent-emerald), color-mix(in srgb, var(--color-secondary) 65%, var(--hero-accent-emerald)))', boxShadow: '0 0 14px color-mix(in srgb, var(--hero-accent-emerald) 55%, transparent)' }}
                    aria-hidden="true"
                  />
                  {/* card */}
                  <div className="ml-10 sm:ml-14 relative overflow-hidden rounded-3xl shadow-xl border p-6 sm:p-7">
                    <div className="pointer-events-none absolute -inset-[1px] rounded-3xl opacity-20"
                      style={{ background: 'linear-gradient(135deg, var(--hero-accent-emerald), color-mix(in srgb, var(--color-secondary) 75%, var(--hero-accent-emerald)))', filter: 'blur(12px)' }}
                    />
                    <div className="relative">
                      <h3 className="hero-gothic-title font-pirata text-[color:var(--color-white)] text-2xl md:text-3xl mb-3">
                        {item.heading}
                      </h3>
                      <p className="text-base sm:text-lg" style={{ color: 'color-mix(in srgb, var(--color-white) 80%, transparent)' }}>
                        {item.description}
                      </p>
                      {item.ctaButton && (
                        <a
                          href={item.ctaButton.href}
                          className="mt-5 inline-block px-6 py-2.5 rounded-full font-semibold text-base transition-all duration-500 hero-cta-button shadow-lg hover:shadow-xl hover:scale-105 hover:-translate-y-0.5 group focus:outline-none"
                        >
                          <span className="group-hover:animate-pulse">{item.ctaButton.label}</span>
                        </a>
                      )}
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* Right side - Contact Form and Map */}
          <div className="sticky top-5 space-y-8">
            {/* Map */}
            {contact?.showMap && businessData?.coordinates && (
              <div
                ref={mapRef}
                className={`rounded-2xl overflow-hidden h-64 transition-all duration-1000 hover:shadow-2xl backdrop-blur-sm border ${
                  mapVisible
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-8"
                }`}
                style={{
                  background: 'color-mix(in srgb, var(--color-white) 6%, transparent)',
                  borderColor: 'color-mix(in srgb, var(--color-white) 14%, transparent)'
                }}
              >
                <Map
                  latitude={businessData.coordinates.latitude}
                  longitude={businessData.coordinates.longitude}
                  businessName="Business Location"
                  address={`${businessData.address.street}, ${businessData.address.city}, ${businessData.address.state} ${businessData.address.zipCode}`}
                  className="h-full"
                />
              </div>
            )}

            {/* Contact Form */}
            <div
              ref={formRef}
              className={`backdrop-blur-sm rounded-2xl p-8 shadow-lg border transition-all duration-1000 hover:shadow-2xl ${
                formVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
              style={{
                background: 'color-mix(in srgb, var(--color-white) 8%, transparent)',
                borderColor: 'color-mix(in srgb, var(--color-white) 14%, transparent)'
              }}
            >
              <h3 className="text-2xl font-bold mb-6" style={{ color: 'var(--color-white)' }}>
                Get In Touch
              </h3>
              <form className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="firstName"
                      className="block text-sm font-medium mb-2"
                      style={{ color: 'color-mix(in srgb, var(--color-white) 85%, transparent)' }}
                    >
                      First Name
                    </label>
                    <input
                      type="text"
                      id="firstName"
                      name="firstName"
                      className="w-full px-4 py-3 rounded-lg bg-transparent"
                      style={{
                        color: 'var(--color-white)',
                        border: '1px solid color-mix(in srgb, var(--color-white) 20%, transparent)'
                      }}
                      placeholder="John"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="lastName"
                      className="block text-sm font-medium mb-2"
                      style={{ color: 'color-mix(in srgb, var(--color-white) 85%, transparent)' }}
                    >
                      Last Name
                    </label>
                    <input
                      type="text"
                      id="lastName"
                      name="lastName"
                      className="w-full px-4 py-3 rounded-lg bg-transparent"
                      style={{
                        color: 'var(--color-white)',
                        border: '1px solid color-mix(in srgb, var(--color-white) 20%, transparent)'
                      }}
                      placeholder="Doe"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium mb-2"
                    style={{ color: 'color-mix(in srgb, var(--color-white) 85%, transparent)' }}
                  >
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    className="w-full px-4 py-3 rounded-lg bg-transparent"
                    style={{
                      color: 'var(--color-white)',
                      border: '1px solid color-mix(in srgb, var(--color-white) 20%, transparent)'
                    }}
                    placeholder="john@example.com"
                  />
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="block text-sm font-medium mb-2"
                    style={{ color: 'color-mix(in srgb, var(--color-white) 85%, transparent)' }}
                  >
                    Phone
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    className="w-full px-4 py-3 rounded-lg bg-transparent"
                    style={{
                      color: 'var(--color-white)',
                      border: '1px solid color-mix(in srgb, var(--color-white) 20%, transparent)'
                    }}
                    placeholder="(555) 123-4567"
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium mb-2"
                    style={{ color: 'color-mix(in srgb, var(--color-white) 85%, transparent)' }}
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    className="w-full px-4 py-3 rounded-lg bg-transparent"
                    style={{
                      color: 'var(--color-white)',
                      border: '1px solid color-mix(in srgb, var(--color-white) 20%, transparent)'
                    }}
                    placeholder="Tell us about your project..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full px-8 py-3 rounded-full font-semibold text-lg transition-all duration-500 hero-cta-button shadow-lg hover:shadow-xl hover:scale-105 hover:-translate-y-1"
                >
                  Send Message
                </button>
              </form>
            </div>

            {/* Business Contact Info */}
            {businessData && (
              <div
                ref={contactRef}
                className={`sticky top-5 rounded-2xl p-8 text-white shadow-lg transition-all duration-1000 hover:shadow-2xl backdrop-blur-sm border ${
                  contactVisible
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-8"
                }`}
                style={{
                  background: 'color-mix(in srgb, var(--color-white) 8%, transparent)',
                  borderColor: 'color-mix(in srgb, var(--color-white) 14%, transparent)'
                }}
              >
                {/* glow sweep accent */}
                <div className="pointer-events-none absolute -inset-[1px] rounded-2xl opacity-20"
                  style={{ background: 'linear-gradient(135deg, var(--hero-accent-emerald), color-mix(in srgb, var(--color-secondary) 75%, var(--hero-accent-emerald)))', filter: 'blur(12px)' }}
                  aria-hidden="true"
                />
                <h3 className="text-2xl font-bold text-white mb-6">
                  Contact Information
                </h3>
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-6 h-6 bg-white/20 rounded-full flex items-center justify-center">
                      <svg
                        className="w-3 h-3 text-white"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                        <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                      </svg>
                    </div>
                    <span className="text-white/90">{businessData.email}</span>
                  </div>

                  <div className="flex items-center space-x-3">
                    <div className="w-6 h-6 bg-white/20 rounded-full flex items-center justify-center">
                      <svg
                        className="w-3 h-3 text-white"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                      </svg>
                    </div>
                    <span className="text-white/90">{businessData.phone}</span>
                  </div>

                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-white/20 rounded-full flex items-center justify-center mt-1">
                      <svg
                        className="w-3 h-3 text-white"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                    <div className="text-white/90">
                      <div>{businessData.address.street}</div>
                      <div>
                        {businessData.address.city},{" "}
                        {businessData.address.state}{" "}
                        {businessData.address.zipCode}
                      </div>
                    </div>
                  </div>

                  {/* Business Hours */}
                  {businessData.hours?.schedule && (
                    <div className="flex items-start space-x-3">
                      <div className="w-6 h-6 bg-white/20 rounded-full flex items-center justify-center mt-1">
                        <svg
                          className="w-3 h-3 text-white"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path
                            fillRule="evenodd"
                            d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </div>
                      <div className="text-white/90">
                        <div className="font-medium mb-2">Business Hours</div>
                        <div className="space-y-1 text-sm">
                          {businessData.hours.schedule.map((schedule: Schedule, index: number) => (
                            <div key={index} className="flex justify-between min-w-[200px]">
                              <span className="font-medium">{schedule.day}:</span>
                              <span className="ml-4">
                                {schedule.periods && schedule.periods.length > 0 ? (
                                  schedule.periods.map((period: { open: string; close?: string }, i: number) => (
                                    <span key={i}>
                                      {period.open} - {period.close || 'Late'}
                                      {i < (schedule.periods?.length || 0) - 1 && ', '}
                                    </span>
                                  ))
                                ) : 'Closed'}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
