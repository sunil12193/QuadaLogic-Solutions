export interface Service {
  id: number;
  title: string;
  slug: string;
  description: string;
  image: string;
}

export interface ServicesPageData {
  badge: string;
  heading: string;
  highlight: string;
  description: string;

  services: Service[];
}