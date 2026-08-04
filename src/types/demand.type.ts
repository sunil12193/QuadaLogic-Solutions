export interface DemandCard {
  id: number;
  title: string;
  description: string;
  image: string;
  href: string;
}

export interface DemandSection {
  badge: string;
  heading: string;
  highlight: string;
  description: string;
  cards: DemandCard[];
}