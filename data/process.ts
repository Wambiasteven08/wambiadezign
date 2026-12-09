import data from './process.json';

// Edited from the dashboard (Pages CMS): "Process steps"
export interface ProcessCardData {
  step: string;
  label: string;
  title: string;
  image: string;
  imageAlt?: string;
}

export const processCards: ProcessCardData[] = data.steps;
