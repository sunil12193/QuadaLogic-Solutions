import { PageBannerProps } from "@/types/banner/commonBanner.type";

export const pageBannerData: Record<string, PageBannerProps> = {
  about: {
    title: "About Us",
    subtitle:
      "Learn more about QuadLogic Solutions and our mission to build world-class software.",

    image: "/banners/about-banner.jpg",

    breadcrumbs: [
      {
        label: "Home",
        href: "/",
      },
      {
        label: "About",
      },
    ],
  },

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