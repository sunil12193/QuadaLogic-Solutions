import { LucideIcon } from "lucide-react";

export interface WhyChooseItem {
  id: number;
  title: string;
  description: string;
  icon: string;
}

export interface WhyChooseSection {
  badge: string;
  heading: string;
  highlight: string;
  description: string;
  items: WhyChooseItem[];
}