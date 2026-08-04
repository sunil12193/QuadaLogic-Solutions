export interface ClientItem {
  id: number;
  name: string;
  logo: string;
  title?: string;
  website?: string;
  featured: boolean;
}

export interface ClientSection {
  badge: string;
  heading?: string;
  highlight?: string;
  description?: string;
  buttonText?: string;
  buttonLink?: string;
  clients?: ClientItem[];
  tech?: ClientItem[];
}