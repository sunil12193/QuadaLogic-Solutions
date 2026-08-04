export interface ServiceItem {
  id: number;
  title: string;
  description: string;
  image: string;
  href: string;
}

export interface HomeServiceSection {
  badge: string;
  heading: string;
  highlight: string;
  services: ServiceItem[];
}