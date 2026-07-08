import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Terminal, HardDrive, ExternalLink, Activity, Network, Command, Sparkles, Code } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface Project {
  title: string;
  desc: string;
  tags: string[];
  stars: number;
  forks: number;
  url: string;
}

interface Particle {
  x: number;
  y: number;
  z: number;
  size: number;
  alpha: number;
  vx: number;
  vy: number;
  color: string;
}

const PROJECTS_DATA: Project[] = [
  {
    title: 'Project Aether',
    desc: 'Distributed quantum computing simulation sandbox compiling telemetry grids at the edge with zero runtime overhead.',
    tags: ['Rust', 'WebAssembly', 'WebGL'],
    stars: 1240,
    forks: 342,
    url: '#aether',
  },
  {
    title: 'Vanguard OS',
    desc: 'Cinematic browser-based virtual operating system with high-fidelity canvas terminal windows and filesystem buffers.',
    tags: ['React', 'TypeScript', 'GSAP'],
    stars: 890,
    forks: 188,
    url: '#vanguard',
  },
  {
    title: 'Apex Matrix',
    desc: 'Real-time multi-threaded graphics compilation pipeline compiling volumetric asset shaders in local node spaces.',
    tags: ['C++', 'WGPU', 'WebGPU'],
    stars: 1530,
    forks: 412,
    url: '#apex',
  },
  {
    title: 'Horizon Mesh',
    desc: 'Decentralized peer-to-peer data replication network running peer handshakes using cryptographic routing.',
    tags: ['Go', 'Libp2p', 'Protobuf'],
    stars: 760,
    forks: 94,
    url: '#horizon',
  },
];

