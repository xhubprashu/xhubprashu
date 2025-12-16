import React from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';

interface ControlsProps {
  isActive: boolean;
  onToggle: () => void;
  onReset: () => void;
}

export const Controls: React.FC<ControlsProps> = ({ isActive, onToggle, onReset }) => {
  return (
    <div className="flex items-center justify-center gap-6 mt-8">
      <button
        onClick={onReset}
        className="p-4 rounded-full bg-m-surface hover:bg-gray-800 text-gray-400 hover:text-white transition-all duration-300 border border-transparent hover:border-gray-700"
        aria-label="Reset Timer"
      >
        <RotateCcw size={24} />
      </button>

      <button
        onClick={onToggle}
        className={`
          group relative flex items-center justify-center w-20 h-20 rounded-full 
          transition-all duration-300 shadow-lg transform active:scale-95
          ${isActive 
            ? 'bg-m-surface border-2 border-m-red text-m-red hover:bg-m-red hover:text-white' 
            : 'bg-white text-black hover:bg-gray-200 border-2 border-white'}
        `}
        aria-label={isActive ? "Pause Timer" : "Start Timer"}
      >
        {isActive ? (
          <Pause size={32} fill="currentColor" />
        ) : (
          <Play size={32} fill="currentColor" className="ml-1" />
        )}
      </button>
    </div>
  );
};