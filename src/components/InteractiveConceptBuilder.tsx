import React, { useState } from 'react';
import { Copy, Check, Terminal, Cpu, Database, Eye } from 'lucide-react';

interface PresetOption {
  id: string;
  name: string;
  description: string;
  value: string;
}

const TABLE_MATERIALS: PresetOption[] = [
  { id: 'obsidian', name: 'Dark Obsidian Glass', description: 'Deep glossy black reflecting subtle ambient light', value: 'a high-end workstation sitting on a dark obsidian glass tabletop, sleek glossy black reflection, dark atmospheric studio lighting' },
  { id: 'titanium', name: 'Brushed Titanium', description: 'Industrial matte metal with linear grain textures', value: 'a high-end workstation sitting on a brushed titanium metal desk, fine metal grain details, industrial matte texture, tech lab setting' },
  { id: 'carbon', name: 'Matte Carbon Fiber', description: 'Woven carbon textures highlighting ultra-modern tech', value: 'a high-end workstation sitting on a matte carbon fiber surface, woven composite texture, modern workspace' },
  { id: 'oak', name: 'Reclaimed Dark Oak', description: 'Organic rustic wood contrasting clean electronics', value: 'a high-end workstation sitting on a dark charred oak wooden table, deep wood grain contrast, warm organic accent, warm moody studio lighting' },
];

const LAPTOP_STYLES: PresetOption[] = [
  { id: 'minimalist', name: 'Minimalist Stealth', description: 'Clean seamless aluminum chassis with zero logos', value: 'sleek minimalist aluminum dark gray laptop, clean lines, seamless screen bezel, premium ultrabook style' },
  { id: 'cyberpunk', name: 'Cyberpunk Holographic', description: 'Exposed wiring, heat-sinks, and neon copper piping', value: 'cyberpunk military-grade laptop chassis, exposed heat-sinks, custom neon led channels, carbon fiber plating, glowing copper accents' },
  { id: 'vaporwave', name: 'Vaporwave Synth', description: 'Retro-futuristic pink and cyan anodized alloy casing', value: 'retro-futuristic anodized aluminum alloy laptop, glowing dual-tone pastel colors, synthwave vibe, diagonal ventilation grills' },
  { id: 'brutalist', name: 'Brutalist Industrial', description: 'Thick, sharp-edged angular steel casing', value: 'heavy brutalist industrial laptop case, heavy-duty metal rivets, angular geometry, military rugged design, raw steel color' },
];

const SCREEN_LAYOUTS: PresetOption[] = [
  { id: 'network', name: 'Live Network Matrix', description: 'Glowing map lines representing distributed cluster nodes', value: 'displaying a complex live global network distribution map with glowing node connection points, edge telemetry charts, and analytics logs' },
  { id: 'quantum', name: 'Quantum Code Compiler', description: 'Scrolling syntax blocks and system performance widgets', value: 'displaying glowing code syntax blocks scrolling rapidly, a compiler status dashboard, CPU core load graph overlays, and system debug diagnostics' },
  { id: 'hud', name: 'Cyber Defense HUD', description: 'Radar sweeps, warning indicators, and status metrics', value: 'displaying a military cyber security warning HUD, rotating 3D firewall rings, real-time threat maps, and critical status alert tickers' },
  { id: 'mesh', name: '3D Generative Mesh', description: 'Rotating vector wireframes and point cloud models', value: 'displaying a rotating 3D vector point cloud topographic mesh, parametric terrain charts, mathematical equation overlays, and fluid simulation telemetry' },
];

