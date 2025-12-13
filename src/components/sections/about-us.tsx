"use client";

import Image from "next/image";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { useEffect, useState } from "react";
import { useLanguage } from '@/contexts/language-context';
import { translations } from '@/lib/translations';
import { TrendingUp, Users, Award, Zap } from 'lucide-react';

type StatCardProps = {
  srLabel: string;
  number: string;
  suffix: string;
  label: string;
  subLabel: string;
  progressPercentage: number;
  isVisible: boolean;
};

const StatCard = ({
  srLabel,
  number,
  suffix,
  label,
  subLabel,
  progressPercentage,
  isVisible,
}: StatCardProps) => {
  const [displayNumber, setDisplayNumber] = useState(0);
  const [displayProgress, setDisplayProgress] = useState(0);
  
  useEffect(() => {
    if (!isVisible) {
      setDisplayNumber(0);
      setDisplayProgress(0);
      return;
    }

    const targetNumber = parseInt(number);
    const duration = 2000;
    const steps = 60;
    const increment = targetNumber / steps;
    const progressIncrement = progressPercentage / steps;
    const stepDuration = duration / steps;

    let currentStep = 0;
    const timer = setInterval(() => {
      currentStep++;
      if (currentStep >= steps) {
        setDisplayNumber(targetNumber);
        setDisplayProgress(progressPercentage);
        clearInterval(timer);
      } else {
        setDisplayNumber(Math.floor(increment * currentStep));
        setDisplayProgress(Math.floor(progressIncrement * currentStep));
      }
    }, stepDuration);

    return () => clearInterval(timer);
  }, [isVisible, number, progressPercentage]);

  return (
    <article className="group relative overflow-hidden bg-gradient-to-br from-[#009299]/20 to-[#009299]/5 p-8 transition-all duration-500 hover:from-[#009299]/30 hover:to-[#009299]/10 hover:translate-y-[-4px]">
      <div className="absolute top-0 right-0 w-32 h-32 bg-[#009299]/10 blur-3xl rounded-full transition-all duration-500 group-hover:w-40 group-hover:h-40" />
      
      <h3 className="sr-only">{srLabel}</h3>
      <div className="relative">
        <div className="flex items-baseline gap-2 mb-4">
          <span className="text-7xl font-light text-white tracking-tight" aria-label={`${displayNumber}${suffix}`}>
            {displayNumber}
          </span>
          <span className="text-5xl font-light text-[#009299]" aria-hidden="true">{suffix}</span>
        </div>
        
        <div className="h-1 w-full bg-white/10 mb-4 overflow-hidden" role="progressbar" aria-valuenow={displayProgress} aria-valuemin={0} aria-valuemax={100}>
          <div
            className="h-full bg-gradient-to-r from-[#009299] to-[#00b8c1] transition-all duration-1000 ease-out"
            style={{ width: `${displayProgress}%` }}
          />
        </div>
        
        <p className="text-lg font-medium text-white mb-1">{label}</p>
        <p className="text-sm text-white/60 font-light">{subLabel}</p>
      </div>
    </article>
  );
};

