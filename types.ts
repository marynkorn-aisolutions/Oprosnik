
export interface QuizData {
  projectName: string;
  objective: string;
  projectType: string[];
  intelligenceType: string;
  dataSources: string[];
  platforms: string[];
  integrations: string[];
  expectedScale: string;
  securityRequirements: string[];
  budget: string;
  timeline: string;
  clientName: string;
  clientContact: string;
  details: string;
}

export interface QuestionOption {
  id: string;
  label: string;
  description?: string;
  icon?: string;
}