export const InteractiveConceptBuilder: React.FC = () => {
  const [table, setTable] = useState(TABLE_MATERIALS[0]);
  const [laptop, setLaptop] = useState(LAPTOP_STYLES[0]);
  const [screen, setScreen] = useState(SCREEN_LAYOUTS[0]);
  const [copied, setCopied] = useState(false);

  // Compile final Midjourney prompt
  const generatePrompt = () => {
    return `Cinematic commercial shot, ${laptop.value}, open screen ${screen.value}, sitting on ${table.value}. Photorealistic, high-fidelity 8k resolution, ray traced lighting, sharp focus, octane render, depth of field, neon lighting, dark environment, technological aesthetic --ar 16:9 --style raw --v 6.0`;
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(generatePrompt());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy', err);
    }
  };

  return (
    <div className="w-full max-w-5xl mx-auto glass-panel rounded-2xl p-6 md:p-8 neon-border-cyan scanline relative overflow-hidden my-12">
      {/* Background Glow */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-cyan-500/5 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-violet-500/5 rounded-full blur-3xl -z-10" />

      <div className="flex items-center gap-3 mb-6 border-b border-white/10 pb-4">
        <Terminal className="text-cyan-400 w-6 h-6 animate-pulse" />
        <div>
          <h2 className="text-xl font-bold tracking-tight text-white m-0">Interactive Prompt Workspace</h2>
          <p className="text-xs text-zinc-400">Generate fine-tuned Midjourney prompts to render sequence assets.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Table Material Select */}
        <div className="space-y-3">
          <label className="flex items-center gap-2 text-sm font-semibold text-zinc-300">
            <Database className="w-4 h-4 text-violet-400" /> Table Material
          </label>
          <div className="grid grid-cols-1 gap-2">
            {TABLE_MATERIALS.map((option) => (
              <button
                key={option.id}
                onClick={() => setTable(option)}
                className={`text-left p-3 rounded-lg border text-sm transition-all duration-300 ${
                  table.id === option.id
                    ? 'bg-cyan-500/10 border-cyan-400 text-white font-medium'
                    : 'bg-black/30 border-white/5 text-zinc-400 hover:border-white/20 hover:text-zinc-200'
                }`}
              >
                <div className="font-semibold">{option.name}</div>
                <div className="text-xs opacity-80 mt-1">{option.description}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Laptop Chassis Select */}
        <div className="space-y-3">
          <label className="flex items-center gap-2 text-sm font-semibold text-zinc-300">
            <Cpu className="w-4 h-4 text-pink-400" /> Laptop Chassis
          </label>
          <div className="grid grid-cols-1 gap-2">
            {LAPTOP_STYLES.map((option) => (
              <button
                key={option.id}
                onClick={() => setLaptop(option)}
                className={`text-left p-3 rounded-lg border text-sm transition-all duration-300 ${
                  laptop.id === option.id
                    ? 'bg-pink-500/10 border-pink-400 text-white font-medium'
                    : 'bg-black/30 border-white/5 text-zinc-400 hover:border-white/20 hover:text-zinc-200'
                }`}
              >
                <div className="font-semibold">{option.name}</div>
                <div className="text-xs opacity-80 mt-1">{option.description}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Screen Layout Select */}
        <div className="space-y-3">
          <label className="flex items-center gap-2 text-sm font-semibold text-zinc-300">
            <Eye className="w-4 h-4 text-cyan-400" /> Display Content
          </label>
          <div className="grid grid-cols-1 gap-2">
            {SCREEN_LAYOUTS.map((option) => (
              <button
                key={option.id}
                onClick={() => setScreen(option)}
                className={`text-left p-3 rounded-lg border text-sm transition-all duration-300 ${
                  screen.id === option.id
                    ? 'bg-violet-500/10 border-violet-400 text-white font-medium'
                    : 'bg-black/30 border-white/5 text-zinc-400 hover:border-white/20 hover:text-zinc-200'
                }`}
              >
                <div className="font-semibold">{option.name}</div>
                <div className="text-xs opacity-80 mt-1">{option.description}</div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Output Prompt Container */}
      <div className="bg-black/60 rounded-xl p-5 border border-white/10 relative">
        <div className="flex justify-between items-center mb-3">
          <span className="text-xs text-zinc-500 uppercase tracking-widest font-mono">Midjourney Prompt Output</span>
          <button
            onClick={handleCopy}
            className={`flex items-center gap-2 text-xs py-1.5 px-3 rounded-md transition-all font-mono ${
              copied
                ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                : 'bg-white/5 hover:bg-white/10 text-zinc-300 border border-white/10'
            }`}
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5" /> COPIED TO CLIPBOARD
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" /> COPY PROMPT
              </>
            )}
          </button>
        </div>
        <p className="text-sm font-mono text-zinc-200 leading-relaxed pr-2 select-all whitespace-pre-wrap break-words">
          {generatePrompt()}
        </p>
      </div>

      {/* Mini Tips */}
      <div className="mt-4 flex gap-4 text-xs text-zinc-500 font-mono">
        <div><strong className="text-cyan-400">Pro-Tip 1:</strong> Use the same seed in Midjourney to maintain design integrity across image angles.</div>
        <div><strong className="text-violet-400">Pro-Tip 2:</strong> Set Aspect Ratio to `--ar 16:9` for standard video generation.</div>
      </div>
    </div>
  );
};
