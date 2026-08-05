export interface Job {
  id: number;

  title: string;

  location: string;

  employmentType: string;

  experience: string;

  salary?: string;

  skills: string[];

  description: string;

  isHiring?: boolean;
}

export interface CareerSection {
  badge: string;

  heading: string;

  description: string;

  jobs: Job[];
}