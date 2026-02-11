
import React from 'react';
import { IconMap } from '../constants';

interface OptionCardProps {
  id: string;
  label: string;
  description?: string;
  iconName?: string;
  isSelected: boolean;
  onToggle: (id: string) => void;
  type: 'single' | 'multi';
}

const OptionCard: React.FC<OptionCardProps> = ({ 
  id, 
  label, 
  description, 
  iconName, 
  isSelected, 
  onToggle,
  type 
}) => {
  return (
    <button
      onClick={() => onToggle(id)}
      className={`relative flex flex-col items-start p-5 rounded-2xl transition-all duration-300 text-left border ${
        isSelected 
          ? 'bg-blue-600/20 border-blue-500 shadow-[0_0_20px_rgba(59,130,246,0.2)]' 
          : 'bg-slate-800/50 border-white/5 hover:border-white/20'
      }`}
    >
      <div className="flex w-full items-start justify-between mb-3">
        <div className={`p-3 rounded-xl ${isSelected ? 'bg-blue-500 text-white' : 'bg-slate-700 text-slate-400'}`}>
          {iconName && IconMap[iconName]}
        </div>
        <div className={`w-5 h-5 rounded-full border flex items-center justify-center ${
          isSelected ? 'border-blue-500 bg-blue-500' : 'border-slate-600'
        }`}>
          {isSelected && <div className="w-2 h-2 bg-white rounded-full" />}
        </div>
      </div>
      <h3 className="font-semibold text-lg text-white mb-1">{label}</h3>
      {description && <p className="text-sm text-slate-400 leading-relaxed">{description}</p>}
    </button>
  );
};

export default OptionCard;
