export interface ContactInfoItem {
  id: number;
  title: string;
  value: string;
  href?: string;
  icon: string;
}

export interface SocialLink {
  id: number;
  name: string;
  href: string;
  icon: string;
}

export interface ContactInfoData {
  badge: string;
  heading: string;
  description: string;

  contact: ContactInfoItem[];

  socials: SocialLink[];
}


export interface WhyContactItem {
  id: number;
  title: string;
  description: string;
  icon: string;
  stat: string;
}

export interface WhyContactData {
  badge: string;
  heading: string;
  highlight: string;
  description: string;
  items: WhyContactItem[];
}