const AboutUsSection = () => {
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>();
  const { language } = useLanguage();
  const t = translations[language];

  const statsData: Omit<StatCardProps, "isVisible">[] = [
    {
      srLabel: language === 'es' ? "Servicio" : "Service",
      number: "100",
      suffix: "%",
      label: t.about.stats.service.label,
      subLabel: t.about.stats.service.subLabel,
      progressPercentage: 100,
    },
    {
      srLabel: language === 'es' ? "Asesoramiento personalizado" : "Personalized consulting",
      number: "1",
      suffix: ":1",
      label: t.about.stats.advice.label,
      subLabel: t.about.stats.advice.subLabel,
      progressPercentage: 100,
    },
  ];

  const features = [
    { icon: TrendingUp, text: language === 'es' ? 'Crecimiento Sostenible' : 'Sustainable Growth' },
    { icon: Users, text: language === 'es' ? 'Equipo Experto' : 'Expert Team' },
    { icon: Award, text: language === 'es' ? 'Excelencia Comprobada' : 'Proven Excellence' },
    { icon: Zap, text: language === 'es' ? 'Resultados Rápidos' : 'Fast Results' },
  ];

  return (
    <section 
      id="nosotros" 
      className="relative scroll-mt-28 bg-[#041b45] text-white overflow-hidden"
      ref={ref}
      aria-labelledby="nosotros-title"
    >
      {/* Diagonal Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-1/4 w-px h-full bg-[#009299] transform -skew-x-12" />
        <div className="absolute top-0 left-1/2 w-px h-full bg-[#009299] transform -skew-x-12" />
        <div className="absolute top-0 left-3/4 w-px h-full bg-[#009299] transform -skew-x-12" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 py-20 lg:py-32">
        
        {/* Header Section */}
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="inline-flex items-center gap-3 mb-6 px-6 py-2 border border-[#009299]/30 bg-[#009299]/10">
            <div className="w-2 h-2 bg-[#009299] animate-pulse" />
            <span className="text-[#009299] font-medium tracking-[0.3em] text-xs uppercase">
              {language === 'es' ? 'Quiénes Somos' : 'About Us'}
            </span>
          </div>
          
          <h2
            id="nosotros-title"
            className="text-5xl lg:text-7xl font-light tracking-wide mb-6"
          >
            {t.about.title} <span className="font-bold text-[#009299] block mt-2">{t.about.titleAccent}</span>
          </h2>
          
          <div className="w-24 h-px bg-gradient-to-r from-transparent via-[#009299] to-transparent mx-auto mb-8" />
        </div>

        {/* Content Grid */}
        <div className={`grid lg:grid-cols-2 gap-12 lg:gap-20 items-center mb-20 transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
          
          {/* Image with Geometric Frame */}
          <div className="relative group">
            <div className="absolute -inset-4 border-2 border-[#009299]/30 transition-all duration-500 group-hover:border-[#009299]" />
            <div className="absolute -inset-8 border border-[#009299]/10 transition-all duration-700 group-hover:border-[#009299]/30" />
            
            <div className="relative aspect-[4/3] overflow-hidden">
              <Image
                src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/document-uploads/DSC00174_V2-1763494790286.jpg"
                alt="Reunión de consultoría empresarial Next Level"
                fill
                className="object-cover grayscale hover:grayscale-0 transition-all duration-700"
                loading="lazy"
                sizes="(max-width: 1024px) 100vw, 50vw"
                quality={90}
              />
            </div>
            
            {/* Floating Badge */}
            <div className="absolute -bottom-6 -right-6 bg-[#009299] p-6 transition-transform duration-500 group-hover:scale-110">
              <div className="text-center">
                <p className="text-4xl font-bold text-white">15+</p>
                <p className="text-xs text-white/80 tracking-wider uppercase">{language === 'es' ? 'Años' : 'Years'}</p>
              </div>
            </div>
          </div>

          {/* Text Content */}
          <div className="space-y-8">
            <p className="text-xl lg:text-2xl font-light leading-relaxed text-white/90">
              {t.about.description}
            </p>

            {/* Feature Pills */}
            <div className="grid grid-cols-2 gap-4">
              {features.map((feature, index) => (
                <div 
                  key={index}
                  className="flex items-center gap-3 p-4 border border-[#009299]/20 bg-[#009299]/5 hover:bg-[#009299]/10 hover:border-[#009299]/40 transition-all duration-300 group"
                >
                  <feature.icon className="w-5 h-5 text-[#009299] group-hover:scale-110 transition-transform" />
                  <span className="text-sm font-medium">{feature.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className={`grid md:grid-cols-2 gap-6 transition-all duration-1000 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          {statsData.map((stat) => (
            <StatCard key={stat.label} {...stat} isVisible={isVisible} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutUsSection;