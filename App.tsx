
import React, { useState } from 'react';
import { 
  MATURITY_LEVELS, 
  RESOURCES, 
  CORE_NEEDS, 
  EXISTING_MECHANISMS, 
  INTELLIGENCE_MODELS,
  PLATFORMS,
  IconMap
} from './constants';
import { QuizData } from './types';
import QuizStep from './components/QuizStep';
import OptionCard from './components/OptionCard';
import ProgressBar from './components/ProgressBar';
import { ChevronRight, ChevronLeft, Copy, Check, Send, Zap, FastForward, Blocks, Target } from 'lucide-react';

const CrosshairFace = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    {/* The Square Frame */}
    <rect x="20" y="20" width="160" height="160" stroke="currentColor" strokeWidth="2" strokeOpacity="0.3" />
    
    {/* Crosshair Lines */}
    <line x1="100" y1="10" x2="100" y2="190" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" strokeOpacity="0.4" />
    <line x1="10" y1="100" x2="190" y2="100" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" strokeOpacity="0.4" />
    
    {/* Target Circles */}
    <circle cx="100" cy="100" r="10" stroke="currentColor" strokeWidth="1" strokeOpacity="0.2" />
    
    {/* Eyes */}
    <circle cx="75" cy="85" r="4" fill="currentColor" />
    <circle cx="125" cy="85" r="4" fill="currentColor" />
    
    {/* Gloomy Smile / Sad Mouth Combination */}
    {/* A path that looks like a heavy, melancholic smile */}
    <path 
      d="M 70 135 Q 100 120 130 135" 
      stroke="currentColor" 
      strokeWidth="4" 
      fill="none" 
      strokeLinecap="round" 
      className="opacity-80"
    />
    <path 
      d="M 70 135 Q 65 138 62 135" 
      stroke="currentColor" 
      strokeWidth="2" 
      fill="none" 
      strokeLinecap="round" 
    />
    <path 
      d="M 130 135 Q 135 138 138 135" 
      stroke="currentColor" 
      strokeWidth="2" 
      fill="none" 
      strokeLinecap="round" 
    />
  </svg>
);

