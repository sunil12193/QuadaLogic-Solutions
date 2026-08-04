export interface FooterLink {
  id: number;
  title: string;
  href: string;
}

export interface FooterSection {
  title: string;
  links: FooterLink[];
}

export interface SocialLink {
  platform: string;
  href: string;
}

export interface FooterData {
  companyName: string;
  logo: string;
  description: string;

  phone: string;
  email: string;
  address: string;

  socials: SocialLink[];

  sections: FooterSection[];

  copyright: string;
}