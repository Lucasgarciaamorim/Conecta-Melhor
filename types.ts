
export enum Category {
  BASICS = 'Básico',
  COMMUNICATION = 'Comunicação',
  SAFETY = 'Segurança',
  ENTERTAINMENT = 'Lazer'
}

export interface Tutorial {
  id: string;
  title: string;
  category: Category;
  description: string;
  steps: string[];
  icon: string;
}

export interface Message {
  role: 'user' | 'model';
  text: string;
}
