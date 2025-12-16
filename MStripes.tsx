import React from 'react';

export const MStripes: React.FC<{ className?: string }> = ({ className = '' }) => {
  return (
    <div className={`flex items-center space-x-0 skew-x-[-15deg] ${className}`}>
      <div className="w-3 h-8 bg-m-cyan"></div>
      <div className="w-3 h-8 bg-m-blue"></div>
      <div className="w-3 h-8 bg-m-red"></div>
    </div>
  );
};

export const MStripesHorizontal: React.FC<{ className?: string }> = ({ className = '' }) => {
    return (
      <div className={`flex w-full h-1 ${className}`}>
        <div className="flex-1 bg-m-cyan"></div>
        <div className="flex-1 bg-m-blue"></div>
        <div className="flex-1 bg-m-red"></div>
      </div>
    );
  };