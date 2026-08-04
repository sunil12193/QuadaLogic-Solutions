export interface BannerButton {
  id: number;
  label: string;
  href: string;
  variant: "primary" | "secondary";
}

export interface BannerFeature {
  id: number;
  title: string;
}

export interface BannerContent {
  badge: string;
  title: string;
  highlight: string;
  description: string;
  image: string;
  buttons: BannerButton[];
  features: BannerFeature[];
}