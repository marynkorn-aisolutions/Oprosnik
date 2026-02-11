
import React from 'react';
import { 
  MessageSquare, 
  Cpu, 
  Zap, 
  Globe, 
  Send, 
  Database, 
  ShieldCheck, 
  BarChart3, 
  Clock, 
  Wallet, 
  Layers, 
  Server, 
  Users,
  Activity,
  HardDrive,
  Target,
  Wrench,
  Link,
  Table
} from 'lucide-react';
import { QuestionOption } from './types';

export const MATURITY_LEVELS: QuestionOption[] = [
  { id: 'analog', label: 'Начальный уровень', description: 'Процессы ручные, цифровизация минимальна.' },
  { id: 'digitized', label: 'Цифровой фундамент', description: 'Используются CRM/ERP, данные собираются, но не автоматизированы.' },
  { id: 'automated', label: 'Частичная автоматизация', description: 'Есть базовые боты или скрипты, требуется внедрение ИИ.' },
  { id: 'ai_ready', label: 'AI-Ready', description: 'Высокая культура данных, готовы к внедрению автономных агентов.' },
];

export const RESOURCES: QuestionOption[] = [
  { id: 'data_docs', label: 'База знаний / Регламенты', description: 'PDF, документы, инструкции для обучения ИИ.', icon: 'Database' },
  { id: 'api_access', label: 'Доступы к API сервисам', description: 'Возможность интеграции с вашим ПО.', icon: 'Link' },
  { id: 'google_sheets', label: 'Таблицы (Google/Excel)', description: 'Основные данные хранятся в табличном виде.', icon: 'Table' },
  { id: 'it_support', label: 'Техническая поддержка', description: 'Есть специалист для выдачи ключей и доступов.', icon: 'Users' },
];

export const CORE_NEEDS: QuestionOption[] = [
  { id: 'cost_cut', label: 'Снижение расходов', description: 'Автоматизация рутины и экономия на ФОТ.', icon: 'Wallet' },
  { id: 'revenue', label: 'Увеличение продаж', description: 'Бот-продажник и квалификация лидов 24/7.', icon: 'BarChart3' },
  { id: 'ux', label: 'Лояльность клиентов', description: 'Мгновенные ответы и качественный сервис.', icon: 'Target' },
  { id: 'scale', label: 'Рост без найма', description: 'Масштабирование сервиса без раздувания штата.', icon: 'Activity' },
];

export const EXISTING_MECHANISMS: QuestionOption[] = [
  { id: 'manual', label: 'Человеческий ресурс', description: 'Менеджеры отвечают вручную.', icon: 'Users' },
  { id: 'simple_bots', label: 'Конструкторы ботов', description: 'Используются простые кнопочные боты.', icon: 'MessageSquare' },
  { id: 'crm_base', label: 'CRM система', description: 'Данные ведутся в AmoCRM / Bitrix24 / и др.', icon: 'Layers' },
  { id: 'no_automation', label: 'Автоматизация отсутствует', description: 'Все процессы строятся "с нуля".', icon: 'Zap' },
];

export const INTELLIGENCE_MODELS: QuestionOption[] = [
  { id: 'smart_assistant', label: 'Умный ассистент', description: 'ИИ-собеседник на базе LLM (ChatGPT/Claude/Gemini).' },
  { id: 'knowledge_base', label: 'ИИ по базе знаний (RAG)', description: 'Отвечает строго по вашим документам и регламентам.' },
  { id: 'complex_agent', label: 'Автономный агент', description: 'Выполняет действия: записывает в CRM, бронирует, отправляет счета.' },
];

export const PLATFORMS: QuestionOption[] = [
  { id: 'tg', label: 'Telegram (Бот/Канал)', icon: 'Send' },
  { id: 'web', label: 'Виджет на сайт', icon: 'Globe' },
  { id: 'wa', label: 'WhatsApp Business', icon: 'MessageSquare' },
  { id: 'custom', label: 'Интеграция в CRM', icon: 'Layers' },
];

export const IconMap: Record<string, React.ReactNode> = {
  MessageSquare: <MessageSquare size={24} />,
  Cpu: <Cpu size={24} />,
  Zap: <Zap size={24} />,
  Send: <Send size={24} />,
  Globe: <Globe size={24} />,
  Database: <Database size={24} />,
  UserCheck: <Users size={24} />,
  ShieldCheck: <ShieldCheck size={24} />,
  BarChart3: <BarChart3 size={24} />,
  Clock: <Clock size={24} />,
  Wallet: <Wallet size={24} />,
  Layers: <Layers size={24} />,
  Server: <Server size={24} />,
  Users: <Users size={24} />,
  Activity: <Activity size={24} />,
  HardDrive: <HardDrive size={24} />,
  Target: <Target size={24} />,
  Wrench: <Wrench size={24} />,
  Link: <Link size={24} />,
  Table: <Table size={24} />,
};
