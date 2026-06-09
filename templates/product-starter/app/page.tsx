'use client';

import React, { useState } from 'react';
import { colors } from '@hirenum/ui'; // Import JS design tokens
import { Sparkles, ArrowRight, Layers, Cpu, Copy, Check } from 'lucide-react';

export default function Home() {
  const [copied, setCopied] = useState(false);

  const handleCopyCommand = () => {
    navigator.clipboard.writeText('cp -r templates/product-starter apps/my-new-product');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative min-h-screen flex flex-col justify-between overflow-hidden bg-[#050709] text-zinc-100 selection:bg-[#DC0078] selection:text-white">
      {/* Background Ambient Glow Orbs from Shared Package */}
      <div className="glow-orb -top-40 -left-40 opacity-70" />
      <div className="glow-orb bottom-10 -right-20 opacity-40" />

      {/* Navigation */}
      <nav className="relative z-10 w-full max-w-7xl mx-auto px-6 py-6 flex items-center justify-between border-b border-white/5 backdrop-blur-md">
        <div className="flex items-center gap-2">
          {/* Brand Logo markup matching Hirenum's custom style */}
          <div className="flex items-center font-bold tracking-tight text-xl text-[#1BB8BD]" style={{ fontFamily: 'var(--font-montserrat)' }}>
            <span>H</span>
            <span style={{ fontFamily: 'Montserrat, sans-serif' }}>&#x131;</span>
            <span className="relative inline-block">
              <span style={{ display: 'inline-block', width: '6px' }} />
              <span className="absolute top-[4px] left-1/2 -translate-x-1/2 w-[5px] h-[5px] rounded-full bg-[#DC0078] shadow-[0_0_8px_#DC0078]" />
            </span>
            <span>renum</span>
          </div>
          <span className="h-4 w-[1px] bg-white/10 mx-2" />
          <span className="text-xs text-zinc-400 font-medium tracking-wide">Micro Starter</span>
        </div>

        <div className="flex items-center gap-4">
          <span className="text-xs px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/25 font-semibold">
            Pre-wired UI
          </span>
        </div>
      </nav>

      {/* Main Content Dashboard */}
      <main className="relative z-10 flex-1 max-w-4xl mx-auto px-6 py-12 flex flex-col justify-center items-center text-center">
        <div className="space-y-6 max-w-2xl">
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#1BB8BD]/20 bg-[#1BB8BD]/5 text-xs text-[#1BB8BD] font-bold tracking-wider uppercase shadow-sm">
            <Sparkles size={12} className="animate-pulse" />
            Quick Scaffolding Starter
          </span>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-tight" style={{ fontFamily: 'var(--font-montserrat)' }}>
            Start Building Your Next <span className="text-gradient">Product</span>
          </h1>

          <p className="text-zinc-400 text-sm sm:text-base leading-relaxed max-w-xl mx-auto">
            This workspace app is pre-configured with React 19, Tailwind CSS v4, TypeScript, and the shared <strong>@hirenum/ui</strong> design package. No config or style setup needed.
          </p>

          {/* Quick Start Command Box */}
          <div className="glass-card max-w-md mx-auto p-4 flex items-center justify-between border-white/5 bg-zinc-950/40 backdrop-blur-md rounded-2xl">
            <code className="text-xs sm:text-sm text-zinc-300 font-mono text-left select-all">
              cp -r templates/product-starter apps/my-new-product
            </code>
            <button 
              onClick={handleCopyCommand} 
              className="p-2.5 rounded-xl hover:bg-white/5 active:scale-95 transition-all text-zinc-400 hover:text-zinc-200"
            >
              {copied ? <Check size={16} className="text-emerald-400" /> : <Copy size={16} />}
            </button>
          </div>
        </div>

        {/* Feature Demonstration Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-16 w-full text-left">
          
          {/* Card 1: Colors & Tokens */}
          <div className="glass-card hover-lift p-6 border-white/5 bg-zinc-900/20">
            <div className="p-3 bg-zinc-800/40 text-[#1BB8BD] w-fit rounded-xl mb-4">
              <Layers size={20} />
            </div>
            <h3 className="text-lg font-bold mb-2 text-zinc-200" style={{ fontFamily: 'var(--font-montserrat)' }}>Brand Tokens</h3>
            <p className="text-xs text-zinc-400 leading-relaxed mb-4">
              Imports global colors and typography variables programmatically from the design token system.
            </p>
            <div className="flex gap-2">
              <div className="w-6 h-6 rounded-full border border-white/10" style={{ backgroundColor: colors.cyan }} title="Cyan Brand Color" />
              <div className="w-6 h-6 rounded-full border border-white/10" style={{ backgroundColor: colors.magenta }} title="Magenta Brand Color" />
              <span className="text-xs text-zinc-500 self-center">#{colors.cyan.slice(1)} / #{colors.magenta.slice(1)}</span>
            </div>
          </div>

          {/* Card 2: Shared Layout classes */}
          <div className="glass-card hover-lift p-6 border-white/5 bg-zinc-900/20">
            <div className="p-3 bg-zinc-800/40 text-[#DC0078] w-fit rounded-xl mb-4">
              <Cpu size={20} />
            </div>
            <h3 className="text-lg font-bold mb-2 text-zinc-200" style={{ fontFamily: 'var(--font-montserrat)' }}>Style Utilities</h3>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Provides preset gradients, micro-animations, background orbs, and glassmorphic card stylings out of the box.
            </p>
          </div>

          {/* Card 3: Brand Button Showcase */}
          <div className="glass-card hover-lift p-6 border-white/5 bg-zinc-900/20 flex flex-col justify-between">
            <div>
              <div className="p-3 bg-zinc-800/40 text-emerald-400 w-fit rounded-xl mb-4">
                <Sparkles size={20} />
              </div>
              <h3 className="text-lg font-bold mb-2 text-zinc-200" style={{ fontFamily: 'var(--font-montserrat)' }}>Component Ready</h3>
              <p className="text-xs text-zinc-400 leading-relaxed mb-4">
                Designed to run immediately and deploy seamlessly onto Vercel or other edge networks.
              </p>
            </div>
            <button className="bg-gradient-brand hover-glow hover-shine w-full text-xs font-bold text-white py-2.5 px-4 rounded-xl flex items-center justify-center gap-1.5 transition-all duration-300">
              <span>Primary Button</span>
              <ArrowRight size={14} />
            </button>
          </div>

        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 w-full max-w-7xl mx-auto px-6 py-6 border-t border-white/5 text-center sm:flex sm:justify-between sm:items-center text-xs text-zinc-500">
        <p>© {new Date().getFullYear()} Hirenum Ecosystem. All rights reserved.</p>
        <div className="flex justify-center gap-4 mt-2 sm:mt-0">
          <a href="https://hirenum.com" target="_blank" rel="noopener noreferrer" className="hover:underline hover:text-zinc-400">
            Hirenum.com
          </a>
        </div>
      </footer>
    </div>
  );
}
