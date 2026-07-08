import { useState } from 'react';
import { HeroCanvasSequence } from './components/HeroCanvasSequence';
import { InteractiveConceptBuilder } from './components/InteractiveConceptBuilder';
import { VideoGenerationGuide } from './components/VideoGenerationGuide';
import { Sparkles, Terminal, Layers, Monitor } from 'lucide-react';


function App() {
  const [activeView, setActiveView] = useState<'all' | 'prompts' | 'guide'>('all');

  const scrollToPrompts = () => {
    const el = document.getElementById('workstation-tools');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#030303] text-zinc-100 cyber-grid relative">
      
      {/* Premium Ambient Background Grid Elements */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-right from-transparent via-cyan-500/30 to-transparent" />
      
      {/* Sticky Header Nav */}
      <header className="sticky top-0 z-40 w-full border-b border-white/5 bg-[#030303]/80 backdrop-filter backdrop-blur-xl px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Layers className="text-cyan-400 w-5 h-5 animate-pulse" />
          <span className="text-sm font-black font-mono tracking-widest text-white">
            SCROLL.FLUID<span className="text-cyan-400">.ENGINE</span>
          </span>
        </div>
        
        {/* Navigation Actions */}
        <nav className="flex items-center gap-6">
          <button 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="text-xs font-mono text-zinc-400 hover:text-white transition-colors flex items-center gap-1.5"
          >
            <Monitor className="w-3.5 h-3.5" />
            CINEMATIC SHOWCASE
          </button>
          
          <button 
            onClick={scrollToPrompts}
            className="text-xs font-mono text-zinc-400 hover:text-white transition-colors flex items-center gap-1.5"
          >
            <Terminal className="w-3.5 h-3.5" />
            PROMPT BUILDER
          </button>
          
          <button 
            onClick={scrollToPrompts}
            className="text-xs font-mono text-cyan-400 hover:text-cyan-300 border border-cyan-400/30 bg-cyan-400/5 px-3 py-1.5 rounded-lg hover:shadow-[0_0_15px_rgba(6,182,212,0.2)] transition-all font-mono"
          >
            LAUNCH LABS
          </button>
        </nav>
      </header>

      {/* 1. Cinematic Scroll Section */}
      <main className="w-full relative">
        <HeroCanvasSequence />
      </main>

      {/* 2. Interactive Tooling Workspace Section */}
      <section id="workstation-tools" className="w-full relative z-20 py-20 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-16 relative">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl -z-10" />
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-cyan-500/10 border border-cyan-400/30 rounded-full text-xs font-mono text-cyan-400 mb-4 animate-pulse">
            <Sparkles className="w-3.5 h-3.5" />
            COHERENT CREATIVE TOOLSETS
          </div>
          <h2 className="text-3xl md:text-5xl font-black text-white tracking-tight leading-tight uppercase mb-4">
            Asset Compiler &amp; Guide
          </h2>
          <p className="text-sm md:text-base text-zinc-400 max-w-2xl mx-auto leading-relaxed">
            Configure dynamic table materials, laptop styles, and compiling layouts. Build ready-to-use Midjourney prompts and convert them to optimized canvas frames instantly.
          </p>

          {/* Sub navigation for builder widgets */}
          <div className="flex justify-center gap-3 mt-8">
            <button
              onClick={() => setActiveView('all')}
              className={`py-2 px-5 rounded-lg font-mono text-xs transition-all ${
                activeView === 'all'
                  ? 'bg-zinc-800 text-white font-semibold shadow'
                  : 'bg-zinc-950/40 border border-white/5 text-zinc-400 hover:text-zinc-200'
              }`}
            >
              SHOW ALL TOOLS
            </button>
            <button
              onClick={() => setActiveView('prompts')}
              className={`py-2 px-5 rounded-lg font-mono text-xs transition-all ${
                activeView === 'prompts'
                  ? 'bg-zinc-800 text-white font-semibold shadow'
                  : 'bg-zinc-950/40 border border-white/5 text-zinc-400 hover:text-zinc-200'
              }`}
            >
              PROMPT GENERATOR
            </button>
            <button
              onClick={() => setActiveView('guide')}
              className={`py-2 px-5 rounded-lg font-mono text-xs transition-all ${
                activeView === 'guide'
                  ? 'bg-zinc-800 text-white font-semibold shadow'
                  : 'bg-zinc-950/40 border border-white/5 text-zinc-400 hover:text-zinc-200'
              }`}
            >
              FFMPEG &amp; VIDEO GUIDE
            </button>
          </div>
        </div>

        {/* Conditional rendering based on active view */}
        <div className="space-y-12 transition-all duration-300">
          {(activeView === 'all' || activeView === 'prompts') && (
            <InteractiveConceptBuilder />
          )}

          {(activeView === 'all' || activeView === 'guide') && (
            <VideoGenerationGuide />
          )}
        </div>
      </section>

      {/* Global Interactive Labs Footer */}
      <footer className="w-full relative border-t border-white/5 bg-[#030303]/95 py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between text-xs font-mono text-zinc-500 gap-6">
          <div className="flex items-center gap-2">
            <Layers className="text-zinc-500 w-4.5 h-4.5" />
            <span>SCROLL.FLUID.ENGINE © 2026. STABLE RENDERS STACK.</span>
          </div>
          <div className="flex gap-6">
            <a href="#github" className="hover:text-white transition-colors">GITHUB</a>
            <a href="#license" className="hover:text-white transition-colors">MIT LICENSE</a>
            <a href="#docs" className="hover:text-white transition-colors">API INTEGRATION</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