export const HeroCanvasSequence: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const currentFrameRef = useRef<number>(1);
  const particlesRef = useRef<Particle[]>([]);

  // React States
  const [loadingPercent, setLoadingPercent] = useState<number>(0);
  const [imagesLoaded, setImagesLoaded] = useState<boolean>(false);
  const [frameIndex, setFrameIndex] = useState<number>(1);
  const [activeConsoleLog, setActiveConsoleLog] = useState<string>('System initialized.');
  const [diagnosticsRunning, setDiagnosticsRunning] = useState<boolean>(false);
  const [currentLoaderText, setCurrentLoaderText] = useState<string>('Locating sequence assets...');

  const totalFrames = 124;

  // Compile frame sequence URL
  const getFrameUrl = (index: number) => {
    const padded = String(index).padStart(3, '0');
    return `frames/frame_${padded}.jpg`;
  };

  // Preloader Loop
  useEffect(() => {
    let loadedCount = 0;
    const images: HTMLImageElement[] = [];

    const loaderPhrases = [
      'Locating sequence assets...',
      'Opening dual-buffer pipeline...',
      'Downloading laptop render frames...',
      'Caching frame buffers to local hardware RAM...',
      'Synchronizing scroll event scrubbing timeline...',
      'Warming up WebGL rendering pipeline...',
      'Finalizing dashboard grid mounting...'
    ];

    const preloadImages = async () => {
      for (let i = 1; i <= totalFrames; i++) {
        const img = new Image();
        img.src = getFrameUrl(i);
        img.onload = () => {
          loadedCount++;
          const percent = Math.round((loadedCount / totalFrames) * 100);
          setLoadingPercent(percent);

          // Rotate loading phrases based on percentage
          const textIdx = Math.min(
            loaderPhrases.length - 1,
            Math.floor((loadedCount / totalFrames) * loaderPhrases.length)
          );
          setCurrentLoaderText(loaderPhrases[textIdx]);

          if (loadedCount === totalFrames) {
            imagesRef.current = images;
            // Delay slightly to give a clean fade out animation
            setTimeout(() => {
              setImagesLoaded(true);
            }, 800);
          }
        };
        img.onerror = () => {
          // Prevent blocking on failure
          loadedCount++;
          const percent = Math.round((loadedCount / totalFrames) * 100);
          setLoadingPercent(percent);
          if (loadedCount === totalFrames) {
            imagesRef.current = images;
            setTimeout(() => setImagesLoaded(true), 800);
          }
        };
        images.push(img);
      }
    };

    preloadImages();
  }, []);

  // Initialize Particles (Hologram Screen Glow)
  useEffect(() => {
    if (particlesRef.current.length === 0) {
      const arr: Particle[] = [];
      for (let i = 0; i < 90; i++) {
        arr.push({
          x: Math.random() * 0.6 + 0.2, // centered horizontally
          y: Math.random() * 0.4 + 0.4, // lower half of canvas screen
          z: Math.random() * 1.5 + 0.5,
          size: Math.random() * 2 + 0.8,
          alpha: Math.random() * 0.4 + 0.1,
          vx: (Math.random() - 0.5) * 0.0006,
          vy: -(Math.random() * 0.0012 + 0.0005), // float upwards
          color: Math.random() > 0.45 ? 'rgba(6, 182, 212, ' : 'rgba(139, 92, 246, ',
        });
      }
      particlesRef.current = arr;
    }
  }, []);

  // Redraw Canvas Frame
  const drawFrame = (index: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const img = imagesRef.current[index - 1];
    if (!img) return;

    // Clear Canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Object-Fit Cover Math
    const hRatio = canvas.width / img.width;
    const vRatio = canvas.height / img.height;
    const ratio = Math.max(hRatio, vRatio);
    const shiftX = (canvas.width - img.width * ratio) / 2;
    const shiftY = (canvas.height - img.height * ratio) / 2;

    ctx.drawImage(
      img,
      0,
      0,
      img.width,
      img.height,
      shiftX,
      shiftY,
      img.width * ratio,
      img.height * ratio
    );

    // Render Holographic Particles if laptop screen is open
    if (index > 80) {
      drawParticles(ctx, canvas, index);
    }
  };

  // Draw & Update Hologram Particles
  const drawParticles = (ctx: CanvasRenderingContext2D, canvas: HTMLCanvasElement, frame: number) => {
    const particles = particlesRef.current;
    const w = canvas.width;
    const h = canvas.height;

    // Progress scale factor (increases particle density/glow as we zoom in)
    const intensity = Math.min(1.0, (frame - 80) / 40);

    particles.forEach((p) => {
      // Update position
      p.y += p.vy * p.z * h * 0.5;
      p.x += p.vx * p.z;

      // Recycle particles when they float off screen
      if (p.y < 0.25 * h || p.x < 0.1 || p.x > 0.9) {
        p.y = 0.8 * h;
        p.x = Math.random() * 0.6 + 0.2;
      }

      const px = p.x * w;
      const py = p.y;
      const size = p.size * p.z * (1 + intensity);

      // Draw particle radial glow
      ctx.beginPath();
      const grad = ctx.createRadialGradient(px, py, 0, px, py, size * 2.5);
      grad.addColorStop(0, p.color + (p.alpha * intensity) + ')');
      grad.addColorStop(1, p.color + '0)');
      ctx.fillStyle = grad;
      ctx.arc(px, py, size * 2.5, 0, Math.PI * 2);
      ctx.fill();

      // Draw particle core
      ctx.beginPath();
      ctx.fillStyle = `rgba(255, 255, 255, ${p.alpha * 1.5 * intensity})`;
      ctx.arc(px, py, size * 0.5, 0, Math.PI * 2);
      ctx.fill();
    });

    // Draw connection matrix vectors
    ctx.strokeStyle = `rgba(6, 182, 212, ${0.07 * intensity})`;
    ctx.lineWidth = 1;
    for (let i = 0; i < particles.length; i += 2) {
      for (let j = i + 2; j < particles.length; j += 15) {
        const p1 = particles[i];
        const p2 = particles[j];
        const dx = (p1.x - p2.x) * w;
        const dy = p1.y - p2.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 120) {
          ctx.beginPath();
          ctx.moveTo(p1.x * w, p1.y);
          ctx.lineTo(p2.x * w, p2.y);
          ctx.stroke();
        }
      }
    }
  };

  // Resize canvas handler
  const resizeCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const parent = canvas.parentElement;
    if (!parent) return;

    const dpr = window.devicePixelRatio || 1;
    canvas.width = parent.clientWidth * dpr;
    canvas.height = parent.clientHeight * dpr;
    canvas.style.width = `${parent.clientWidth}px`;
    canvas.style.height = `${parent.clientHeight}px`;

    drawFrame(currentFrameRef.current);
  };

  // Debounced Resize
  useEffect(() => {
    if (!imagesLoaded) return;

    resizeCanvas();
    
    let timeoutId: number;
    const handleResize = () => {
      clearTimeout(timeoutId);
      timeoutId = window.setTimeout(resizeCanvas, 80);
    };

    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
      clearTimeout(timeoutId);
    };
  }, [imagesLoaded]);

  // GSAP ScrollTrigger timeline setup
  useEffect(() => {
    if (!imagesLoaded) return;

    const container = containerRef.current;
    if (!container) return;

    const trigger = ScrollTrigger.create({
      trigger: container,
      start: 'top top',
      end: '+=3000',
      pin: true,
      scrub: 0.5,
      onUpdate: (self) => {
        const progress = self.progress;
        const rawFrame = 1 + progress * (totalFrames - 1);
        const index = Math.min(totalFrames, Math.max(1, Math.round(rawFrame)));

        if (currentFrameRef.current !== index) {
          currentFrameRef.current = index;
          setFrameIndex(index);
          drawFrame(index);
        }
      },
    });

    // Initial frame draw
    drawFrame(1);

    // Continuous tick loop to keep holographic particles animating in place
    let animId: number;
    const tick = () => {
      drawFrame(currentFrameRef.current);
      animId = requestAnimationFrame(tick);
    };
    animId = requestAnimationFrame(tick);

    return () => {
      trigger.kill();
      cancelAnimationFrame(animId);
    };
  }, [imagesLoaded]);

  // Handle run diagnostics trigger
  const runDiagnostics = () => {
    if (diagnosticsRunning) return;
    setDiagnosticsRunning(true);
    const logs = [
      'Scanning local CPU core registry...',
      'Core 0x01-0x08 operating at optimal voltages.',
      'Checking edge telemetry handshake keys...',
      'Security headers active: TLS v1.3 cipher verified.',
      'Sync status: 4 active branches synchronized successfully.',
      'Running WebAssembly compiler stress test...',
      'WASM tests passed. Sandbox container stable.',
      'System check complete: All nodes online.'
    ];

    let logIndex = 0;
    const interval = setInterval(() => {
      if (logIndex < logs.length) {
        setActiveConsoleLog(logs[logIndex]);
        logIndex++;
      } else {
        clearInterval(interval);
        setDiagnosticsRunning(false);
      }
    }, 900);
  };

  // Phase Opacity Multipliers
  const getPhase1Opacity = () => {
    if (frameIndex <= 20) return 1;
    if (frameIndex > 20 && frameIndex <= 35) {
      return (35 - frameIndex) / 15;
    }
    return 0;
  };

  const getPhase2Opacity = () => {
    if (frameIndex > 35 && frameIndex <= 85) {
      if (frameIndex < 48) return (frameIndex - 35) / 13;
      if (frameIndex > 72) return (85 - frameIndex) / 13;
      return 1;
    }
    return 0;
  };

  const getPhase3Opacity = () => {
    if (frameIndex > 80) {
      if (frameIndex >= 105) return 1;
      return (frameIndex - 80) / 25;
    }
    return 0;
  };

  return (
    <div className="w-full relative bg-[#030303] select-none">
      {/* 1. Glassmorphic Preloader */}
      {!imagesLoaded && (
        <div className="fixed inset-0 w-full h-full bg-[#030303] flex flex-col justify-center items-center z-50 p-4">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(6,182,212,0.07)_0%,transparent_60%)]" />
          <div className="w-full max-w-md glass-panel-heavy rounded-2xl p-8 border border-white/10 relative overflow-hidden text-center z-10 scanline">
            <div className="flex justify-center mb-6">
              <div className="relative">
                <div className="w-16 h-16 rounded-full border-t-2 border-r-2 border-cyan-400 animate-spin" />
                <Sparkles className="w-6 h-6 text-cyan-400 absolute inset-0 m-auto animate-pulse" />
              </div>
            </div>

            <h3 className="text-xl font-bold tracking-tight text-white mb-1">Preloading Workstation</h3>
            <p className="text-xs text-zinc-400 font-mono mb-4">{currentLoaderText}</p>

            {/* Percentage Bar */}
            <div className="w-full bg-zinc-900 border border-white/5 h-2.5 rounded-full overflow-hidden mb-3 relative">
              <div
                className="bg-gradient-to-right from-cyan-500 to-violet-500 h-full rounded-full transition-all duration-300 shadow-[0_0_10px_rgba(6,182,212,0.5)]"
                style={{ width: `${loadingPercent}%` }}
              />
            </div>
            <div className="flex justify-between items-center text-[10px] text-zinc-500 font-mono">
              <span>BUFFERS LOADED</span>
              <span className="text-cyan-400 font-bold">{loadingPercent}%</span>
            </div>
          </div>
        </div>
      )}

      {/* 2. Main Scroll Pinned Sequence Wrapper */}
      <div ref={containerRef} className="w-full h-screen relative overflow-hidden">
        {/* Canvas Renderer */}
        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full block object-cover z-0" />

        {/* Phase Overlays */}
        {imagesLoaded && (
          <div className="absolute inset-0 w-full h-full z-10 pointer-events-none">
            
            {/* PHASE 1 OVERLAY (Frames 1-35): Resting Closed Laptop State */}
            <div
              className="absolute left-6 md:left-24 top-1/4 max-w-sm glass-panel rounded-xl p-6 transition-all duration-100 flex flex-col gap-3 pointer-events-auto border-l-2 border-l-cyan-400"
              style={{ opacity: getPhase1Opacity(), transform: `translateY(${Math.max(-40, (1 - getPhase1Opacity()) * -40)}px)` }}
            >
              <div className="flex items-center gap-2">
                <HardDrive className="text-cyan-400 w-5 h-5 animate-pulse" />
                <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-widest">Hardware Mode: Standby</span>
              </div>
              <h2 className="text-2xl font-bold text-white tracking-tight leading-tight m-0">
                Sleek Hardware.<br />Zero Footprint.
              </h2>
              <p className="text-xs text-zinc-400 leading-relaxed m-0">
                A custom fanless carbon workstation engineering complex asset compilation with near silent operation, sitting ready on matte glass.
              </p>
              <div className="flex gap-2 mt-1">
                <span className="text-[9px] font-mono bg-white/5 border border-white/5 text-zinc-400 py-0.5 px-1.5 rounded">Core-X</span>
                <span className="text-[9px] font-mono bg-white/5 border border-white/5 text-zinc-400 py-0.5 px-1.5 rounded">35W Envelope</span>
              </div>
            </div>

            {/* PHASE 2 OVERLAY (Frames 36-85): Active Lid Opening Transition */}
            <div
              className="absolute right-6 md:right-24 bottom-1/4 max-w-sm glass-panel rounded-xl p-6 transition-all duration-100 flex flex-col gap-3 pointer-events-auto border-r-2 border-r-violet-400"
              style={{ opacity: getPhase2Opacity(), transform: `translateY(${Math.max(-40, (1 - getPhase2Opacity()) * 40)}px)` }}
            >
              <div className="flex items-center gap-2">
                <Terminal className="text-violet-400 w-5 h-5" />
                <span className="text-[10px] font-mono text-violet-400 uppercase tracking-widest">Repository Sync Pipeline</span>
              </div>
              <h2 className="text-2xl font-bold text-white tracking-tight leading-tight m-0">
                Establishing<br />Secure Handshake
              </h2>
              <p className="text-xs text-zinc-400 leading-relaxed m-0">
                Initiating handshake sequences to verify cryptographic edge keys. Bundling dynamic styles and setting terminal environments...
              </p>
              
              {/* Fake Log Ticker */}
              <div className="bg-black/50 border border-white/5 rounded p-2.5 font-mono text-[9px] text-zinc-500 overflow-hidden leading-normal">
                <div className="text-violet-400"># connecting edge_router_3...</div>
                <div className="text-zinc-400 animate-pulse"># pull main origin [ok]</div>
                <div># fetch telemetry: metadata (12KB)</div>
              </div>
            </div>

            {/* PHASE 3 OVERLAY (Frames 86-124): Zoom Complete, Reveal Portfolio Dashboard */}
            <div
              className="absolute inset-0 w-full h-full glass-panel-heavy overflow-y-auto px-6 py-12 md:p-12 flex flex-col justify-between pointer-events-auto transition-all duration-300"
              style={{
                opacity: getPhase3Opacity(),
                pointerEvents: getPhase3Opacity() > 0.8 ? 'auto' : 'none',
              }}
            >
              {/* Top Navigation HUD */}
              <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-white/10 pb-6 mb-8 gap-4">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 bg-cyan-500/10 border border-cyan-400/30 rounded-lg">
                    <Command className="w-5 h-5 text-cyan-400 animate-spin-slow" />
                  </div>
                  <div>
                    <h1 className="text-lg font-bold text-white tracking-tight m-0">KARTIK M. RAGHAV</h1>
                    <p className="text-xs text-cyan-400 font-mono m-0 flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
                      SYSTEM ARCHITECT / FULL-STACK DEV
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 items-center">
                  <div className="glass-panel rounded-lg py-1.5 px-3 border border-white/5 flex items-center gap-2 font-mono text-[10px] text-zinc-400">
                    <Network className="w-3.5 h-3.5 text-violet-400" />
                    <span>NODE IPS: <strong className="text-white">192.168.1.48</strong></span>
                  </div>
                  <div className="glass-panel rounded-lg py-1.5 px-3 border border-white/5 flex items-center gap-2 font-mono text-[10px] text-zinc-400">
                    <Activity className="w-3.5 h-3.5 text-pink-400 animate-pulse" />
                    <span>UPTIME: <strong className="text-white">99.98%</strong></span>
                  </div>
                </div>
              </div>

              {/* Main Content Dashboard */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start mb-8">
                {/* Left Side Portfolio Projects (Grid) */}
                <div className="lg:col-span-2 space-y-4">
                  <div className="flex items-center justify-between border-b border-white/5 pb-2">
                    <span className="text-xs font-mono text-zinc-500 uppercase tracking-widest">Active Creative Repositories</span>
                    <span className="text-[10px] text-cyan-400 font-mono">STATUS: HIGHLY ACTIVE</span>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {PROJECTS_DATA.map((proj, idx) => (
                      <div
                        key={idx}
                        className="glass-panel hover:neon-border-cyan rounded-xl p-5 border border-white/5 hover:border-cyan-400/40 hover:bg-cyan-500/[0.02] hover:-translate-y-0.5 transition-all duration-300 flex flex-col justify-between group"
                      >
                        <div>
                          <div className="flex justify-between items-start mb-2">
                            <h3 className="text-md font-bold text-white group-hover:text-cyan-400 transition-colors m-0">{proj.title}</h3>
                            <a href={proj.url} className="text-zinc-500 hover:text-white transition-colors">
                              <ExternalLink className="w-4 h-4" />
                            </a>
                          </div>
                          <p className="text-xs text-zinc-400 leading-normal mb-4 font-sans line-clamp-3">
                            {proj.desc}
                          </p>
                        </div>
                        <div>
                          <div className="flex flex-wrap gap-1.5 mb-3">
                            {proj.tags.map((tag) => (
                              <span key={tag} className="text-[9px] font-mono bg-white/5 text-zinc-400 py-0.5 px-2 rounded-full">
                                {tag}
                              </span>
                            ))}
                          </div>
                          <div className="flex gap-4 text-[10px] font-mono text-zinc-500 pt-2 border-t border-white/5">
                            <span className="flex items-center gap-1"><Code className="w-3 h-3" /> stars: {proj.stars}</span>
                            <span>forks: {proj.forks}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Right Side System diagnostics and logs */}
                <div className="space-y-4">
                  {/* Console logs */}
                  <div className="flex items-center justify-between border-b border-white/5 pb-2">
                    <span className="text-xs font-mono text-zinc-500 uppercase tracking-widest">Hardware Diagnostics</span>
                    <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                  </div>

                  <div className="glass-panel rounded-xl p-5 border border-white/5 flex flex-col gap-4">
                    <div className="space-y-3">
                      <div className="flex justify-between items-center text-xs font-mono text-zinc-400">
                        <span>CPU Thread Load</span>
                        <span className="text-pink-400 font-bold">14.6%</span>
                      </div>
                      <div className="w-full bg-zinc-950 border border-white/5 h-2 rounded-full overflow-hidden">
                        <div className="bg-pink-500 h-full w-[14.6%] shadow-[0_0_10px_rgba(236,72,153,0.5)]" />
                      </div>
                    </div>

                    <div className="space-y-3">
                      <div className="flex justify-between items-center text-xs font-mono text-zinc-400">
                        <span>GPU Compilers VRAM</span>
                        <span className="text-cyan-400 font-bold">4.2 GB / 16 GB</span>
                      </div>
                      <div className="w-full bg-zinc-950 border border-white/5 h-2 rounded-full overflow-hidden">
                        <div className="bg-cyan-500 h-full w-[26.25%] shadow-[0_0_10px_rgba(6,182,212,0.5)]" />
                      </div>
                    </div>

                    <div className="bg-black/60 border border-white/5 rounded-lg p-4 font-mono text-[10px] text-zinc-400 relative">
                      <div className="text-zinc-600 uppercase tracking-wider text-[8px] mb-2 font-bold flex justify-between">
                        <span>CONSOLE PIPELINE</span>
                        <span className="text-zinc-500">LIVE FEED</span>
                      </div>
                      <div className="text-green-400/90 flex gap-2 items-center terminal-glow mb-1">
                        <span className="text-green-600 font-bold">&gt;</span>
                        <span className="break-all">{activeConsoleLog}</span>
                      </div>
                    </div>

                    <button
                      onClick={runDiagnostics}
                      disabled={diagnosticsRunning}
                      className={`w-full py-2.5 px-4 rounded-lg font-mono text-xs font-semibold border transition-all duration-300 ${
                        diagnosticsRunning
                          ? 'bg-zinc-900 border-zinc-800 text-zinc-500 cursor-not-allowed'
                          : 'bg-cyan-500/10 border-cyan-400/40 text-cyan-400 hover:bg-cyan-500/20 hover:border-cyan-400 hover:shadow-[0_0_15px_rgba(6,182,212,0.25)]'
                      }`}
                    >
                      {diagnosticsRunning ? 'RUNNING INTEGRITY CHECK...' : 'RUN CORE DIAGNOSTICS'}
                    </button>
                  </div>

                  {/* Summary Metric Stats */}
                  <div className="glass-panel rounded-xl p-4 border border-white/5 flex items-center justify-between text-center gap-2">
                    <div>
                      <div className="text-sm font-bold text-white">40+</div>
                      <div className="text-[9px] font-mono text-zinc-500 uppercase">REPOS SAVED</div>
                    </div>
                    <div className="h-6 w-px bg-white/10" />
                    <div>
                      <div className="text-sm font-bold text-white">12.5k</div>
                      <div className="text-[9px] font-mono text-zinc-500 uppercase">COMMITS COMPILED</div>
                    </div>
                    <div className="h-6 w-px bg-white/10" />
                    <div>
                      <div className="text-sm font-bold text-white">8+</div>
                      <div className="text-[9px] font-mono text-zinc-500 uppercase">YEARS DESIGNING</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Footer Info */}
              <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row justify-between items-center text-xs font-mono text-zinc-500 gap-4">
                <span>SCROLL UP TO REVIEW HARDWARE OPEN SEQUENCE</span>
                <span className="text-zinc-600">© 2026 KARTIK M. RAGHAV. ALL METRICS TELEMETERED.</span>
              </div>

            </div>

          </div>
        )}
      </div>
    </div>
  );
};
