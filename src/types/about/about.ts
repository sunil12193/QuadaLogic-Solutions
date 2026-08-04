export interface AboutFeature {
  id: number;
  title: string;
}

export interface AboutButton {
  label: string;
  href: string;
}

export interface AboutContent {
  badge: string;
  heading: string;
  highlight: string;
  description: string;
  image: string;
  experience: string;
  features: AboutFeature[];
  button: AboutButton;
}