const App: React.FC = () => {
  const [step, setStep] = useState(0);
  const [copied, setCopied] = useState(false);
  const [quizData, setQuizData] = useState<QuizData>({
    projectName: '',
    objective: '',
    projectType: [],
    intelligenceType: '',
    dataSources: [], 
    platforms: [],
    integrations: [], 
    expectedScale: '',
    securityRequirements: [],
    budget: '',
    timeline: '',
    clientName: '',
    clientContact: '',
    details: ''
  });

  const totalSteps = 10;

  const nextStep = () => setStep(prev => Math.min(prev + 1, totalSteps));
  const prevStep = () => setStep(prev => Math.max(prev - 1, 0));

  const updateField = <K extends keyof QuizData>(field: K, value: QuizData[K]) => {
    setQuizData(prev => ({ ...prev, [field]: value }));
  };

  const toggleArrayItem = (field: keyof QuizData, item: string) => {
    const current = quizData[field] as string[];
    const updated = current.includes(item)
      ? current.filter(i => i !== item)
      : [...current, item];
    updateField(field, updated as any);
  };

  const copyToClipboard = () => {
    const text = `
🏛️ АУДИТ ПРОЕКТА: ${quizData.projectName.toUpperCase()}
========================================

1. ТЕКУЩАЯ СИТУАЦИЯ
- Уровень зрелости: ${quizData.intelligenceType}

2. РЕСУРСЫ В НАЛИЧИИ
- Активы: ${quizData.dataSources.join(', ')}

3. ОСНОВНЫЕ ПОТРЕБНОСТИ
- Задачи: ${quizData.projectType.join(', ')}

4. ТЕКУЩИЕ ИНСТРУМЕНТЫ
- Используется: ${quizData.integrations.join(', ')}

ПАРАМЕТРЫ РЕШЕНИЯ
- Выбранный подход: ${quizData.expectedScale}
- Платформы: ${quizData.platforms.join(', ')}
- Бюджет: ${quizData.budget}
- Сроки: ${quizData.timeline}

КОНТАКТЫ
- Имя: ${quizData.clientName}
- Связь: ${quizData.clientContact}
- Комментарий: ${quizData.details || '-'}
    `.trim();
    
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const renderStep = () => {
    switch (step) {
      case 0:
        return (
          <QuizStep title="AI-стратегия и No-Code внедрение" subtitle="Автоматизируем ваш бизнес без написания кода">
            <div className="glass-card rounded-3xl p-8 md:p-12 mb-8 relative overflow-hidden border border-white/5 shadow-2xl">
              <div className="absolute -top-12 -right-12 w-64 h-64 text-blue-500/10 pointer-events-none rotate-12">
                <CrosshairFace className="w-full h-full" />
              </div>
              
              <div className="relative z-10 flex flex-col md:flex-row gap-8 items-start">
                <div className="w-32 h-32 md:w-40 md:h-40 flex-shrink-0 bg-slate-900/80 rounded-2xl border border-white/10 p-4 shadow-inner">
                   <CrosshairFace className="w-full h-full text-blue-400 opacity-90" />
                </div>
                
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 text-[10px] font-bold uppercase tracking-[0.2em] border border-blue-500/20">
                      No-Code / Low-Code Consultant
                    </span>
                  </div>
                  <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">Честный взгляд на автоматизацию</h3>
                  <p className="text-slate-400 text-base md:text-lg leading-relaxed mb-8">
                    Я не технический бэкенд-разработчик и не пишу код. Моя сила — в знании инструментов, которые позволяют собирать мощные ИИ-решения быстро и эффективно. Я фокусируюсь на вашей бизнес-логике и реальных потребностях, используя No-Code и Low-Code стек. Это позволяет запускать проекты в разы быстрее традиционной разработки, сохраняя гибкость и прозрачность.
                  </p>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 border-t border-white/5 pt-8">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-blue-400 font-bold text-sm"><Zap size={14}/> Speed</div>
                      <p className="text-[11px] text-slate-500 uppercase font-medium">Запуск за 7-14 дней</p>
                    </div>
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-purple-400 font-bold text-sm"><Blocks size={14}/> Agility</div>
                      <p className="text-[11px] text-slate-500 uppercase font-medium">Легкая смена логики</p>
                    </div>
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm"><Target size={14}/> Result</div>
                      <p className="text-[11px] text-slate-500 uppercase font-medium">Без переплат за бэкенд</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Название проекта</label>
                <input 
                  type="text"
                  placeholder="Ваша компания или идея"
                  className="w-full bg-[#0a0f1a] border border-white/10 rounded-2xl px-6 py-5 text-white focus:ring-1 focus:ring-blue-500/50 outline-none transition-all placeholder:text-slate-700 font-medium shadow-lg"
                  value={quizData.projectName}
                  onChange={(e) => updateField('projectName', e.target.value)}
                />
              </div>
            </div>

            <button 
              onClick={nextStep}
              disabled={!quizData.projectName}
              className="w-full mt-10 bg-white text-slate-950 hover:bg-slate-100 disabled:opacity-20 font-black py-6 px-8 rounded-2xl transition-all flex items-center justify-center gap-3 group shadow-xl uppercase tracking-widest text-sm"
            >
              Перейти к аудиту
              <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </QuizStep>
        );

      case 1:
        return (
          <QuizStep title="01. Уровень готовности" subtitle="На каком этапе цифровизации находится ваш бизнес сейчас?">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {MATURITY_LEVELS.map(opt => (
                <OptionCard 
                  key={opt.id}
                  {...opt}
                  type="single"
                  isSelected={quizData.intelligenceType === opt.label}
                  onToggle={() => updateField('intelligenceType', opt.label)}
                />
              ))}
            </div>
          </QuizStep>
        );

      case 2:
        return (
          <QuizStep title="02. Ресурсы" subtitle="Что мы можем использовать для создания решения уже сегодня?">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {RESOURCES.map(opt => (
                <OptionCard 
                  key={opt.id}
                  {...opt}
                  iconName={opt.icon}
                  type="multi"
                  isSelected={quizData.dataSources.includes(opt.label)}
                  onToggle={() => toggleArrayItem('dataSources', opt.label)}
                />
              ))}
            </div>
          </QuizStep>
        );

      case 3:
        return (
          <QuizStep title="03. Потребности" subtitle="Какую ключевую проблему мы будем закрывать в первую очередь?">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {CORE_NEEDS.map(opt => (
                <OptionCard 
                  key={opt.id}
                  {...opt}
                  iconName={opt.icon}
                  type="multi"
                  isSelected={quizData.projectType.includes(opt.label)}
                  onToggle={() => toggleArrayItem('projectType', opt.label)}
                />
              ))}
            </div>
          </QuizStep>
        );

      case 4:
        return (
          <QuizStep title="04. Инструменты" subtitle="Как этот процесс организован у вас на данный момент?">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {EXISTING_MECHANISMS.map(opt => (
                <OptionCard 
                  key={opt.id}
                  {...opt}
                  iconName={opt.icon}
                  type="multi"
                  isSelected={quizData.integrations.includes(opt.label)}
                  onToggle={() => toggleArrayItem('integrations', opt.label)}
                />
              ))}
            </div>
          </QuizStep>
        );

      case 5:
        return (
          <QuizStep title="Вектор развития" subtitle="Выберите тип ИИ-архитектуры для вашего проекта">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {INTELLIGENCE_MODELS.map(opt => (
                <OptionCard 
                  key={opt.id}
                  {...opt}
                  type="single"
                  isSelected={quizData.expectedScale === opt.label}
                  onToggle={() => updateField('expectedScale', opt.label)}
                />
              ))}
            </div>
          </QuizStep>
        );

      case 6:
        return (
          <QuizStep title="Каналы связи" subtitle="Где ваши клиенты или сотрудники будут работать с ИИ?">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {PLATFORMS.map(opt => (
                <OptionCard 
                  key={opt.id}
                  {...opt}
                  iconName={opt.icon}
                  type="multi"
                  isSelected={quizData.platforms.includes(opt.label)}
                  onToggle={() => toggleArrayItem('platforms', opt.label)}
                />
              ))}
            </div>
          </QuizStep>
        );

      case 7:
        return (
          <QuizStep title="Ресурсы проекта" subtitle="Бюджет и временные рамки реализации">
            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Планируемый бюджет</label>
                <select 
                  className="w-full bg-[#0a0f1a] border border-white/10 rounded-2xl px-6 py-5 text-white focus:ring-1 focus:ring-blue-500/50 outline-none shadow-lg appearance-none"
                  value={quizData.budget}
                  onChange={(e) => updateField('budget', e.target.value)}
                >
                  <option value="">Не выбрано</option>
                  <option value="Start ($500 - $1.5k)">Start ($500 - $1.5k)</option>
                  <option value="Growth ($1.5k - $5k)">Growth ($1.5k - $5k)</option>
                  <option value="Enterprise ($5k+)">Enterprise ($5k+)</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Сроки внедрения</label>
                <select 
                  className="w-full bg-[#0a0f1a] border border-white/10 rounded-2xl px-6 py-5 text-white focus:ring-1 focus:ring-blue-500/50 outline-none shadow-lg appearance-none"
                  value={quizData.timeline}
                  onChange={(e) => updateField('timeline', e.target.value)}
                >
                  <option value="">Не выбрано</option>
                  <option value="ASAP (до 2 недель)">ASAP (до 2 недель)</option>
                  <option value="Standard (3-5 недель)">Standard (3-5 недель)</option>
                  <option value="Flexible (2+ месяца)">Flexible (2+ месяца)</option>
                </select>
              </div>
            </div>
          </QuizStep>
        );

      case 8:
        return (
          <QuizStep title="Контакты" subtitle="Для получения детального предложения">
            <div className="space-y-4">
              <input 
                type="text"
                placeholder="Как к вам обращаться?"
                className="w-full bg-[#0a0f1a] border border-white/10 rounded-2xl px-6 py-5 text-white outline-none focus:ring-1 focus:ring-blue-500/50 shadow-lg"
                value={quizData.clientName}
                onChange={(e) => updateField('clientName', e.target.value)}
              />
              <input 
                type="text"
                placeholder="Telegram / Телефон / Email"
                className="w-full bg-[#0a0f1a] border border-white/10 rounded-2xl px-6 py-5 text-white outline-none focus:ring-1 focus:ring-blue-500/50 shadow-lg"
                value={quizData.clientContact}
                onChange={(e) => updateField('clientContact', e.target.value)}
              />
              <textarea 
                placeholder="Любые дополнительные мысли или важные детали..."
                rows={4}
                className="w-full bg-[#0a0f1a] border border-white/10 rounded-2xl px-6 py-5 text-white outline-none focus:ring-1 focus:ring-blue-500/50 shadow-lg"
                value={quizData.details}
                onChange={(e) => updateField('details', e.target.value)}
              />
            </div>
          </QuizStep>
        );

      case 9:
        return (
          <QuizStep title="Аудит завершен" subtitle="Техническая карта для No-Code внедрения готова">
            <div className="glass-card rounded-3xl p-8 md:p-12 space-y-6 text-sm border border-blue-500/20 shadow-2xl relative overflow-hidden">
               <div className="absolute -bottom-10 -left-10 w-48 h-48 text-blue-500/5 pointer-events-none -rotate-12">
                <CrosshairFace className="w-full h-full" />
              </div>
              <div className="flex items-center justify-between border-b border-white/5 pb-6 mb-2">
                <div>
                  <h4 className="text-blue-400 font-black text-2xl tracking-tighter">SPEC-2025-V1</h4>
                  <p className="text-slate-500 text-[10px] font-bold uppercase tracking-widest">No-Code Architecture Map</p>
                </div>
                <div className="text-right">
                  <span className="bg-blue-500/10 text-blue-400 px-4 py-1.5 rounded-full text-[10px] font-black border border-blue-500/20">READY</span>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10">
                <div className="space-y-4">
                  <div>
                    <p className="text-slate-600 text-[10px] font-black uppercase tracking-widest mb-1">Project Name</p>
                    <p className="text-white text-base font-semibold">{quizData.projectName}</p>
                  </div>
                  <div>
                    <p className="text-slate-600 text-[10px] font-black uppercase tracking-widest mb-1">Current Scale</p>
                    <p className="text-white text-base font-semibold">{quizData.intelligenceType}</p>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <p className="text-slate-600 text-[10px] font-black uppercase tracking-widest mb-1">Target Approach</p>
                    <p className="text-white text-base font-semibold">{quizData.expectedScale}</p>
                  </div>
                  <div>
                    <p className="text-slate-600 text-[10px] font-black uppercase tracking-widest mb-1">Timeline Goal</p>
                    <p className="text-white text-base font-semibold">{quizData.timeline}</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-10">
              <button 
                onClick={copyToClipboard}
                className={`flex items-center justify-center gap-3 py-6 rounded-2xl font-black transition-all shadow-xl uppercase tracking-widest text-xs border ${
                  copied ? 'bg-emerald-600 border-emerald-500 text-white' : 'bg-[#1a2333] hover:bg-[#252f44] text-white border-white/5'
                }`}
              >
                {copied ? <Check size={20} /> : <Copy size={20} />}
                {copied ? 'Скопировано' : 'Копировать ТЗ'}
              </button>
              <button 
                className="bg-blue-600 hover:bg-blue-500 text-white font-black py-6 rounded-2xl transition-all flex items-center justify-center gap-3 shadow-2xl shadow-blue-500/20 uppercase tracking-widest text-xs"
                onClick={() => {
                  copyToClipboard();
                  alert('Данные скопированы! Отправьте их специалисту для обсуждения стратегии.');
                }}
              >
                <Send size={20} />
                Отправить на оценку
              </button>
            </div>
          </QuizStep>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-[#020408] text-slate-100 flex flex-col items-center justify-center p-6 relative overflow-hidden font-sans selection:bg-blue-500/30">
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_2px_2px,rgba(59,130,246,0.03)_1px,transparent_0)] bg-[size:24px_24px] pointer-events-none" />
      <div className="fixed top-[-20%] left-[-10%] w-[80%] h-[80%] bg-blue-600/[0.03] blur-[150px] rounded-full pointer-events-none" />
      <div className="fixed bottom-[-20%] right-[-10%] w-[80%] h-[80%] bg-purple-600/[0.03] blur-[150px] rounded-full pointer-events-none" />
      
      {step > 0 && <ProgressBar current={step} total={totalSteps - 1} />}

      <main className="w-full py-20 z-10 relative">
        {renderStep()}
      </main>

      {step > 0 && step < totalSteps - 1 && (
        <div className="fixed bottom-0 left-0 w-full p-8 md:p-12 z-40 bg-gradient-to-t from-[#020408] via-[#020408]/95 to-transparent">
          <div className="max-w-2xl mx-auto flex items-center justify-between">
            <button 
              onClick={prevStep}
              className="flex items-center gap-2 text-slate-500 hover:text-white transition-colors font-black text-[10px] uppercase tracking-widest"
            >
              <ChevronLeft size={16} />
              Назад
            </button>
            <button 
              onClick={nextStep}
              disabled={
                (step === 1 && !quizData.intelligenceType) ||
                (step === 2 && quizData.dataSources.length === 0) ||
                (step === 3 && quizData.projectType.length === 0) ||
                (step === 8 && (!quizData.clientName || !quizData.clientContact))
              }
              className="bg-white text-slate-950 hover:bg-slate-200 disabled:opacity-20 disabled:grayscale font-black py-4 px-10 rounded-2xl transition-all flex items-center gap-3 shadow-2xl text-[10px] uppercase tracking-widest"
            >
              Далее
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
