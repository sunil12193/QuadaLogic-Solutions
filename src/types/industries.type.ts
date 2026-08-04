export interface IndustryItem {
  id: number;
  title: string;
  description: string;
  image: string;
}

export interface IndustriesSection {
  badge: string;
  heading: string;
  highlight: string;
  description: string;

  buttonText?: string;
  buttonLink?: string;

  industries: IndustryItem[];
}