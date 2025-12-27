
export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
}

export interface ApplicationFormData {
  name: string;
  email: string;
  niche: string;
  platform: string;
  handle: string;
  audienceSize: string;
  message: string;
}

export enum NicheType {
  TECH = 'Tech & Digital',
  LIFESTYLE = 'Lifestyle',
  GAMING = 'Gaming',
  FASHION = 'Fashion',
  BUSINESS = 'Business & Finance',
  OTHER = 'Other'
}
