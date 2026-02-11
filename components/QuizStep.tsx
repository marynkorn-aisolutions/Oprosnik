
import React from 'react';

interface QuizStepProps {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}

const QuizStep: React.FC<QuizStepProps> = ({ title, subtitle, children }) => {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 w-full max-w-2xl mx-auto">
      <div className="text-center mb-10">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 gradient-text">{title}</h2>
        {subtitle && <p className="text-slate-400 text-lg">{subtitle}</p>}
      </div>
      <div className="space-y-6">
        {children}
      </div>
    </div>
  );
};

export default QuizStep;
