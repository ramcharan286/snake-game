/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { MusicPlayer } from './components/MusicPlayer';
import { SnakeGame } from './components/SnakeGame';
import { Music, Gamepad2, Sparkles } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-black text-zinc-100 flex flex-col items-center justify-center p-4 relative overflow-hidden">
      {/* Background Atmosphere */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-fuchsia-900/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-cyan-900/10 blur-[150px] rounded-full" />
        <div className="absolute top-[20%] right-[10%] w-[30%] h-[30%] bg-blue-900/5 blur-[100px] rounded-full" />
        
        {/* Grid Background Effect */}
        <div 
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)`,
            backgroundSize: '40px 40px'
          }}
        />
      </div>

      <main className="relative z-10 w-full max-w-7xl flex flex-col lg:flex-row items-center justify-center gap-12 lg:gap-24">
        {/* Music Player Side */}
        <motion.section 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="order-2 lg:order-1 flex flex-col items-center gap-4"
        >
          <div className="flex items-center gap-2 mb-2 text-fuchsia-500 font-display text-sm tracking-[0.2em] uppercase font-bold">
            <Music size={14} />
            <span>Neural Audio System</span>
          </div>
          <MusicPlayer />
        </motion.section>

        {/* Game Center */}
        <motion.section 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "circOut" }}
          className="order-1 lg:order-2"
        >
          <div className="flex items-center justify-center gap-2 mb-6 text-cyan-500 font-display text-sm tracking-[0.2em] uppercase font-bold">
            <Gamepad2 size={16} />
            <span>Cyber Snake Engine</span>
            <Sparkles size={14} className="animate-pulse" />
          </div>
          <SnakeGame />
        </motion.section>
      </main>

      {/* Decorative footer elements */}
      <div className="absolute bottom-8 left-8 hidden xl:block">
        <div className="flex flex-col gap-1 text-[10px] font-mono text-zinc-700 uppercase tracking-widest">
          <span>System Version: 2.3.1</span>
          <span>Latent: Stable</span>
        </div>
      </div>

      <div className="absolute bottom-8 right-8 hidden xl:block">
        <div className="flex items-center gap-4">
          <div className="flex flex-col items-end gap-1 text-[10px] font-mono text-zinc-700 uppercase tracking-widest">
            <span>Audio: Synchronized</span>
            <span>Simulation: Active</span>
          </div>
          <div className="h-8 w-[1px] bg-zinc-800" />
          <div className="text-[10px] font-mono text-fuchsia-500 animate-pulse">
            CONNECTED
          </div>
        </div>
      </div>
    </div>
  );
}
