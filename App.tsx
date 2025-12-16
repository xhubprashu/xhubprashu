import React, { useState, useEffect, useCallback } from 'react';
import { TimerMode, TIMER_CONSTANTS } from './types';
import { TimerDisplay } from './components/TimerDisplay';
import { Controls } from './components/Controls';
import { MStripes, MStripesHorizontal } from './components/MStripes';
import { ArrowRight, Settings2 } from 'lucide-react';

const App: React.FC = () => {
  const [mode, setMode] = useState<TimerMode>(TimerMode.FOCUS);
  const [timeLeft, setTimeLeft] = useState<number>(TIMER_CONSTANTS.FOCUS_DURATION);
  const [isActive, setIsActive] = useState<boolean>(false);

  // Timer tick logic
  useEffect(() => {
    let interval: ReturnType<typeof setInterval> | null = null;

    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setIsActive(false);
      // Optional: Logic for when timer finishes could go here (e.g., auto-switch mode)
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isActive, timeLeft]);

  // Handlers
  const toggleTimer = useCallback(() => {
    setIsActive((prev) => !prev);
  }, []);

  const resetTimer = useCallback(() => {
    setIsActive(false);
    setTimeLeft(mode === TimerMode.FOCUS ? TIMER_CONSTANTS.FOCUS_DURATION : TIMER_CONSTANTS.BREAK_DURATION);
  }, [mode]);

  const switchMode = useCallback((newMode: TimerMode) => {
    setMode(newMode);
    setIsActive(false);
    setTimeLeft(newMode === TimerMode.FOCUS ? TIMER_CONSTANTS.FOCUS_DURATION : TIMER_CONSTANTS.BREAK_DURATION);
  }, []);

  // Calculate progress for a subtle progress bar or background effect
  const totalTime = mode === TimerMode.FOCUS ? TIMER_CONSTANTS.FOCUS_DURATION : TIMER_CONSTANTS.BREAK_DURATION;
  const progressPercent = ((totalTime - timeLeft) / totalTime) * 100;

  return (
    <div className="min-h-screen flex flex-col items-center relative overflow-hidden bg-m-bg text-white selection:bg-m-blue selection:text-white">
      
      {/* Subtle Background Glow */}
      <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-m-cyan via-m-blue to-m-red opacity-${isActive ? '100' : '30'} transition-opacity duration-700`} />
      
      <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] bg-m-blue/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-m-red/5 rounded-full blur-[100px] pointer-events-none" />

      {/* Header */}
      <header className="w-full max-w-2xl px-6 py-8 flex justify-between items-center z-20">
        <div className="flex items-center gap-3">
            <MStripes />
            <h1 className="text-xl font-bold tracking-tight italic">M-FOCUS</h1>
        </div>
        <div className="flex gap-2">
            <button 
                onClick={() => switchMode(TimerMode.FOCUS)}
                className={`text-sm font-semibold px-4 py-2 rounded transition-colors ${mode === TimerMode.FOCUS ? 'text-white bg-m-surface' : 'text-gray-500 hover:text-white'}`}
            >
                SPRINT
            </button>
            <button 
                onClick={() => switchMode(TimerMode.BREAK)}
                className={`text-sm font-semibold px-4 py-2 rounded transition-colors ${mode === TimerMode.BREAK ? 'text-white bg-m-surface' : 'text-gray-500 hover:text-white'}`}
            >
                PIT STOP
            </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col justify-center items-center w-full max-w-2xl px-6 z-20">
        
        {/* Dynamic Border/Progress Ring - Simplified to a bar for modern look */}
        <div className="w-full h-1 bg-gray-900 rounded-full mb-8 overflow-hidden relative">
            <div 
                className={`h-full transition-all duration-1000 ease-linear ${mode === TimerMode.FOCUS ? 'bg-m-blue' : 'bg-m-cyan'}`}
                style={{ width: `${progressPercent}%` }}
            />
        </div>

        <div className="relative">
            <TimerDisplay timeLeft={timeLeft} mode={mode} />
        </div>

        <Controls 
          isActive={isActive} 
          onToggle={toggleTimer} 
          onReset={resetTimer} 
        />
        
        <div className="mt-16 text-center">
             <p className="text-gray-500 text-sm mb-2">PERFORMANCE METRICS</p>
             <div className="flex gap-8 text-sm font-mono text-gray-300">
                <div className="flex flex-col items-center">
                    <span className="text-m-blue font-bold">MODE</span>
                    <span>{mode === TimerMode.FOCUS ? 'SPORT+' : 'COMFORT'}</span>
                </div>
                <div className="flex flex-col items-center">
                    <span className={`font-bold ${isActive ? 'text-green-500' : 'text-m-red'}`}>STATUS</span>
                    <span>{isActive ? 'ACTIVE' : 'IDLE'}</span>
                </div>
             </div>
        </div>

      </main>

      {/* Footer CTA */}
      <footer className="w-full bg-m-surface/50 backdrop-blur-sm border-t border-gray-900 z-30">
        <MStripesHorizontal />
        <div className="max-w-2xl mx-auto px-6 py-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-400 text-sm">
            Optimized for maximum cognitive output.
          </p>
          <a 
            href="https://xhub.odoo.com/contactus" 
            target="_blank" 
            rel="noopener noreferrer"
            className="group flex items-center gap-2 bg-white text-black px-5 py-2.5 rounded-sm font-bold text-sm tracking-wide hover:bg-m-cyan hover:text-black transition-all duration-300"
          >
            WANT A CUSTOM VERSION?
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
      </footer>
    </div>
  );
};

export default App;