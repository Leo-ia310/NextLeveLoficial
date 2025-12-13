"use client";

import React from 'react';
import { Settings, DollarSign, Cpu, Target, TrendingUp, Calculator, Code } from 'lucide-react';
import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { useLanguage } from '@/contexts/language-context';
import { translations } from '@/lib/translations';
import Link from 'next/link';

const serviceIcons = [Settings, DollarSign, Cpu, Target, TrendingUp, Calculator, Code];
const serviceLinks = [
  '/services/operations',
  '/services/finance',
  '/services/technology',
  '/services/strategy',
  '/services/marketing',
  '/services/accounting',
  '/services/webDevelopment',
];

const ServicesSection = () => {
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>();
  const { language } = useLanguage();
  const t = translations[language];

  return (
    <section
      id="servicios"
      className="scroll-mt-28 bg-[#041b45] text-white relative overflow-hidden"
      ref={ref}
    >
      {/* Background Decorative Elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 right-20 w-96 h-96 bg-[#009299] rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-[#009299] rounded-full blur-3xl" />
      </div>

      <div className={`relative mx-auto max-w-7xl px-6 py-20 lg:py-32 transition-all duration-1000 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
      }`}>
        
        {/* Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-3 mb-6 px-6 py-2 border border-[#009299]/30 bg-[#009299]/10">
            <div className="w-2 h-2 bg-[#009299]" style={{ animation: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite' }} />
            <span className="text-[#009299] font-medium tracking-[0.3em] text-xs uppercase">
              {language === 'es' ? 'Servicios' : 'Services'}
            </span>
          </div>

          <h2
            id="servicios-title"
            className="text-5xl lg:text-7xl font-light tracking-wide"
          >
            {t.services.title}{" "}
            <span className="font-bold text-[#009299] block mt-2">{t.services.titleAccent}</span>
          </h2>

          <div className="w-24 h-px bg-gradient-to-r from-transparent via-[#009299] to-transparent mx-auto mt-8" />
        </div>

        {/* Services Grid - Masonry Style */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {t.services.items.map((service, index) => {
            const IconComponent = serviceIcons[index] ?? Settings;
            const href = serviceLinks[index] ?? "/services";
            const isLarge = index % 7 === 0;

            return (
              <div
                key={`service-${index}`}
                className={`group relative overflow-hidden bg-gradient-to-br from-[#009299]/5 to-transparent border border-[#009299]/20 p-8 transition-all duration-500 hover:border-[#009299] hover:from-[#009299]/10 hover:shadow-[0_0_40px_rgba(0,146,153,0.2)] ${
                  isLarge ? 'md:col-span-2 lg:col-span-1' : ''
                }`}
              >
                {/* Hover Gradient Effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#009299]/0 to-[#009299]/0 group-hover:from-[#009299]/10 group-hover:to-transparent transition-all duration-500" />
                
                {/* Corner Accent */}
                <div className="absolute top-0 right-0 w-20 h-20 bg-[#009299]/10 blur-2xl transition-all duration-500 group-hover:w-32 group-hover:h-32" />

                {/* Icon */}
                <div className="relative mb-6 inline-flex">
                  <div className="absolute inset-0 bg-[#009299]/20 blur-xl scale-0 group-hover:scale-100 transition-transform duration-500" />
                  <IconComponent className="relative w-12 h-12 text-[#009299] transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6" />
                </div>

                {/* Number Badge */}
                <div className="absolute top-8 right-8 text-6xl font-light text-[#009299]/10 group-hover:text-[#009299]/20 transition-colors">
                  {String(index + 1).padStart(2, '0')}
                </div>

                {/* Content */}
                <div className="relative space-y-4">
                  <h3 className="text-2xl font-medium text-white group-hover:text-[#009299] transition-colors duration-300">
                    {service.title}
                  </h3>

                  <p className="text-white/70 leading-relaxed font-light">
                    {service.description}
                  </p>

                  {/* Animated Border */}
                  <div className="h-px w-0 bg-gradient-to-r from-[#009299] to-transparent group-hover:w-full transition-all duration-700" />

                  {/* CTA Link */}
                  <Link
                    href={href}
                    className="inline-flex items-center gap-2 text-sm font-medium text-[#009299] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  >
                    {language === "es" ? "EXPLORAR" : "EXPLORE"}
                    <svg className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;