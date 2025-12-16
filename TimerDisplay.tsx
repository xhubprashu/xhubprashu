import React from 'react';
import { TimerMode } from '../types';

interface TimerDisplayProps {
  timeLeft: number;
  mode: TimerMode;
}

const formatTime = (seconds: number): string => {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
};

export const TimerDisplay: React.FC<TimerDisplayProps> = ({ timeLeft, mode }) => {
  // Determine accent color based on mode
  const accentColor = mode === TimerMode.FOCUS ? 'text-white' : 'text-m-cyan';
  const labelColor = mode === TimerMode.FOCUS ? 'text-m-blue' : 'text-m-cyan';
  
  return (
    <div className="relative z-10 text-center py-10">
      <div className={`font-mono text-[6rem] md:text-[9rem] leading-none tracking-tighter font-bold ${accentColor} drop-shadow-2xl`}>
        {formatTime(timeLeft)}
      </div>
      <div className={`text-sm tracking-[0.3em] font-bold uppercase mt-4 ${labelColor}`}>
        {mode === TimerMode.FOCUS ? 'Focus Session' : 'Rest & Recovery'}
      </div>
    </div>
  );
};