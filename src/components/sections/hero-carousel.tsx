"use client";

import { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { ArrowRight, Sparkles } from 'lucide-react';
import { useLanguage } from '@/contexts/language-context';
import { translations } from '@/lib/translations';

interface Slide {
  imgSrc: string;
  alt: string;
}

const slideImages: Slide[] = [
  {
    imgSrc: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1920&q=80",
    alt: "Consultoría de Marketing Estratégico - Crecimiento y Posicionamiento Digital",
  },
  {
    imgSrc: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/project-uploads/1e59a2b4-1255-4495-a26b-2e5ea7a74660/generated_images/financial-advisory-concept-illustration--17047cd6-20251029233035.jpg",
    alt: "Asesoría Financiera Integral - Planificación y Optimización de Recursos",
  },
  {
    imgSrc: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/project-uploads/1e59a2b4-1255-4495-a26b-2e5ea7a74660/generated_images/accounting-and-business-management-conce-8c2a96f2-20251029233035.jpg",
    alt: "Contabilidad y Gestión Empresarial - Control Financiero Profesional",
  },
  {
    imgSrc: "https://plus.unsplash.com/premium_photo-1681074963670-2110c58f4c24?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    alt: "GESTION DE OPERACIONES",
  },
  {
    imgSrc: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=1920&q=80",
    alt: "TECNOLOGÍA Y TRANSFORMACIÓN",
  },
  {
    imgSrc: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=1920&q=80",
    alt: "ESTRATEGIA EMPRESARIAL",
  },
  {
    imgSrc: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1920&q=80",
    alt: "DESARROLLO WEB · MANTENIMIENTO · SEO",
  }
];

const HeroCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const { language } = useLanguage();
  const t = translations[language];

  const nextSlide = useCallback(() => {
    setIsAnimating(true);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev === slideImages.length - 1 ? 0 : prev + 1));
      setIsAnimating(false);
    }, 600);
  }, []);

  useEffect(() => {
    const timer = setInterval(nextSlide, 6000);
    return () => clearInterval(timer);
  }, [nextSlide]);

  const slideContent = [
    t.hero.slide1,
    t.hero.slide2,
    t.hero.slide3,
    t.hero.slide4,
    t.hero.slide5,
    t.hero.slide6,
    t.hero.slide7
  ];
  const activeContent = slideContent[currentIndex];

  const slideButtons = [
    { text: t.hero.cta1, href: "/services/marketing" },
    { text: t.hero.cta2, href: "/services/finance" },
    { text: t.hero.cta3, href: "/services/accounting" },
    { text: t.hero.cta4, href: "/services/operations" },
    { text: t.hero.cta5, href: "/services/technology" },
    { text: t.hero.cta6, href: "/services/strategy" },
    { text: t.hero.cta7, href: "/services/webDevelopment" }
  ];
  const activeButton = slideButtons[currentIndex];

  return (
    <section className="relative h-screen w-full bg-[#041b45] overflow-hidden">
      {/* Background Image Layer */}
      <div className="absolute inset-0">
        {slideImages.map((slide, index) => (
          <div
            key={slide.imgSrc}
            className={`absolute inset-0 transition-all duration-1000 ${
              index === currentIndex ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
            }`}
          >
            <Image
              src={slide.imgSrc}
              alt={slide.alt}
              fill
              className="object-cover"
              priority={index === 0}
              loading={index === 0 ? 'eager' : 'lazy'}
              sizes="100vw"
              quality={90}
            />
          </div>
        ))}
        
        {/* Geometric Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#041b45]/95 via-[#041b45]/85 to-[#041b45]/60" />
        
        {/* Animated Diagonal Strips */}
        <div className="absolute inset-0 overflow-hidden opacity-20">
          <div className="absolute -right-40 top-0 h-[200%] w-96 bg-gradient-to-b from-[#009299]/40 to-transparent rotate-12 animate-pulse" style={{ animationDuration: '4s' }} />
          <div className="absolute -left-40 bottom-0 h-[200%] w-96 bg-gradient-to-t from-[#009299]/30 to-transparent -rotate-12 animate-pulse" style={{ animationDuration: '5s', animationDelay: '1s' }} />
        </div>

        {/* Grid Pattern Overlay */}
        <div 
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `
              linear-gradient(to right, #009299 1px, transparent 1px),
              linear-gradient(to bottom, #009299 1px, transparent 1px)
            `,
            backgroundSize: '60px 60px'
          }}
        />
      </div>

      {/* Content Container */}
      <div className="relative z-10 h-full max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col justify-center h-full">
          
          {/* Category Badge with Sparkle Icon */}
          <div className={`flex items-center gap-3 mb-6 transition-all duration-700 ${isAnimating ? 'opacity-0 -translate-x-10' : 'opacity-100 translate-x-0'}`}>
            <Sparkles className="w-5 h-5 text-[#009299]" />
            <span className="text-[#009299] font-medium tracking-[0.3em] text-xs uppercase">
              {activeContent?.category}
            </span>
            <div className="h-px flex-1 bg-gradient-to-r from-[#009299] to-transparent max-w-24" />
          </div>

          {/* Main Title - Ultra Wide Tracking */}
          <h1 className={`text-white mb-8 transition-all duration-700 ${isAnimating ? 'opacity-0 translate-y-10' : 'opacity-100 translate-y-0'}`}>
            <span className="block text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-light tracking-[0.15em] leading-[1.1] mb-4">
              {t.hero.title.split(' ')[0]}
            </span>
            <span className="block text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold tracking-[0.2em] leading-[1.1] text-[#009299]">
              {t.hero.title.split(' ').slice(1).join(' ')}
            </span>
          </h1>

          {/* Description Card - Brutalist Style */}
          <div className={`relative max-w-2xl mb-10 transition-all duration-700 delay-200 ${isAnimating ? 'opacity-0 translate-x-10' : 'opacity-100 translate-x-0'}`}>
            <div className="absolute -left-4 top-0 bottom-0 w-1 bg-[#009299]" />
            <div className="bg-white/5 backdrop-blur-md border border-[#009299]/30 p-6 lg:p-8">
              <p className="text-white/90 text-base lg:text-lg leading-relaxed font-light">
                {activeContent?.description}
              </p>
            </div>
          </div>

          {/* CTA Button with Arrow Animation */}
          <div className={`transition-all duration-700 delay-300 ${isAnimating ? 'opacity-0 -translate-y-5' : 'opacity-100 translate-y-0'}`}>
            <a
              href={activeButton.href}
              className="group inline-flex items-center gap-4 bg-[#009299] hover:bg-[#009299]/90 text-white px-8 py-4 transition-all duration-300 hover:gap-6"
            >
              <span className="font-medium tracking-[0.2em] text-sm uppercase">
                {activeButton.text}
              </span>
              <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-2" />
            </a>
          </div>

          {/* Slide Number Indicator */}
          <div className="absolute bottom-8 left-6 lg:left-8 flex items-center gap-4">
            <span className="text-[#009299] font-bold text-2xl">
              {String(currentIndex + 1).padStart(2, '0')}
            </span>
            <div className="h-px w-12 bg-white/30" />
            <span className="text-white/50 text-sm">
              {String(slideImages.length).padStart(2, '0')}
            </span>
          </div>
        </div>

        {/* CEO Image - Floating Card */}
        <div className="hidden lg:block absolute right-8 top-1/2 -translate-y-1/2">
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-[#009299] to-[#041b45] opacity-50 blur-xl group-hover:opacity-75 transition" />
            <div className="relative w-72 h-96 overflow-hidden">
              <Image
                src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/document-uploads/DSC00371_V2_-1763494788587.jpg"
                alt="CEO de Next Level Business Consulting"
                fill
                className="object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                priority
                sizes="288px"
                quality={90}
              />
              <div className="absolute inset-0 border-2 border-[#009299]/50 group-hover:border-[#009299] transition-colors" />
            </div>
          </div>
        </div>

        {/* Navigation Dots - Vertical */}
        <div className="absolute right-6 lg:right-auto lg:left-8 top-1/2 -translate-y-1/2 flex flex-col gap-3">
          {slideImages.map((_, index) => (
            <button
              key={index}
              onClick={() => {
                setIsAnimating(true);
                setTimeout(() => {
                  setCurrentIndex(index);
                  setIsAnimating(false);
                }, 600);
              }}
              className="group relative"
            >
              <div className={`w-1 transition-all duration-300 ${
                currentIndex === index 
                  ? 'h-12 bg-[#009299]' 
                  : 'h-6 bg-white/30 hover:bg-white/50'
              }`} />
              {currentIndex === index && (
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#009299] text-xs font-medium whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
                  {String(index + 1).padStart(2, '0')}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroCarousel;