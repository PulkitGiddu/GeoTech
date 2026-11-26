export interface TestService {
  id: string;
  name: string;
  category: 'geotechnical' | 'agricultural' | 'environmental' | 'material';
  code: string;
  description: string;
  turnaroundDays: string;
  sampleRequired: string;
  keyParameters: string[];
  equipment: string;
  basePriceEstimate: number;
  popular?: boolean;
}

export interface Review {
  id: string;
  author: string;
  role: string;
  company: string;
  rating: number;
  date: string;
  source: 'Justdial' | 'Google' | 'Direct Client';
  text: string;
  tag: string;
}

export interface FaqItem {
  question: string;
  answer: string;
  category: string;
}

export interface EquipmentItem {
  name: string;
  model: string;
  purpose: string;
  standards: string;
  accuracy: string;
  iconName: string;
}
