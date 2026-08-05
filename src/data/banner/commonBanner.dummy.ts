import { PageBannerProps } from "@/types/banner/commonBanner.type";
import { Hero } from "@/types/banner/commonBanner.type";



export const heroAbout: Hero = {
  badge: "About QuadLogic Solutions",

  heading: "Building Digital Excellence Through Innovation",

  description:
    "At QuadLogic Solutions, we transform ideas into scalable digital products. From custom software and modern web applications to AI-powered solutions and cloud technologies, we help businesses innovate, grow, and succeed in the digital world.",

  image: "/about/about-hero.jpeg",
};

export const heroBlog: Hero = {
  badge: "Our Blog",
  heading: "Insights & Resources",
  description:
    "Discover expert articles, tutorials, technology trends, and business insights from QuadLogic Solutions.",
  image: "/blogs/blog-hero.png",
};


export const heroService: Hero = {
  badge: "Our Services",

  heading: "Innovative Digital Solutions for Every Business",

  description:
    "From modern websites and mobile applications to custom software, cloud infrastructure, AI solutions, and digital marketing, QuadLogic Solutions delivers technology that helps businesses innovate, grow, and stay ahead of the competition.",

  image: "/services/service-hero.jpeg",
};



export const heroCareer: Hero = {
  badge: "Join Our Team",

  heading: "Build Your Career with QuadLogic Solutions",

  description:
    "We're looking for passionate developers, designers, marketers, and innovators who are ready to create impactful digital solutions. Join our collaborative team, work on exciting projects, and grow your career with us.",

  image: "/career/career-hero.jpeg",
};


export const heroContact: Hero = {
  badge: "Get In Touch",

  heading: "Let's Build Something Amazing Together",

  description:
    "Whether you need a modern website, custom software, mobile application, AI-powered solution, or cloud services, our team is ready to turn your ideas into reality. Contact us today and let's discuss your next project.",

  image: "/contact/contact-hero.jpeg",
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