'use client';

import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import dynamic from 'next/dynamic';
import { motion } from 'framer-motion';
import { 
  Sparkles, 
  Clock, 
  Wand2, 
  Fingerprint, 
  ArrowRight, 
  Lock, 
  CheckCircle2, 
  ChevronRight, 
  AlertCircle
} from 'lucide-react';
import { throttle } from '@/lib/throttle';

// Eagerly loaded components
import Navigation from '@/components/home/Navigation';

// Dynamically loaded components for better page load speed
const Footer = dynamic(() => import('@/components/home/Footer'), {
  loading: () => <div className="min-h-[300px]" />
});

interface ProductCardProps {
  title: string;
  description: string;
  badge: string;
  icon: React.ReactNode;
  status: 'live' | 'coming-soon' | 'designing' | 'research';
  link?: string;
  features: string[];
}

const ProductCard: React.FC<ProductCardProps> = ({ 
  title, 
  description, 
  badge, 
  icon, 
  status, 
  link, 
  features 
}) => {
  const router = useRouter();
  const isLive = status === 'live';

  const handleClick = () => {
    if (isLive && link) {
      router.push(link);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      onClick={handleClick}
      className={`relative rounded-3xl p-8 transition-all duration-500 overflow-hidden flex flex-col justify-between h-full border ${
        isLive 
          ? 'cursor-pointer border-transparent bg-white/70 dark:bg-zinc-950/60 backdrop-blur-xl hover:shadow-[0_20px_50px_rgba(27,184,189,0.15)] group'
          : 'border-[var(--glass-border)] bg-white/40 dark:bg-zinc-950/20 backdrop-blur-md opacity-85 select-none'
      }`}
    >
      {/* Visual background elements */}
      {isLive && (
        <>
          {/* Subtle gradient border */}
          <div className="absolute inset-0 p-[1px] rounded-3xl bg-gradient-to-br from-[#1BB8BD] via-purple-500 to-[#DC0078] opacity-50 group-hover:opacity-100 transition-opacity duration-500 -z-10" />
          <div className="absolute inset-[1px] rounded-[23px] bg-white dark:bg-[#050709] -z-10 transition-colors duration-300" />
          {/* Shifting radial glow */}
          <div className="absolute -right-20 -top-20 w-48 h-48 rounded-full bg-gradient-to-br from-[#1BB8BD]/20 to-[#DC0078]/20 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
        </>
      )}

      <div>
        {/* Card Header Info */}
        <div className="flex justify-between items-start mb-6">
          <div className={`p-4 rounded-2xl ${
            isLive 
              ? 'bg-[#1BB8BD]/10 text-[#1BB8BD] dark:text-[#1BB8BD]' 
              : 'bg-gray-100 dark:bg-zinc-900 text-gray-400 dark:text-zinc-600'
          }`}>
            {icon}
          </div>
          <span className={`text-xs font-bold px-3 py-1.5 rounded-full tracking-wide uppercase flex items-center gap-1.5 ${
            isLive 
              ? 'bg-gradient-brand text-white shadow-sm' 
              : 'bg-gray-100 dark:bg-zinc-900 text-gray-500 dark:text-zinc-500 border border-gray-200/50 dark:border-zinc-800/50'
          }`}>
            {!isLive && <Lock size={12} />}
            {badge}
          </span>
        </div>

        {/* Title & Description */}
        <h3 className={`text-2xl font-bold mb-3 ${isLive ? 'group-hover:text-[#1BB8BD] transition-colors duration-300' : 'text-gray-400 dark:text-zinc-500'}`}>
          {title}
        </h3>
        <p className="text-gray-600 dark:text-gray-400 text-sm mb-6 leading-relaxed">
          {description}
        </p>

        {/* Feature List */}
        <ul className="space-y-2.5 mb-8">
          {features.map((feature, i) => (
            <li key={i} className="flex items-center gap-2.5 text-xs text-gray-500 dark:text-zinc-500">
              <CheckCircle2 size={14} className={isLive ? 'text-[#1BB8BD]' : 'text-gray-300 dark:text-zinc-800'} />
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Button / Call-to-action */}
      <div>
        {isLive ? (
          <button className="w-full flex items-center justify-between bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 hover:bg-[#1BB8BD] dark:hover:bg-[#1BB8BD] hover:text-white dark:hover:text-white py-3.5 px-6 rounded-2xl font-bold transition-all duration-300 shadow-md group-hover:scale-[1.02]">
            <span>Launch Tool</span>
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </button>
        ) : (
          <div className="w-full text-center py-3.5 px-6 rounded-2xl border border-dashed border-gray-200 dark:border-zinc-800 text-gray-400 dark:text-zinc-600 text-xs font-semibold">
            Deploying Soon
          </div>
        )}
      </div>
    </motion.div>
  );
};

const ProductsHub: React.FC = () => {
  const router = useRouter();
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);
  const [scrolled, setScrolled] = useState<boolean>(false);
  const [mounted, setMounted] = useState<boolean>(false);

  useEffect(() => {
    const timeoutId = setTimeout(() => setMounted(true), 0);
    return () => clearTimeout(timeoutId);
  }, []);

  const handleScroll = useCallback(() => {
    setScrolled(window.scrollY > 50);
  }, []);

  useEffect(() => {
    const throttledScroll = throttle(handleScroll, 100);
    window.addEventListener('scroll', throttledScroll);
    return () => window.removeEventListener('scroll', throttledScroll);
  }, [handleScroll]);

  const scrollToSection = useCallback((id: string) => {
    setIsMenuOpen(false);
    // Redirect to home page with hash
    router.push(`/#${id}`);
  }, [router]);

  const navigationProps = useMemo(() => ({
    scrolled,
    isMenuOpen,
    setIsMenuOpen,
    mounted,
    scrollToSection
  }), [scrolled, isMenuOpen, mounted, scrollToSection]);

  const productsList: ProductCardProps[] = [
    {
      title: "LinkedIn Post Formatter",
      description: "Format your post formatting dynamically to boost readability. Bold hooks, structure with clear spaces, insert customized list bullets, and visually simulate the desktop see-more cutoff.",
      badge: "Free & Live",
      icon: <Sparkles size={24} />,
      status: "live",
      link: "https://post-formatter-two.vercel.app",
      features: [
        "Rich text Unicode conversion (Bold, Italic, Monospace)",
        "Desktop 'See More' cutoff feed simulator",
        "Curated high-converting hook templates",
        "Custom bullets generator & spacing checks"
      ]
    },
    {
      title: "Content Scheduler & Analytics",
      description: "Draft your posts and schedule them to go live at peak times in your audience's timezone. Receive key metrics detailing impressions, click rates, and growth insights.",
      badge: "In Development",
      icon: <Clock size={24} />,
      status: "coming-soon",
      features: [
        "Queue slots & recurring calendar schedule",
        "Engagement rates & impressions telemetry",
        "Best times-to-post AI scheduler recommendation",
        "Profile growth & lead conversion tracking"
      ]
    },
    {
      title: "Viral Hook Library & Generator",
      description: "Never sit looking at a blank page. Generate niche-specific opening lines using a massive index of historically high-performing LinkedIn copywriting angles.",
      badge: "In Design",
      icon: <Wand2 size={24} />,
      status: "designing",
      features: [
        "150+ proven hook structures & templates",
        "Niche customization matching your target audience",
        "Dynamic fillers to plug-and-play topics",
        "Hook performance rating metrics"
      ]
    },
    {
      title: "AI Persona Ghostwriter",
      description: "Train a localized custom AI model matching your voice. Convert bullet-point notes, news articles, or transcripts into complete, structured personal brand posts.",
      badge: "Research Stage",
      icon: <Fingerprint size={24} />,
      status: "research",
      features: [
        "Tone-of-voice training using past top posts",
        "Instant outline-to-post generator workflow",
        "Formatting constraints & post length limits",
        "Collaborative outline brainstorming module"
      ]
    }
  ];

  return (
    <>
      <Navigation {...navigationProps} />

      <main 
        id="main-content"
        className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)] theme-transition relative overflow-x-hidden selection:bg-[#DC0078] selection:text-white"
        style={{ fontFamily: 'var(--font-roboto), Roboto, sans-serif' }}
      >
        {/* Glow Orbs for ambient background decoration */}
        <div className="glow-orb -left-64 top-24 opacity-60" />
        <div className="glow-orb right-1/4 top-1/2 opacity-40 scale-75" />
        <div className="glow-orb -right-64 top-[70%] opacity-55" />

        {/* Hero Banner Section */}
        <section className="pt-32 sm:pt-40 md:pt-44 pb-16 sm:pb-24 relative z-10 px-6 max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="flex flex-col items-center"
          >
            {/* Interactive tag */}
            <span className="flex items-center gap-2 px-4 py-2 rounded-full border border-[#1BB8BD]/20 bg-[#1BB8BD]/5 text-xs text-[#1BB8BD] font-bold tracking-wider uppercase mb-6 shadow-sm hover-glow">
              <Sparkles size={14} className="animate-pulse" />
              Creator Toolbox
            </span>
            
            <h1 className="text-4xl min-[400px]:text-5xl sm:text-6xl lg:text-7xl font-extrabold font-heading mb-6 tracking-tight max-w-4xl leading-none">
              LinkedIn Growth <span className="text-gradient">Stack</span>
            </h1>
            
            <p className="text-gray-600 dark:text-gray-400 text-base sm:text-lg md:text-xl max-w-2xl leading-relaxed">
              Explore our micro-tools engineered to boost write efficiency, schedule posts at peak times, and audit your personal brand directly from the edge.
            </p>
          </motion.div>
        </section>

        {/* Card Hub Grid */}
        <section className="pb-28 relative z-10 px-6 sm:px-12 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
            {productsList.map((product, idx) => (
              <ProductCard key={idx} {...product} />
            ))}
          </div>

          {/* Quick Notice Panel */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mt-16 sm:mt-24 p-6 sm:p-8 rounded-3xl border border-[var(--glass-border)] bg-white/20 dark:bg-zinc-950/20 backdrop-blur-md max-w-3xl mx-auto flex flex-col sm:flex-row items-center sm:items-start gap-5"
          >
            <div className="p-3.5 rounded-2xl bg-amber-500/10 text-amber-500 dark:text-amber-400">
              <AlertCircle size={24} />
            </div>
            <div>
              <h4 className="text-lg font-bold mb-1.5 text-gray-800 dark:text-zinc-200">
                Want to request a custom tool?
              </h4>
              <p className="text-sm text-gray-600 dark:text-zinc-400 leading-relaxed mb-4">
                We are building the ultimate workflow for founder brand building. If there is a tool or feature you think is missing from your toolkit, let us know!
              </p>
              <button 
                onClick={() => window.open('mailto:info@hirenum.com?subject=Tool Suggestion', '_blank')}
                className="flex items-center gap-1.5 text-xs font-bold text-[#1BB8BD] hover:text-[#DC0078] transition-colors"
              >
                <span>Suggest a feature</span>
                <ChevronRight size={14} />
              </button>
            </div>
          </motion.div>
        </section>
      </main>

      <Footer scrollToSection={scrollToSection} />
    </>
  );
};

export default ProductsHub;
