import React, { useState } from 'react';
import { Settings, Play, Image as ImageIcon, Video, Folder, Terminal, Copy, Check } from 'lucide-react';

interface Step {
  num: string;
  title: string;
  desc: string;
  icon: React.ReactNode;
}

export const VideoGenerationGuide: React.FC = () => {
  const [videoFile, setVideoFile] = useState('input_sequence.mp4');
  const [frameRate, setFrameRate] = useState('30');
  const [padding, setPadding] = useState('3');
  const [copied, setCopied] = useState(false);

  // Generate ffmpeg command dynamically
  const generateFFmpeg = () => {
    return `ffmpeg -i ${videoFile} -vf "fps=${frameRate},scale=1920:-1" -q:v 2 frames/frame_%0${padding}d.jpg`;
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(generateFFmpeg());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy', err);
    }
  };

  const steps: Step[] = [
    {
      num: '01',
      title: 'Generate Keyframes',
      desc: 'Use Midjourney or Stable Diffusion to render the Start Frame (Laptop sitting closed on table) and End Frame (Zoomed deeply into a high-res glowing screen interface). Keep seed details matched.',
      icon: <ImageIcon className="w-5 h-5 text-cyan-400" />
    },
    {
      num: '02',
      title: 'AI Video Interpolation',
      desc: 'Upload the start and end images to Luma Dream Machine, Kling AI, or Runway Gen-3. Set the duration to 4 seconds, and request a camera-zoom animation into the display canvas.',
      icon: <Video className="w-5 h-5 text-violet-400" />
    },
    {
      num: '03',
      title: 'Slice to Images',
      desc: 'Export the 4-second MP4 video file from the platform. Use our custom ffmpeg tool below to compile the video into exactly 120-124 high-resolution JPEG frames.',
      icon: <Settings className="w-5 h-5 text-pink-400" />
    },
    {
      num: '04',
      title: 'Asset Mount',
      desc: 'Place the sliced images into your public/frames folder of this React repository. The preloader will automatically buffer them to memory on page load.',
      icon: <Folder className="w-5 h-5 text-green-400" />
    }
  ];

  return (
    <div className="w-full max-w-5xl mx-auto glass-panel rounded-2xl p-6 md:p-8 neon-border-purple relative overflow-hidden my-12">
      {/* Background Glow */}
      <div className="absolute top-0 left-0 w-80 h-80 bg-violet-500/5 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-pink-500/5 rounded-full blur-3xl -z-10" />

      <div className="flex items-center gap-3 mb-6 border-b border-white/10 pb-4">
        <Play className="text-violet-400 w-6 h-6 animate-pulse" />
        <div>
          <h2 className="text-xl font-bold tracking-tight text-white m-0">Asset Generation Pipeline</h2>
          <p className="text-xs text-zinc-400">Step-by-step workflow to render and prepare scroll sequence frames.</p>
        </div>
      </div>

      {/* Horizontal Steps */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
        {steps.map((step) => (
          <div key={step.num} className="bg-black/30 border border-white/5 rounded-xl p-5 hover:border-white/10 transition-all duration-300">
            <div className="flex justify-between items-center mb-4">
              <span className="text-2xl font-bold font-mono text-zinc-600">{step.num}</span>
              <div className="p-2 bg-white/5 rounded-lg border border-white/5">{step.icon}</div>
            </div>
            <h3 className="text-sm font-bold text-white mb-2">{step.title}</h3>
            <p className="text-xs text-zinc-400 leading-relaxed">{step.desc}</p>
          </div>
        ))}
      </div>

      {/* FFmpeg Configuration Panel */}
      <div className="border border-white/10 rounded-xl bg-black/40 p-6">
        <div className="flex items-center gap-2 mb-4">
          <Terminal className="text-pink-400 w-4 h-4" />
          <h3 className="text-sm font-bold text-white font-mono uppercase tracking-wide">Interactive FFmpeg Builder</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <div className="space-y-2">
            <label className="text-xs text-zinc-400 font-mono">Input Video File</label>
            <input
              type="text"
              value={videoFile}
              onChange={(e) => setVideoFile(e.target.value)}
              className="w-full bg-black/50 border border-white/10 rounded-lg p-2.5 text-sm font-mono text-zinc-200 focus:outline-none focus:border-violet-400 transition-colors"
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs text-zinc-400 font-mono">Target Frame Rate (fps)</label>
            <select
              value={frameRate}
              onChange={(e) => setFrameRate(e.target.value)}
              className="w-full bg-black/50 border border-white/10 rounded-lg p-2.5 text-sm font-mono text-zinc-200 focus:outline-none focus:border-violet-400 transition-colors"
            >
              <option value="24">24 fps (Cinematic)</option>
              <option value="30">30 fps (Standard)</option>
              <option value="60">60 fps (Ultra-Smooth)</option>
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-xs text-zinc-400 font-mono">File Index Padding</label>
            <select
              value={padding}
              onChange={(e) => setPadding(e.target.value)}
              className="w-full bg-black/50 border border-white/10 rounded-lg p-2.5 text-sm font-mono text-zinc-200 focus:outline-none focus:border-violet-400 transition-colors"
            >
              <option value="3">3 Digits (frame_001.jpg)</option>
              <option value="4">4 Digits (frame_0001.jpg)</option>
            </select>
          </div>
        </div>

        <div className="bg-zinc-950/80 rounded-lg p-4 border border-white/5 relative">
          <div className="flex justify-between items-center mb-2">
            <span className="text-[10px] text-zinc-500 font-mono uppercase tracking-widest">Execute in terminal</span>
            <button
              onClick={handleCopy}
              className={`flex items-center gap-2 text-xs py-1.5 px-3 rounded transition-all font-mono ${
                copied
                  ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                  : 'bg-white/5 hover:bg-white/10 text-zinc-300 border border-white/10'
              }`}
            >
              {copied ? (
                <>
                  <Check className="w-3 h-3" /> COPIED Command
                </>
              ) : (
                <>
                  <Copy className="w-3 h-3" /> COPY CLI
                </>
              )}
            </button>
          </div>
          <code className="text-xs font-mono text-pink-400 select-all block break-words whitespace-pre-wrap pr-16 leading-relaxed">
            {generateFFmpeg()}
          </code>
        </div>
      </div>
    </div>
  );
};
