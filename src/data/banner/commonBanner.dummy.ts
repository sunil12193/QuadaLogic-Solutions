import { PageBannerProps } from "@/types/banner/commonBanner.type";
import { Hero } from "@/types/banner/commonBanner.type";



export const heroAbout: Hero = {
  badge: "About",
  heading: "Insights & Resources",
  description:
    "Discover expert articles, tutorials, technology trends, and business insights from QuadLogic Solutions.",
  image: "/blogs/blog-hero.png",
};
export const heroCareer: Hero = {
  badge: "Our Career",
  heading: "Insights & Resources",
  description:
    "Discover expert articles, tutorials, technology trends, and business insights from QuadLogic Solutions.",
  image: "/blogs/blog-hero.png",
};

export const pageBannerData: Record<string, PageBannerProps> = {

  services: {
    title: "Our Services",

    subtitle:
      "Modern software solutions for startups, enterprises and businesses.",

    image: "/banners/services-banner.jpg",

    breadcrumbs: [
      {
        label: "Home",
        href: "/",
      },
      {
        label: "Services",
      },
    ],
  },

  careers: {
    title: "Careers",

    subtitle:
      "Join our talented team and help shape the future of technology.",

    image: "/banners/career-banner.jpg",

    breadcrumbs: [
      {
        label: "Home",
        href: "/",
      },
      {
        label: "Careers",
      },
    ],
  },

  contact: {
    title: "Contact Us",

    subtitle:
      "Let's discuss your next project.",

    image: "/banners/contact-banner.jpg",

    breadcrumbs: [
      {
        label: "Home",
        href: "/",
      },
      {
        label: "Contact",
      },
    ],
  },
};