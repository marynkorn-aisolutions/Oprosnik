
import React from 'react';

interface ProgressBarProps {
  current: number;
  total: number;
}

const ProgressBar: React.FC<ProgressBarProps> = ({ current, total }) => {
  const percentage = Math.round((current / total) * 100);
  
  return (
    <div className="fixed top-0 left-0 w-full z-50 p-4">
      <div className="max-w-4xl mx-auto flex items-center gap-4">
        <div className="flex-1 h-1.5 bg-slate-800 rounded-full overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-500 ease-out"
            style={{ width: `${percentage}%` }}
          />
        </div>
        <span className="text-xs font-medium text-slate-400 tabular-nums">
          {current} / {total}
        </span>
      </div>
    </div>
  );
};

export default ProgressBar;
