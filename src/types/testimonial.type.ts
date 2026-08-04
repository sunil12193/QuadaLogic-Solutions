export interface TestimonialItem {
  id: number;
  name: string;
  designation: string;
  company: string;
  image: string;
  companyLogo?: string;
  review: string;
  rating: number;
}

export interface TestimonialSection {
  badge: string;
  heading: string;
  highlight: string;
  description: string;
  testimonials: TestimonialItem[];
}